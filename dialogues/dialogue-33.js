import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 33,
  level: 2,
  title: "Have you ever been to Mexico?",
  titleAr: "سفر ورحلات",
  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "A",
          "Have you ever been to Mexico?",
          "رحت المكسيك قبل كده؟"
        ],
        [
          "B",
          "Yes, I have.",
          "أيوه."
        ],
        [
          "A",
          "When did you go there?",
          "رحت هناك إمتى؟"
        ],
        [
          "B",
          "Last year.",
          "السنة اللي فاتت."
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "A",
          "Have you ever been to Edinburgh?",
          "رحت إدنبرة قبل كده؟"
        ],
        [
          "B",
          "No, I haven't.",
          "لأ، عمري ما رحت."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 33, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
