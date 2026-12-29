import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: "lesson-017",
  dialogueId: 17,
  level: 2,
  title: "She has got long straight hair",
  titleAr: "وصف شخص",
  section: "daily-life",
  level: "A1",
  estimatedMinutes: 5,
  objectives: [
    "Understand and use key expressions about she has got long straight hair.",
    "Practice listening, sentence building, and everyday vocabulary from the dialogue.",
    "Use the dialogue phrases in a short real-life conversation."
  ],
  grammar: {
    explanation: "In this lesson, learn common expressions used for she has got long straight hair. Notice the word order and the way each speaker asks or answers questions. Read each example aloud and compare it with the Arabic meaning.",
    explanationAr: "في الدرس ده هتتعلم التعبيرات الأساسية بتاعة «وصف الشخص». خد بالك من ترتيب الكلمات وطريقة السؤال والجواب في كل جملة، واقرا الأمثلة بصوت عالي وقارنها بمعناها بالعربي.",
    examples: [
      {
        "en": "Hey Ramy.",
        "ar": "أهلًا رامي."
      },
      {
        "en": "Ayman, nice to see you.",
        "ar": "أيمن، منور."
      },
      {
        "en": "Where are you going?",
        "ar": "رايح فين؟"
      }
    ]
  },
  vocabulary: [
    {
      "word": "Hey Ramy",
      "meaningAr": "أهلًا رامي.",
      "example": "Hey Ramy."
    },
    {
      "word": "Ayman nice to see you",
      "meaningAr": "أيمن، منور.",
      "example": "Ayman, nice to see you."
    },
    {
      "word": "Where are you going",
      "meaningAr": "رايح فين؟",
      "example": "Where are you going?"
    },
    {
      "word": "Congratulations",
      "meaningAr": "مبروك!",
      "example": "Congratulations!"
    },
    {
      "word": "She's pretty",
      "meaningAr": "هي جميلة.",
      "example": "She's pretty."
    }
  ],
  exercises: [
    {
      "type": "listen-and-type",
      "en": "Hey Ramy.",
      "ar": "أهلًا رامي.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Hey Ramy."
      ],
      "id": "lesson-017-ex-001",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Ayman, nice to see you.",
      "ar": "أيمن، منور.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Ayman, nice to see you."
      ],
      "id": "lesson-017-ex-002",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Where are you going?",
      "ar": "رايح فين؟",
      "difficulty": 1,
      "acceptedAnswers": [
        "Where are you going?"
      ],
      "id": "lesson-017-ex-003",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "I'm going to the hairdresser. Tomorrow is my wedding party.",
      "ar": "رايح للحلاق. بكرة فرحي.",
      "difficulty": 1,
      "acceptedAnswers": [
        "I'm going to the hairdresser. Tomorrow is my wedding party."
      ],
      "id": "lesson-017-ex-004",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Hey Ramy.",
      "ar": "أهلًا رامي.",
      "display": "___ Ramy.",
      "blankWord": "Hey",
      "acceptedAnswers": [
        "Hey"
      ],
      "difficulty": 1,
      "id": "lesson-017-ex-005",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Ayman, nice to see you.",
      "ar": "أيمن، منور.",
      "display": "___, nice to see you.",
      "blankWord": "Ayman",
      "acceptedAnswers": [
        "Ayman"
      ],
      "difficulty": 1,
      "id": "lesson-017-ex-006",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Where are you going?",
      "ar": "رايح فين؟",
      "display": "___ are you going?",
      "blankWord": "Where",
      "acceptedAnswers": [
        "Where"
      ],
      "difficulty": 1,
      "id": "lesson-017-ex-007",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "word-order",
      "en": "Ayman, nice to see you.",
      "ar": "أيمن، منور.",
      "words": [
        "you",
        "see",
        "to",
        "nice",
        "Ayman,"
      ],
      "difficulty": 2,
      "id": "lesson-017-ex-008",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "word-order",
      "en": "Where are you going?",
      "ar": "رايح فين؟",
      "words": [
        "going",
        "you",
        "are",
        "Where"
      ],
      "difficulty": 2,
      "id": "lesson-017-ex-009",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “Hey Ramy.” mean?",
      "ar": "أهلًا رامي.",
      "options": [
        "أهلًا رامي.",
        "أيمن، منور.",
        "رايح فين؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-017-ex-010",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “Ayman, nice to see you.” mean?",
      "ar": "أيمن، منور.",
      "options": [
        "أيمن، منور.",
        "أهلًا رامي.",
        "رايح فين؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-017-ex-011",
      "grammarTags": [
        "she-has-got-long-straight-ha"
      ]
    }
  ],

  groups:[
    {
      label: "",
      lines:[
        [
          "Ayman",
          "Hey Ramy.",
          "أهلًا رامي."
        ],
        [
          "Ramy",
          "Ayman, nice to see you.",
          "أيمن، منور."
        ],
        [
          "Ayman",
          "Where are you going?",
          "رايح فين؟"
        ],
        [
          "Ramy",
          "I'm going to the hairdresser. Tomorrow is my wedding party.",
          "رايح للحلاق. بكرة فرحي."
        ],
        [
          "Ayman",
          "Congratulations!",
          "مبروك!"
        ],
        [
          "Ramy",
          "Sarah. This is her photo. She's got long straight hair and brown eyes.",
          "سارة. دي صورتها. شعرها طويل وناعم وعينيها بني."
        ],
        [
          "Ayman",
          "She's pretty.",
          "هي جميلة."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 17, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
