import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: "lesson-018",
  dialogueId: 18,
  level: 2,
  title: "Can you spell your name?",
  titleAr: "التهجئة والجمارك",
  section: "daily-life",
  level: "A1",
  estimatedMinutes: 9,
  objectives: [
    "Understand and use key expressions about can you spell your name?.",
    "Practice listening, sentence building, and everyday vocabulary from the dialogue.",
    "Use the dialogue phrases in a short real-life conversation."
  ],
  grammar: {
    explanation: "In this lesson, learn common expressions used for can you spell your name?. Notice the word order and the way each speaker asks or answers questions. Read each example aloud and compare it with the Arabic meaning.",
    explanationAr: "في الدرس ده هتتعلم التعبيرات الأساسية بتاعة «التهجئة والجمارك». خد بالك من ترتيب الكلمات وطريقة السؤال والجواب في كل جملة، واقرا الأمثلة بصوت عالي وقارنها بمعناها بالعربي.",
    examples: [
      {
        "en": "What's that, sir? I can't understand you.",
        "ar": "إيه ده يا فندم؟ مش فاهم حاجة."
      },
      {
        "en": "Pardon!",
        "ar": "نعم؟"
      },
      {
        "en": "Can you speak English?",
        "ar": "تعرف تتكلم إنجليزي؟"
      }
    ]
  },
  vocabulary: [
    {
      "word": "Pardon",
      "meaningAr": "نعم؟",
      "example": "Pardon!"
    },
    {
      "word": "Can you speak English",
      "meaningAr": "تعرف تتكلم إنجليزي؟",
      "example": "Can you speak English?"
    },
    {
      "word": "Yes I can speak English",
      "meaningAr": "أيوه، أعرف أتكلم إنجليزي.",
      "example": "Yes, I can speak English."
    },
    {
      "word": "Well what's your name",
      "meaningAr": "طيب، اسمك إيه؟",
      "example": "Well, what's your name?"
    },
    {
      "word": "James Walkman",
      "meaningAr": "جيمس ووكمان.",
      "example": "James Walkman."
    },
    {
      "word": "Can you spell it please",
      "meaningAr": "ممكن تقولي حروفه؟",
      "example": "Can you spell it, please?"
    },
    {
      "word": "James J-A-M-E-S Walkman W-A-L-K-M-A-N",
      "meaningAr": "جيمس، J-A-M-E-S. ووكمان، W-A-L-K-M-A-N.",
      "example": "James, J-A-M-E-S. Walkman, W-A-L-K-M-A-N."
    },
    {
      "word": "Yes here you are",
      "meaningAr": "أيوه، اتفضل.",
      "example": "Yes, here you are."
    }
  ],
  exercises: [
    {
      "type": "listen-and-type",
      "en": "What's that, sir? I can't understand you.",
      "ar": "إيه ده يا فندم؟ مش فاهم حاجة.",
      "difficulty": 1,
      "acceptedAnswers": [
        "What's that, sir? I can't understand you."
      ],
      "id": "lesson-018-ex-001",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Pardon!",
      "ar": "نعم؟",
      "difficulty": 1,
      "acceptedAnswers": [
        "Pardon!"
      ],
      "id": "lesson-018-ex-002",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Can you speak English?",
      "ar": "تعرف تتكلم إنجليزي؟",
      "difficulty": 1,
      "acceptedAnswers": [
        "Can you speak English?"
      ],
      "id": "lesson-018-ex-003",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Yes, I can speak English.",
      "ar": "أيوه، أعرف أتكلم إنجليزي.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Yes, I can speak English."
      ],
      "id": "lesson-018-ex-004",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "fill-blank",
      "en": "What's that, sir? I can't understand you.",
      "ar": "إيه ده يا فندم؟ مش فاهم حاجة.",
      "display": "___ that, sir? I can't understand you.",
      "blankWord": "What's",
      "acceptedAnswers": [
        "What's"
      ],
      "difficulty": 1,
      "id": "lesson-018-ex-005",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Pardon!",
      "ar": "نعم؟",
      "display": "___!",
      "blankWord": "Pardon",
      "acceptedAnswers": [
        "Pardon"
      ],
      "difficulty": 1,
      "id": "lesson-018-ex-006",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Can you speak English?",
      "ar": "تعرف تتكلم إنجليزي؟",
      "display": "___ you speak English?",
      "blankWord": "Can",
      "acceptedAnswers": [
        "Can"
      ],
      "difficulty": 1,
      "id": "lesson-018-ex-007",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "word-order",
      "en": "What's that, sir? I can't understand you.",
      "ar": "إيه ده يا فندم؟ مش فاهم حاجة.",
      "words": [
        "you",
        "understand",
        "can't",
        "I",
        "sir?",
        "that,",
        "What's"
      ],
      "difficulty": 2,
      "id": "lesson-018-ex-008",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "word-order",
      "en": "Can you speak English?",
      "ar": "تعرف تتكلم إنجليزي؟",
      "words": [
        "English",
        "speak",
        "you",
        "Can"
      ],
      "difficulty": 2,
      "id": "lesson-018-ex-009",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “What's that, sir? I can't understand you.” mean?",
      "ar": "إيه ده يا فندم؟ مش فاهم حاجة.",
      "options": [
        "إيه ده يا فندم؟ مش فاهم حاجة.",
        "نعم؟",
        "تعرف تتكلم إنجليزي؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-018-ex-010",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “Pardon!” mean?",
      "ar": "نعم؟",
      "options": [
        "نعم؟",
        "إيه ده يا فندم؟ مش فاهم حاجة.",
        "تعرف تتكلم إنجليزي؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-018-ex-011",
      "grammarTags": [
        "can-you-spell-your-name"
      ]
    }
  ],

  groups:[
    {
      label: "",
      lines:[
        [
          "Customs Officer",
          "What's that, sir? I can't understand you.",
          "إيه ده يا فندم؟ مش فاهم حاجة."
        ],
        [
          "Mr. James",
          "Pardon!",
          "نعم؟"
        ],
        [
          "Customs Officer",
          "Can you speak English?",
          "تعرف تتكلم إنجليزي؟"
        ],
        [
          "Mr. James",
          "Yes, I can speak English.",
          "أيوه، أعرف أتكلم إنجليزي."
        ],
        [
          "Customs Officer",
          "Well, what's your name?",
          "طيب، اسمك إيه؟"
        ],
        [
          "Mr. James",
          "James Walkman.",
          "جيمس ووكمان."
        ],
        [
          "Customs Officer",
          "Can you spell it, please?",
          "ممكن تقولي حروفه؟"
        ],
        [
          "Mr. James",
          "James, J-A-M-E-S. Walkman, W-A-L-K-M-A-N.",
          "جيمس، J-A-M-E-S. ووكمان، W-A-L-K-M-A-N."
        ],
        [
          "Customs Officer",
          "All right. Can I see your passport?",
          "ماشي. ممكن أشوف الباسبور؟"
        ],
        [
          "Mr. James",
          "Yes, here you are.",
          "أيوه، اتفضل."
        ],
        [
          "Customs Officer",
          "Where are your luggage?",
          "شنطك فين؟"
        ],
        [
          "Mr. James",
          "Here, these two.",
          "اتفضل، دول الاتنين."
        ],
        [
          "Customs Officer",
          "Can you open them?",
          "ممكن تفتحهم؟"
        ],
        [
          "Mr. James",
          "No, I can't. I don't have the keys.",
          "لأ، مش هعرف. المفاتيح مش معايا."
        ],
        [
          "Customs Officer",
          "Mmm, I can open them.",
          "ممم، أنا أقدر أفتحهم."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 18, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
