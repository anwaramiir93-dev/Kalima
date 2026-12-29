import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 32,
  level: 2,
  title: "They've gone to the cinema",
  titleAr: "راجع البيت متأخر",
  groups:[
    {
      label: "",
      lines:[
        [
          "Mom",
          "What time is it?",
          "الساعة كام؟"
        ],
        [
          "Dad",
          "It's seven o'clock. I've just looked at my watch.",
          "سبعة. لسه بصيت على الساعة."
        ],
        [
          "Mom",
          "Are the children still out?",
          "العيال لسه برة؟"
        ],
        [
          "Dad",
          "They haven't come back yet.",
          "لسه مرجعوش."
        ],
        [
          "Mom",
          "How long have they been out?",
          "برة من إمتى؟"
        ],
        [
          "Dad",
          "I've given them permission to stay out a little late today.",
          "أنا سامحتلهم يرجعوا متأخر شوية النهارده."
        ],
        [
          "Mom",
          "They've stayed out for about three hours, why?",
          "بقوا في الخارج نحو ثلاث ساعات، ليه؟"
        ],
        [
          "Dad",
          "They've gone to the cinema.",
          "راحوا السينما."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 32, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
