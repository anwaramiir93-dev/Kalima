import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 25,
  level: 2,
  title: "It's colder than here",
  titleAr: "مقارنة ووصف",
  groups:[
    {
      label: "",
      lines:[
        [
          "Mike",
          "Where were you last week?",
          "كنت فين الأسبوع اللي فات؟"
        ],
        [
          "Mary",
          "I was in Paris, the most romantic city in the world.",
          "كنت في باريس، أجمل مدينة في الدنيا."
        ],
        [
          "Mike",
          "What's the weather like there?",
          "الجو هناك إيه؟"
        ],
        [
          "Mary",
          "Wonderful, but it is colder than here.",
          "تحفة، بس أبرد من هنا."
        ],
        [
          "Mike",
          "What are the people like?",
          "الناس هناك طبعهم إيه؟"
        ],
        [
          "Mary",
          "They are more romantic and friendlier than the people here.",
          "أرومانسيين وألطف من الناس هنا."
        ],
        [
          "Mike",
          "What's the food like?",
          "الأكل هناك إيه؟"
        ],
        [
          "Mary",
          "The food is fantastic, but more expensive.",
          "الأكل جامد، بس أغلى."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 25, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
