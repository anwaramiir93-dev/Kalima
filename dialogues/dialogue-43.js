import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 43,
  level: 2,
  title: "Phone conversations",
  titleAr: "مكالمات تليفون",
  groups:[
    {
      label: "Call 1",
      lines:[
        [
          "A",
          "Hello.",
          "أهلًا."
        ],
        [
          "B",
          "Hello. Is that Sandy?",
          "أهلًا. ساندي؟"
        ],
        [
          "A",
          "No, I'm afraid she's out at the moment. Can I take a message?",
          "لأ، هي برة دلوقتي للأسف. ممكن أسجلك رسالة؟"
        ],
        [
          "B",
          "Can you tell her that Clare phoned, and I'll try again later? Do you know what time she'll be back?",
          "قولها إن كلير كلمت، وهحاول تاني بعدين. تعرف هي هترجع الساعة كام؟"
        ],
        [
          "A",
          "In about an hour, I think.",
          "بعد حوالي ساعة، على ما أظن."
        ],
        [
          "B",
          "Thanks. Good bye.",
          "شكراً، سلام."
        ],
        [
          "A",
          "Good bye.",
          "سلام."
        ]
      ]
    },
    {
      label: "Call 2",
      lines:[
        [
          "A",
          "Hello. 793421.",
          "أهلًا. ٧٩٣٤٢١."
        ],
        [
          "B",
          "Hello John. This is Sam.",
          "أهلًا جون. أنا سام."
        ],
        [
          "A",
          "Hi, Sam. How are you?",
          "أهلاً سام، إزيك؟"
        ],
        [
          "B",
          "Fine, thanks, and you?",
          "كويس، شكرًا، وإنت؟"
        ],
        [
          "A",
          "Did you have a nice weekend? You went away, didn't you?",
          "قضيت ويك إند حلو؟ إنت سافرت، صح؟"
        ],
        [
          "B",
          "Yes, I went to London. It was lovely. I had a good time.",
          "أيوه، رحت لندن. كانت حلوة. قضيت وقت كويس."
        ],
        [
          "B",
          "Can I borrow your racket? Mine is broken.",
          "ممكن تسلفني المضرب؟ بتاعي مكسور."
        ],
        [
          "A",
          "Sure.",
          "أكيد."
        ],
        [
          "B",
          "I'll come and get it in half an hour.",
          "هجيلك آخده بعد نص ساعة."
        ],
        [
          "A",
          "Ok, I'll be in.",
          "طيب، هكون في البيت."
        ],
        [
          "B",
          "Ok. Bye.",
          "حسناً، سلام."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 43, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
