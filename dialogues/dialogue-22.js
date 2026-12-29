import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 22,
  level: 2,
  title: "At what time did you come home?",
  titleAr: "تسأل هي هترجع إمتى",
  groups:[
    {
      label: "",
      lines:[
        [
          "Father",
          "At what time did you come home last night?",
          "رجعت البيت امبارح الساعة كام؟"
        ],
        [
          "Jacky",
          "Oh! I don't know. About twelve o'clock.",
          "آه! مش عارف. حوالي الاتناشر."
        ],
        [
          "Father",
          "But I didn't hear you.",
          "بس أنا مسمعتش حاجة."
        ],
        [
          "Jacky",
          "Well, I came in quietly. I didn't want to wake you up.",
          "أنا دخلت بالراحة. مكنتش عايز أصحيك."
        ],
        [
          "Father",
          "Where did you go?",
          "رحت فين؟"
        ],
        [
          "Jacky",
          "I went to a folk concert.",
          "رحت حفلة أغاني شعبية."
        ],
        [
          "Father",
          "With whom did you go?",
          "رحت مع مين؟"
        ],
        [
          "Jacky",
          "I went with Alice and Mary.",
          "رحت مع أليس وماري."
        ],
        [
          "Father",
          "Why did you come back so late? A concert doesn't go on till midnight.",
          "رجعت متأخر كده ليه؟ الحفلة مش بتكمل لنص الليل."
        ],
        [
          "Jacky",
          "Yes, but I went to Alice's house, and we had coffee. Then we started talking about politics.",
          "أيوه، بس أنا رحت بيت أليس، وشربنا قهوة. وبعدين بدأنا نتكلم في السياسة."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 22, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
