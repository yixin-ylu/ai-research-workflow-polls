// Paste your Firebase Realtime Database URL here (see README, step 2).
// Example: "https://ai-research-polls-default-rtdb.europe-west1.firebasedatabase.app"
window.POLL_CONFIG = {
  databaseURL: "https://ai-powered-research-workflow-default-rtdb.firebaseio.com",
  // Votes are stored under sessions/<session>/. Change this to start a fresh set of results,
  // or add ?session=test to any URL to try things out without touching the real results.
  session: "2026-12-07",
  // true = stop accepting new responses (the voting page shows a "closed" message; results stay visible).
  closed: true
};
