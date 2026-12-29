import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 21,
  level: 2,
  title: "I didn't sleep well last night",
  titleAr: "سهر وحفلات",
  groups:[
    {
      label: "",
      lines:[
        [
          "Hossam",
          "You look tired.",
          "شكلك تعبان."
        ],
        [
          "Sami",
          "Yes, I didn't sleep well last night.",
          "أيوه، مانمتش كويس امبارح."
        ],
        [
          "Hossam",
          "Why?",
          "ليه؟"
        ],
        [
          "Sami",
          "Because I went to Hadi's party.",
          "عشان رحت حفلة هادي."
        ],
        [
          "Hossam",
          "Did you spend a long time there?",
          "قعدت هناك كتير؟"
        ],
        [
          "Sami",
          "Yes, I came back at 3 o'clock in the morning.",
          "أيوه، رجعت الساعة تلاتة الصبح."
        ],
        [
          "Hossam",
          "Did you find a taxi?",
          "لقيت تاكسي؟"
        ],
        [
          "Sami",
          "No, I didn't. But one of my friends gave me a lift.",
          "لأ. بس واحد صاحبي وصّلني."
        ],
        [
          "Hossam",
          "I'll leave you now. Sleep well!",
          "هسيبك دلوقتي. نام كويس!"
        ],
        [
          "Sami",
          "Thank you.",
          "شكرًا."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 21, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
