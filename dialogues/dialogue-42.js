import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 42,
  level: 2,
  title: "How lovely to hear from you!",
  titleAr: "مكالمة بين صاحبين",
  groups:[
    {
      label: "",
      lines:[
        [
          "Terry",
          "Hi Clara. It's me, Terry.",
          "أهلًا كلارا. أنا تيري."
        ],
        [
          "Clara",
          "Hello Terry! How lovely to hear from you. How are you? How's the new job going?",
          "أهلًا تيري! نورت. إزيك؟ الشغل الجديد إيه أخباره؟"
        ],
        [
          "Terry",
          "Work's ok - but I think I'm just tired.",
          "الشغل كويس، بس حاسس إني تعبان."
        ],
        [
          "Clara",
          "Tired? You sound tired. What have you been doing?",
          "متعب؟ شكلك تعبان. ماذا كنت تفعل؟"
        ],
        [
          "Terry",
          "I've been working so hard and everything is so new to me. I remain in the office until 9:00 every night.",
          "بشتغل كتير أوي، وكل حاجة جديدة عليّ. بقعد في المكتب لحد تسعة كل يوم."
        ],
        [
          "Clara",
          "That's terrible. And have you been eating well?",
          "ده صعب أوي. وأكلك كويس؟"
        ],
        [
          "Terry",
          "After work John and I go out for something to eat in the pub round the corner.",
          "بعد الشغل أنا وجون بنخرج ناكل حاجة في البار اللي على الناصية."
        ],
        [
          "Clara",
          "John! Who's John?",
          "جون! مين جون؟"
        ],
        [
          "Terry",
          "We work together in the same office. He's been working for 3 years and he's been helping me a lot.",
          "إحنا في نفس المكتب. بيشتغل بقاله تلات سنين وبیساعدني كتير."
        ],
        [
          "Clara",
          "I'm sure I've never heard you talk about John before.",
          "أنا متأكد إني عمري ما سمعتك بتتكلم عن جون."
        ],
        [
          "Terry",
          "I'm looking forward to seeing you here.",
          "مستني أشوفك هنا."
        ],
        [
          "Clara",
          "Me too. Bye for now.",
          "وأنا كمان. سلام مؤقت."
        ],
        [
          "Terry",
          "Bye Clara. Take care.",
          "سلام يا كلارا. خلي بالك من نفسك."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 42, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
