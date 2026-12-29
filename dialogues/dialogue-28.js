import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 28,
  level: 2,
  title: "It's going to rain",
  titleAr: "كلام عن اللي جاي",
  groups:[
    {
      label: "",
      lines:[
        [
          "A",
          "Where's Jack?",
          "جاك فين؟"
        ],
        [
          "B",
          "Look! He's on the wall. He's going to fall.",
          "بص! هو على الحيطة. هيقع."
        ],
        [
          "A",
          "Hurry up! You're going to be late.",
          "بسرعة! هتتأخر."
        ],
        [
          "A",
          "She's going to marry John.",
          "هي هتجوز جون."
        ],
        [
          "A",
          "The team is bad today.",
          "الفريق وحش النهارده."
        ],
        [
          "B",
          "They are going to lose the match.",
          "هيخسروا الماتش."
        ],
        [
          "A",
          "Look at those black clouds.",
          "بص على السحاب الأسود ده."
        ],
        [
          "B",
          "It's going to rain.",
          "هتنزل مطر."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 28, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
