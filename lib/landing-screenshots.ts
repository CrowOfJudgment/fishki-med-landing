// Genuine user-supplied English app captures, shared by both landing locales.
export const SCREENSHOT_WIDTH = 1260;
export const SCREENSHOT_HEIGHT = 2736;

export const LANDING_SCREENSHOTS = {
  dailyStudy: [
    {
      src: "/images/app-screenshots/landing/daily-study.png",
      view: "dailyStudy",
    },
  ],
  editor: [
    {
      src: "/images/app-screenshots/landing/editor-current.webp",
      view: "editor",
    },
  ],
  imageOcclusion: [
    {
      src: "/images/app-screenshots/landing/image-occlusion-editor.webp",
      view: "imageOcclusion",
    },
  ],
  cloze: [
    {
      src: "/images/app-screenshots/landing/cloze-question.png",
      view: "question",
    },
    { src: "/images/app-screenshots/landing/cloze-answer.png", view: "answer" },
  ],
  examPlanner: [
    {
      src: "/images/app-screenshots/landing/exam-calendar.png",
      view: "calendar",
    },
    {
      src: "/images/app-screenshots/landing/exam-details.png",
      view: "examDetails",
    },
  ],
  smartReview: [
    {
      src: "/images/app-screenshots/landing/smart-review-current.webp",
      view: "question",
    },
    {
      src: "/images/app-screenshots/landing/smart-review-answer.png",
      view: "answer",
    },
    {
      src: "/images/app-screenshots/landing/smart-review-again.png",
      view: "again",
    },
    {
      src: "/images/app-screenshots/landing/smart-review-hard.png",
      view: "hard",
    },
    {
      src: "/images/app-screenshots/landing/smart-review-swipe.webp",
      view: "good",
    },
    {
      src: "/images/app-screenshots/landing/smart-review-easy.png",
      view: "easy",
    },
  ],
} as const;

const detailsPath = "/images/app-screenshots/details";

export const LANDING_DETAILS = {
  decks: { src: `${detailsPath}/study-decks.webp`, width: 1260, height: 718 },
  studyMode: { src: `${detailsPath}/study-mode.webp`, width: 1260, height: 1555 },
  todayPlan: { src: `${detailsPath}/today-plan.webp`, width: 1260, height: 1561 },
  effectiveness: { src: `${detailsPath}/study-effectiveness.webp`, width: 1260, height: 1406 },
  memory: { src: `${detailsPath}/memory-status.webp`, width: 1260, height: 849 },
  consistency: { src: `${detailsPath}/study-consistency.webp`, width: 1260, height: 869 },
} as const;
