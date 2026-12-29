import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 39,
  level: 2,
  title: "If I were you",
  titleAr: "نصيحة",
  groups:[
    {
      label: "",
      lines:[
        [
          "A",
          "I need some advice.",
          "محتاج نصيحة."
        ],
        [
          "B",
          "I can help you.",
          "أنا أقدر أساعدك."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 39, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
