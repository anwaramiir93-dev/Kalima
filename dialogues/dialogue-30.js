import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 30,
  level: 2,
  title: "What are you going to do on Christmas Day?",
  titleAr: "مناسبات وتمنيات",
  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "Mike",
          "It's midnight. Happy New Year everybody!",
          "نص الليل. كل سنة وإنتوا طيبين!"
        ],
        [
          "All",
          "Happy New Year!",
          "كل سنة وإنت طيب!"
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "A",
          "Have you got any Valentine's cards?",
          "عندك كروت عيد حب؟"
        ],
        [
          "B",
          "Roses are red, violets are blue. You are my valentine and I love you.",
          "الورد أحمر، والبنفسج أزرق. إنت حبيبي وأنا بحبك."
        ],
        [
          "A",
          "Who sent it?",
          "مين بعتها؟"
        ],
        [
          "B",
          "I don't know.",
          "مش عارف."
        ]
      ]
    },
    {
      label: "Situation 3",
      lines:[
        [
          "A",
          "When's Christmas Day?",
          "عيد الميلاد إمتى؟"
        ],
        [
          "B",
          "It's on the 24th of December.",
          "أربعة وعشرين ديسمبر."
        ],
        [
          "A",
          "What are you going to do on this holiday?",
          "هتعمل إيه في الأجازة دي؟"
        ],
        [
          "B",
          "I'm going to spend the day outdoors with my friends.",
          "هقضي اليوم برة مع أصحابي."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 30, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
