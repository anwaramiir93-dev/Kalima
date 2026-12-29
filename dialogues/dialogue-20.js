import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 20,
  level: 2,
  title: "At the restaurant",
  titleAr: "في المطعم",
  groups:[
    {
      label: "Ordering",
      lines:[
        [
          "Waiter",
          "Good evening, sir. Can I help you?",
          "مساء الخير يا فندم. أقدر أساعدك؟"
        ],
        [
          "Customer",
          "Have you got a table for two?",
          "في ترابيزة لاتنين؟"
        ],
        [
          "Waiter",
          "Yes sir, over here, by the window.",
          "أيوه يا فندم، من هنا، جنب الشباك."
        ],
        [
          "Customer",
          "The menu, please.",
          "المنيو لو سمحت."
        ],
        [
          "Customer",
          "Can I have a beef burger and a pizza please?",
          "ممكن برجر لحمة وبيتزا؟"
        ],
        [
          "Madam",
          "I'll have chicken and chips.",
          "أنا هاخد فراخ وبطاطس."
        ],
        [
          "Waiter",
          "Anything to drink?",
          "تشربوا حاجة؟"
        ],
        [
          "Customer",
          "An orange juice and a cup of coffee.",
          "عصير برتقان وكوباية قهوة."
        ],
        [
          "Customer",
          "Could you bring us the bill, please?",
          "ممكن تجيب لنا الحساب لو سمحت؟"
        ],
        [
          "Waiter",
          "That's one hundred eighty pounds.",
          "ده مية وتمانين جنيه."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 20, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
