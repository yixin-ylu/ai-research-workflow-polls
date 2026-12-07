// Poll questions, taken from Discussion_Slides_A_Open_Group.tex
// type: "single" | "multi" | "scale" (agree/unsure/disagree) | "word"
window.POLL_QUESTIONS = [
  { id: "stage", section: "About you", type: "single",
    text: "What is your career stage?",
    options: ["PhD student", "Junior faculty", "Mid-career scholar", "Senior scholar", "Other"] },

  { id: "level_now", section: "Where are you today?", type: "single",
    text: "Where are you today?",
    options: ["Not using AI in research", "AI as a tool", "AI as a collaborator", "AI as an agent"] },

  { id: "level_want", section: "Where are you today?", type: "single",
    text: "Where would you like to be?",
    options: ["Rather not use AI in research", "AI as a tool", "AI as a collaborator", "AI as an agent"] },

  { id: "stages_used", section: "Our research workflow", type: "multi",
    text: "Where in your research workflow does AI show up for you?",
    hint: "Select all that apply",
    options: ["Ideas and research questions", "Literature", "Research design", "Data collection",
              "Analysis", "Writing", "Review and dissemination", "Nowhere yet"] },

  { id: "stages_out", section: "Our research workflow", type: "multi",
    text: "Where have you deliberately kept AI out?",
    hint: "Select all that apply",
    options: ["Ideas and research questions", "Literature", "Research design", "Data collection",
              "Analysis", "Writing", "Review and dissemination", "Nowhere in particular"] },

  { id: "directions", section: "Directions we could explore", type: "multi", max: 3,
    text: "Which directions shall we explore?",
    hint: "Pick up to three",
    options: ["1. Where AI shows up in our work", "2. What worked and what did not",
              "3. Trust and checking", "4. Transparency and shared norms",
              "5. Careers, training and mentoring", "6. New questions at the IS-OM-marketing interface"] },

  { id: "caught_error", section: "Trust and checking", type: "single",
    text: "Have you caught an AI error in your research, for example a reference that does not exist?",
    options: ["Yes, several times", "Once or twice", "Not yet", "Haven't used it enough to say"] },

  { id: "disclose", section: "Transparency and shared norms", type: "multi",
    text: "To whom should we disclose AI use?",
    hint: "Select all that apply",
    options: ["Coauthors", "Reviewers", "Editors", "Students", "Readers", "Depends on the task"] },

  { id: "s1", section: "Agree, unsure or disagree?", type: "scale",
    text: "AI will make research more accessible to scholars at less-resourced institutions.",
    options: ["Agree", "Unsure", "Disagree"] },

  { id: "s3", section: "Agree, unsure or disagree?", type: "scale",
    text: "Using AI to draft text should always be disclosed.",
    options: ["Agree", "Unsure", "Disagree"] },

  { id: "s5", section: "Agree, unsure or disagree?", type: "scale",
    text: "AI makes it easier to find genuinely new research questions.",
    options: ["Agree", "Unsure", "Disagree"] },

  { id: "try_next", section: "From conversation to action", type: "multi",
    text: "Which approach might you try in the next month?",
    hint: "Select all that apply",
    options: ["Start small", "Check before you scale", "Keep a simple AI-use log",
              "Agree on norms early with coauthors", "Follow journal disclosure policies",
              "Protect data and participants", "Learn across career stages", "Share what you learn"] },

  { id: "one_word", section: "Closing round", type: "word",
    text: "One word for how you feel about AI in research now.",
    hint: "One word, anonymous" }
];
