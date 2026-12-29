import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 36,
  level: 2,
  title: "Would you like some tea?",
  titleAr: "الضيافة",
  groups:[
    {
      label: "",
      lines:[
        [
          "Mary",
          "Would you like some tea?",
          "تحب تشرب شاي؟"
        ],
        [
          "Mike",
          "I'd like a cold drink, please.",
          "أنا عايز حاجة ساقعة لو سمحت."
        ],
        [
          "Mary",
          "Would you like some orange juice?",
          "تحب عصير برتقان؟"
        ],
        [
          "Mike",
          "Yes, please. I'd love some.",
          "أيوه لو سمحت. نفسي فيه."
        ],
        [
          "Mary",
          "Would you like a biscuit?",
          "تحب بسكوتة؟"
        ],
        [
          "Mike",
          "No, thanks. Just orange juice.",
          "لأ، شكرًا. عصير برتقان بس."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 36, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
