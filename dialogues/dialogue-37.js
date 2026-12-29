import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 37,
  level: 2,
  title: "There's a little but not much",
  titleAr: "شراء وحاجات بالكمية",
  groups:[
    {
      label: "",
      lines:[
        [
          "Jane",
          "How much milk do we need?",
          "محتاجين لبن قد إيه؟"
        ],
        [
          "Sarah",
          "Two pints.",
          "لترين."
        ],
        [
          "Jane",
          "And how many eggs?",
          "وكام بيضة؟"
        ],
        [
          "Sarah",
          "A dozen.",
          "دستة."
        ],
        [
          "Jane",
          "How many tomatoes?",
          "وكام طماطم؟"
        ],
        [
          "Sarah",
          "A kilo is enough.",
          "كيلو يكفي."
        ],
        [
          "Jane",
          "And butter, how much?",
          "والزبدة، قد إيه؟"
        ],
        [
          "Sarah",
          "Just one packet.",
          "باكو واحد بس."
        ],
        [
          "Jane",
          "Do we need anything else?",
          "محتاجين حاجة تانية؟"
        ],
        [
          "Sarah",
          "We've got some bananas but there aren't any grapes.",
          "عندنا موز، بس مفيش عنب."
        ],
        [
          "Jane",
          "What about coffee?",
          "والقهوة؟"
        ],
        [
          "Sarah",
          "There is a little, but not much.",
          "في شوية، بس مش كتير."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 37, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
