import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 34,
  level: 2,
  title: "Holiday plans",
  titleAr: "خطط الأجازة",
  groups:[
    {
      label: "",
      lines:[
        [
          "Peter",
          "We are planning a holiday.",
          "إحنا بنخطط لأجازة."
        ],
        [
          "Agent",
          "What about Tunisia?",
          "إيه رأيك في تونس؟"
        ],
        [
          "Peter",
          "We have been there already.",
          "إحنا رحناها قبل كده."
        ],
        [
          "Agent",
          "Have you visited Sudan?",
          "زرت السودان؟"
        ],
        [
          "Peter",
          "No, I haven't.",
          "لأ، عمري ما رحت."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 34, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
