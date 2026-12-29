import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 41,
  level: 2,
  title: "Punctuation Marks / Job Interview",
  titleAr: "مقابلة شغل",
  groups:[
    {
      label: "",
      lines:[
        [
          "Interviewer",
          "Good morning, Miss Salwa. Please, take a seat.",
          "صباح الخير يا ميس سلوى. اتفضلي اقعدي."
        ],
        [
          "Salwa",
          "Thank you.",
          "شكرًا."
        ],
        [
          "Interviewer",
          "What are your qualifications?",
          "مؤهلاتك إيه؟"
        ],
        [
          "Salwa",
          "I have a BSc in biology and chemistry.",
          "معايا بكالوريوس أحياء وكيميا."
        ],
        [
          "Interviewer",
          "Have you got a driving license?",
          "معاك رخصة سواقة؟"
        ],
        [
          "Salwa",
          "Yes, I've got one.",
          "أيوه، معايا."
        ],
        [
          "Interviewer",
          "Why are you applying for this post with us?",
          "بتقدم على الوظيفة دي عندنا ليه؟"
        ],
        [
          "Salwa",
          "Your company is well known and it is a great honour to be working in it.",
          "شركتكم معروفة، وده شرف كبير إني أشتغل فيها."
        ],
        [
          "Interviewer",
          "When would you like to start?",
          "تحب تبدأ إمتى؟"
        ],
        [
          "Salwa",
          "I'm ready to start at the time you fix.",
          "أنا جاهز أبدأ في الوقت اللي تحدده."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 41, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
