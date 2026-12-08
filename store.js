// Minimal Firebase Realtime Database client over its REST API (no SDK needed).
(function () {
  const cfg = window.POLL_CONFIG || {};
  const params = new URLSearchParams(location.search);
  const session = (params.get("session") || cfg.session || "default").replace(/[^\w-]/g, "");
  const base = (cfg.databaseURL || "").replace(/\/+$/, "");
  const root = `${base}/sessions/${session}/responses`;

  function clientId() {
    const k = "poll-client-id";
    let id = localStorage.getItem(k);
    if (!id) {
      id = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now())
        .replace(/[^\w]/g, "").slice(0, 32);
      localStorage.setItem(k, id);
    }
    return id;
  }

  async function saveAnswer(qid, value) {
    if (cfg.closed) throw new Error("Voting is closed");
    const res = await fetch(`${root}/${clientId()}/${qid}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value === undefined || (Array.isArray(value) && !value.length) ? null : value)
    });
    if (!res.ok) throw new Error(`Save failed (${res.status})`);
  }

  async function fetchAll() {
    const res = await fetch(`${root}.json`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Load failed (${res.status})`);
    return (await res.json()) || {};
  }

  // Calls onData(allResponses) now and on every change (server-sent events, polling fallback).
  function subscribe(onData, onStatus) {
    let timer = null, pollTimer = null;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => fetchAll().then(d => { onData(d); onStatus && onStatus("live"); })
        .catch(() => onStatus && onStatus("error")), 150);
    };
    refresh();
    try {
      const es = new EventSource(`${root}.json`);
      es.addEventListener("put", refresh);
      es.addEventListener("patch", refresh);
      es.onerror = () => {
        onStatus && onStatus("reconnecting");
        if (!pollTimer) pollTimer = setInterval(refresh, 5000);
      };
    } catch (e) {
      pollTimer = setInterval(refresh, 5000);
    }
  }

  window.PollStore = { closed: !!cfg.closed, configured: !!base, session, clientId, saveAnswer, fetchAll, subscribe };
})();
