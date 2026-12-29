import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 29,
  level: 2,
  title: "There aren't many biscuits",
  titleAr: "المطبخ والمشتريات",
  groups:[
    {
      label: "",
      lines:[
        [
          "Chris",
          "Have we got any bread?",
          "عندنا عيش؟"
        ],
        [
          "Laura",
          "Yes, we've got some.",
          "أيوه، عندنا شوية."
        ],
        [
          "Chris",
          "How much bread have we got?",
          "عندنا عيش قد إيه؟"
        ],
        [
          "Laura",
          "One loaf.",
          "رغيف واحد."
        ],
        [
          "Chris",
          "There aren't many biscuits but we've got a lot of crisps.",
          "البسكوت مش كتير، بس عندنا شيبسي كتير."
        ],
        [
          "Laura",
          "Ok. We'll get some biscuits. What about peas?",
          "طيب. هنجيب شوية بسكوت. والبسلة؟"
        ],
        [
          "Chris",
          "There aren't many peas.",
          "البسلة مش كتير."
        ],
        [
          "Laura",
          "Ok. Is there much rice?",
          "طيب. الرز كتير؟"
        ],
        [
          "Chris",
          "No, there isn't much rice, we'll buy some.",
          "لأ، الرز مش كتير، هنجيب شوية."
        ],
        [
          "Laura",
          "How much rice do we need?",
          "محتاجين رز قد إيه؟"
        ],
        [
          "Chris",
          "Two packs.",
          "كيسين."
        ],
        [
          "Laura",
          "Have we got any milk?",
          "عندنا لبن؟"
        ],
        [
          "Chris",
          "No, we've got to buy some.",
          "لأ، لازم نجيب."
        ],
        [
          "Laura",
          "How many boxes of milk?",
          "كام علبة لبن؟"
        ],
        [
          "Chris",
          "Four boxes.",
          "أربع علبات."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 29, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
