import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 24,
  level: 2,
  title: "At the dentist",
  titleAr: "عند دكتور الأسنان",
  groups:[
    {
      label: "",
      lines:[
        [
          "Doctor",
          "Good morning. What's the problem?",
          "صباح الخير. في إيه؟"
        ],
        [
          "Ahmed",
          "Well, my tooth hurts and I've got a bad headache.",
          "سني وجعني، وعندي صداع جامد."
        ],
        [
          "Doctor",
          "I see. Does it hurt very badly?",
          "طيب. الوجع شديد أوي؟"
        ],
        [
          "Ahmed",
          "Yes, too much all the time.",
          "أيوه، على طول."
        ],
        [
          "Doctor",
          "How long have you had this?",
          "من إمتى ده؟"
        ],
        [
          "Ahmed",
          "Two days ago.",
          "من يومين."
        ],
        [
          "Doctor",
          "Yes, right. I'd like to examine you.",
          "طيب، خليني أكشف عليك."
        ],
        [
          "Ahmed",
          "Does it look too bad?",
          "شكله وحش أوي؟"
        ],
        [
          "Doctor",
          "No, it doesn't. Here's a prescription for some medicine.",
          "لأ، مش وحش. ده روشتة دوا."
        ],
        [
          "Ahmed",
          "If it hurts me again?",
          "ولو وجعني تاني؟"
        ],
        [
          "Doctor",
          "Call me immediately if you are not better by the day after tomorrow.",
          "كلمني على طول لو مش بقيت أحسن بعد بكرة."
        ],
        [
          "Ahmed",
          "Thank you doc.",
          "شكرًا يا دكتور."
        ],
        [
          "Doctor",
          "Good bye.",
          "سلام."
        ],
        [
          "Ahmed",
          "Good bye.",
          "سلام."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 24, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
