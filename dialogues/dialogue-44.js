import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 44,
  level: 2,
  title: "What's... Like?",
  titleAr: "الشخصية والتفضيلات",
  groups:[
    {
      label: "",
      lines:[
        [
          "Sam",
          "Hi Peter. How is it going?",
          "أهلًا بيتر. إيه الأخبار؟"
        ],
        [
          "Peter",
          "Fine. Everything is fine.",
          "كويس. كل حاجة كويسة."
        ],
        [
          "Sam",
          "Where were you yesterday evening?",
          "كنت فين امبارح بالليل؟"
        ],
        [
          "Peter",
          "I went to the airport to pick up my Italian friend. She came yesterday.",
          "رحت المطار أجيب صاحبتي الإيطالية. هي جت امبارح."
        ],
        [
          "Sam",
          "What's her name?",
          "اسمها إيه؟"
        ],
        [
          "Peter",
          "Clara Nisi.",
          "كلارا نيسي."
        ],
        [
          "Sam",
          "What a pretty name! What's she like?",
          "اسم جميل! هي عاملة إيه؟"
        ],
        [
          "Peter",
          "She's really nice. I'm sure we will get on really well. We seem to have a lot in common.",
          "هي لطيفة أوي. متأكد إحنا هنفهم بعض كويس. شكلنا عندنا حاجات كتير مشتركة."
        ],
        [
          "Sam",
          "What does she like doing?",
          "هي بتحب تعمل إيه؟"
        ],
        [
          "Peter",
          "She likes dancing and so do I. And we both like going out and skiing.",
          "بتحب ترقص وأنا كمان. وإحنا الاتنين بنحب الخروجات والسكي."
        ],
        [
          "Sam",
          "What does she look like?",
          "هي شكلها إيه؟"
        ],
        [
          "Peter",
          "She's quite tall, and has got long hair.",
          "هي طويلة شوية، وشعرها طويل."
        ],
        [
          "Peter",
          "I'll ask her and tell you tomorrow. How is your mum now?",
          "هسألها وأقولك بكرة. مامتك إيه أخبارها دلوقتي؟"
        ],
        [
          "Sam",
          "She's ok now. She has had a bad stomachache, but she's getting better now.",
          "هي كويسة دلوقتي. كان عندها مغص جامد، بس بتحسن."
        ],
        [
          "Peter",
          "Send her my love. See you, bye.",
          "أبلغها سلامي. أراك لاحقاً، سلام."
        ],
        [
          "Sam",
          "Bye.",
          "سلام."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 44, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
