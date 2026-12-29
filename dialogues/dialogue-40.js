import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 40,
  level: 2,
  title: "It's a lovely day, isn't it?",
  titleAr: "أسئلة في آخر الكلام",
  groups:[
    {
      label: "",
      lines:[
        [
          "A",
          "It's a lovely day, isn't it?",
          "النهارده يوم جميل، مش كده؟"
        ],
        [
          "B",
          "Yes, it's brilliant.",
          "أيوه، تحفة."
        ],
        [
          "A",
          "Look! These flowers are nice, aren't they?",
          "بص! الورد ده حلو، مش كده؟"
        ],
        [
          "B",
          "Yes, what are they?",
          "أيوه، ده إيه؟"
        ],
        [
          "A",
          "You haven't got a car, have you?",
          "معاكش عربية، صح؟"
        ],
        [
          "B",
          "No, I can't drive.",
          "لأ، مش بعرف أسوق."
        ],
        [
          "A",
          "You won't tell anybody what I said, will you?",
          "مش هتقول لحد اللي قلته، صح؟"
        ],
        [
          "B",
          "No, of course not.",
          "لا، بالطبع لأ، مفيش."
        ],
        [
          "A",
          "You will help me, won't you?",
          "هتساعدني، صح؟"
        ],
        [
          "B",
          "Yes, of course I will.",
          "أيوه، طبعًا هساعدك."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 40, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
