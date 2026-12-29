import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 31,
  level: 2,
  title: "The train is coming soon",
  titleAr: "قرارات سريعة",
  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "Mary",
          "John, the phone is ringing.",
          "جون، التليفون بيرن."
        ],
        [
          "John",
          "Ok, I'll answer it.",
          "طيب، هرد."
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "A",
          "I don't have money.",
          "معايا فلوس لأ."
        ],
        [
          "B",
          "All right, I'll lend you some.",
          "ماشي، هسلفك."
        ],
        [
          "A",
          "That's very kind of you.",
          "ده لطف منك."
        ],
        [
          "B",
          "Don't mention it.",
          "ولا يهمك."
        ]
      ]
    },
    {
      label: "Situation 3",
      lines:[
        [
          "A",
          "You know, Max is ill.",
          "ماكس تعبان، عارف؟"
        ],
        [
          "B",
          "Really! I'll visit him tomorrow.",
          "بجد! هزوره بكرة."
        ]
      ]
    },
    {
      label: "Situation 4",
      lines:[
        [
          "A",
          "Today is Sarah's birthday.",
          "النهارده عيد ميلاد سارة."
        ],
        [
          "B",
          "I know. I am going to bring her a necklace.",
          "عارف. هجيب لها عقد."
        ]
      ]
    },
    {
      label: "Situation 5",
      lines:[
        [
          "A",
          "When will the train arrive?",
          "القطر هيوصل إمتى؟"
        ],
        [
          "B",
          "It's coming soon.",
          "قرب يوصل."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 31, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
