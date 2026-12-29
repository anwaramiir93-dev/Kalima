import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 27,
  level: 2,
  title: "The busiest street in the world",
  titleAr: "رأيك وتحب إيه",
  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "A",
          "Harold's street is very busy and very large.",
          "شارع هارولد زحمة أوي وواسع أوي."
        ],
        [
          "B",
          "It's the busiest and the largest street in the world.",
          "ده أزحم وأوسع شارع في الدنيا."
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "A",
          "What do you think about Nagy?",
          "إيه رأيك في ناجي؟"
        ],
        [
          "B",
          "He is very stubborn and stupid.",
          "هو عنيد وغبي أوي."
        ],
        [
          "A",
          "He is the most polite person in his family.",
          "هو أذوق واحد في عيلته."
        ]
      ]
    },
    {
      label: "Situation 3",
      lines:[
        [
          "A",
          "Do you know Miss Mona?",
          "تعرف ميس منى؟"
        ],
        [
          "B",
          "She's a very kind and sympathetic person.",
          "هي طيبة وحنينة أوي."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 27, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
