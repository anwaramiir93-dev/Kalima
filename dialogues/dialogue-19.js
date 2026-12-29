import { buildLessonFields } from './lesson-fields.js';
const dialogue = {
  id: "lesson-019",
  dialogueId: 19,
  level: 2,
  title: "Directions",
  titleAr: "الطريق والاتجاهات",
  section: "daily-life",
  level: "A1",
  estimatedMinutes: 6,
  objectives: [
    "Understand and use key expressions about directions.",
    "Practice listening, sentence building, and everyday vocabulary from the dialogue.",
    "Use the dialogue phrases in a short real-life conversation."
  ],
  grammar: {
    explanation: "In this lesson, learn common expressions used for directions. Notice the word order and the way each speaker asks or answers questions. Read each example aloud and compare it with the Arabic meaning.",
    explanationAr: "في الدرس ده هتتعلم التعبيرات الأساسية بتاعة «الاتجاهات». خد بالك من ترتيب الكلمات وطريقة السؤال والجواب في كل جملة، واقرا الأمثلة بصوت عالي وقارنها بمعناها بالعربي.",
    examples: [
      {
        "en": "Excuse me, sir.",
        "ar": "لو سمحت يا فندم."
      },
      {
        "en": "Yes.",
        "ar": "أيوه."
      },
      {
        "en": "Can you tell me how to go to the post office?",
        "ar": "ممكن تقولي أروح مكتب البريد إزاي؟"
      }
    ]
  },
  vocabulary: [
    {
      "word": "Excuse me sir",
      "meaningAr": "لو سمحت يا فندم.",
      "example": "Excuse me, sir."
    },
    {
      "word": "Yes",
      "meaningAr": "أيوه.",
      "example": "Yes."
    },
    {
      "word": "Thank you",
      "meaningAr": "شكرًا.",
      "example": "Thank you."
    },
    {
      "word": "Yes of course",
      "meaningAr": "نعم أيوه، في.",
      "example": "Yes, of course."
    }
  ],
  exercises: [
    {
      "type": "listen-and-type",
      "en": "Excuse me, sir.",
      "ar": "لو سمحت يا فندم.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Excuse me, sir."
      ],
      "id": "lesson-019-ex-001",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Yes.",
      "ar": "أيوه.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Yes."
      ],
      "id": "lesson-019-ex-002",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Can you tell me how to go to the post office?",
      "ar": "ممكن تقولي أروح مكتب البريد إزاي؟",
      "difficulty": 1,
      "acceptedAnswers": [
        "Can you tell me how to go to the post office?"
      ],
      "id": "lesson-019-ex-003",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "listen-and-type",
      "en": "Go down this street, then turn left. It's on the right next to the bank.",
      "ar": "امشي في الشارع ده، وبعدين خد شمال. هو على اليمين جنب البنك.",
      "difficulty": 1,
      "acceptedAnswers": [
        "Go down this street, then turn left. It's on the right next to the bank."
      ],
      "id": "lesson-019-ex-004",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Excuse me, sir.",
      "ar": "لو سمحت يا فندم.",
      "display": "___ me, sir.",
      "blankWord": "Excuse",
      "acceptedAnswers": [
        "Excuse"
      ],
      "difficulty": 1,
      "id": "lesson-019-ex-005",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Yes.",
      "ar": "أيوه.",
      "display": "___.",
      "blankWord": "Yes",
      "acceptedAnswers": [
        "Yes"
      ],
      "difficulty": 1,
      "id": "lesson-019-ex-006",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "fill-blank",
      "en": "Can you tell me how to go to the post office?",
      "ar": "ممكن تقولي أروح مكتب البريد إزاي؟",
      "display": "___ you tell me how to go to the post office?",
      "blankWord": "Can",
      "acceptedAnswers": [
        "Can"
      ],
      "difficulty": 1,
      "id": "lesson-019-ex-007",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "word-order",
      "en": "Excuse me, sir.",
      "ar": "لو سمحت يا فندم.",
      "words": [
        "sir",
        "me,",
        "Excuse"
      ],
      "difficulty": 2,
      "id": "lesson-019-ex-008",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "word-order",
      "en": "Can you tell me how to go to the post office?",
      "ar": "ممكن تقولي أروح مكتب البريد إزاي؟",
      "words": [
        "office",
        "post",
        "the",
        "to",
        "go",
        "to",
        "how",
        "me",
        "tell",
        "you",
        "Can"
      ],
      "difficulty": 2,
      "id": "lesson-019-ex-009",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “Excuse me, sir.” mean?",
      "ar": "لو سمحت يا فندم.",
      "options": [
        "لو سمحت يا فندم.",
        "أيوه.",
        "ممكن تقولي أروح مكتب البريد إزاي؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-019-ex-010",
      "grammarTags": [
        "directions"
      ]
    },
    {
      "type": "multiple-choice",
      "question": "What does “Yes.” mean?",
      "ar": "أيوه.",
      "options": [
        "أيوه.",
        "لو سمحت يا فندم.",
        "ممكن تقولي أروح مكتب البريد إزاي؟"
      ],
      "answerIndex": 0,
      "difficulty": 1,
      "id": "lesson-019-ex-011",
      "grammarTags": [
        "directions"
      ]
    }
  ],

  groups:[
    {
      label: "Situation 1",
      lines:[
        [
          "Sara",
          "Excuse me, sir.",
          "لو سمحت يا فندم."
        ],
        [
          "Sam",
          "Yes.",
          "أيوه."
        ],
        [
          "Sara",
          "Can you tell me how to go to the post office?",
          "ممكن تقولي أروح مكتب البريد إزاي؟"
        ],
        [
          "Sam",
          "Go down this street, then turn left. It's on the right next to the bank.",
          "امشي في الشارع ده، وبعدين خد شمال. هو على اليمين جنب البنك."
        ],
        [
          "Sara",
          "Thank you.",
          "شكرًا."
        ]
      ]
    },
    {
      label: "Situation 2",
      lines:[
        [
          "Tarek",
          "Excuse me, can you help me?",
          "لو سمحت، ممكن تساعدني؟"
        ],
        [
          "Noha",
          "Yes, of course.",
          "نعم أيوه، في."
        ],
        [
          "Tarek",
          "Is there a bank near here?",
          "في بنك قريب من هنا؟"
        ],
        [
          "Noha",
          "Yes, go straight ahead, then turn right. It's between the hotel and the library.",
          "أيوه، كمّل على طول، وبعدين خد يمين. هو بين الفندق والمكتبة."
        ],
        [
          "Tarek",
          "Thank you.",
          "شكرًا."
        ]
      ]
    }
  ]
};

export default {
  ...dialogue,
  ...buildLessonFields({ dialogueId: 19, title: dialogue.title, titleAr: dialogue.titleAr, groups: dialogue.groups })
};
