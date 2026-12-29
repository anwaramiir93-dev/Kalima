import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 35,
  level: 2,
  title: "The negative",
  titleAr: "النفي",
  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "Ahmed",
          "Could you lend me some money?",
          "ممكن تسلفني شوية فلوس؟"
        ],
        [
          "Ramez",
          "Sorry! I haven't got any money.",
          "معلش! معايا فلوس لأ."
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "A",
          "Would you like some tea?",
          "تحب تشرب شاي؟"
        ],
        [
          "B",
          "Yes, please. No sugar, thanks.",
          "أيوه لو سمحت. من غير سكر، شكرًا."
        ]
      ]
    },
    {
      label: "Situation 3",
      lines:[
        [
          "X",
          "How many legs has a snake got?",
          "التعبان عنده كام رجل؟"
        ],
        [
          "Y",
          "None, of course.",
          "ليس لديه أي أرجل أيوه، في."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 35, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
