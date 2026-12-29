import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: 38,
  level: 2,
  title: "You have to pay for the prescription",
  titleAr: "زيارة للدكتور",
  groups:[
    {
      label: "",
      lines:[
        [
          "Doctor",
          "Hello. Come and sit down. What seems to be the matter?",
          "أهلًا. اتفضل اقعد. في إيه؟"
        ],
        [
          "Manuel",
          "Well, I haven't felt very well for a few days. I've got a bit of a temperature, and I just feel terrible.",
          "أنا مش حاسس بكده من كام يوم. عندي سخونية شوية، وحاسس إني تعبان جدًا."
        ],
        [
          "Doctor",
          "Have you felt sick?",
          "حسّيت بغثيان؟"
        ],
        [
          "Manuel",
          "I've been sick a few times.",
          "اتقيأت كام مرة."
        ],
        [
          "Doctor",
          "Well, your glands aren't swollen. Have you got a sore throat?",
          "الغدد مش وارمة. عندك التهاب في الزور؟"
        ],
        [
          "Manuel",
          "No, I haven't.",
          "لأ، مفيش."
        ],
        [
          "Doctor",
          "Have you had diarrhea at all?",
          "عندك إسهال؟"
        ],
        [
          "Manuel",
          "Yes, I have actually.",
          "أيوه، فعلاً."
        ],
        [
          "Doctor",
          "Have you had anything to eat recently?",
          "أكلت حاجة الفترة الأخيرة؟"
        ],
        [
          "Manuel",
          "I went to a barbecue and the chicken wasn't well cooked.",
          "رحت مشويات، والفراخ مكنتش مستوية كويس."
        ],
        [
          "Doctor",
          "You should have a day or two in bed. I'll write you a prescription.",
          "لازم ترتاح في السرير يوم أو اتنين. هكتبلك روشتة."
        ],
        [
          "Manuel",
          "Thank you. Do I have to pay you?",
          "شكرًا. أدفعلك كام؟"
        ],
        [
          "Doctor",
          "No, seeing me is free, but you have to pay for the prescription. It's £6.",
          "لأ، الكشف ببلاش، بس تدفع الروشتة. ستة جنيه."
        ],
        [
          "Manuel",
          "Right, thank you.",
          "حسناً، شكرًا."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 38, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
