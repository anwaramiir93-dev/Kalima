import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 26,
  level: 2,
  title: "Comparisons",
  titleAr: "مقارنات سريعة",
  groups:[
    {
      label: "",
      lines:[
        [
          "A",
          "My house is bigger than yours.",
          "بيتي أكبر من بيتك."
        ],
        [
          "B",
          "But your house is older than mine.",
          "بس بيتك أقدم من بيتي."
        ],
        [
          "A",
          "My dress is newer than yours.",
          "فسّتي أحدث من فسّتك."
        ],
        [
          "B",
          "But my dress is more expensive.",
          "بس فسّتي أغلى."
        ],
        [
          "A",
          "I am taller than you.",
          "أنا أطول منك."
        ],
        [
          "B",
          "But I am stronger than you.",
          "بس أنا أقوى منك."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 26, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
