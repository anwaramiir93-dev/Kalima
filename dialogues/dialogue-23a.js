import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 23,
  level: 2,
  title: "What's the date today?",
  titleAr: "تاريخ النهارده",
  groups:[
    {
      label: "",
      lines:[
        [
          "Mike",
          "Happy Valentine!",
          "كل سنة وإنت طيب!"
        ],
        [
          "Peter",
          "What is the date today?",
          "تاريخ النهارده كام؟"
        ],
        [
          "Mike",
          "It's the fourteenth of February.",
          "أربعتاشر فبراير."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 23, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
