// ── QuizNova — questions.js ──
const CATEGORIES = [
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: '#4ecdc4',
    description: '10 Questions'
  },
  {
    id: 'tech',
    name: 'Technology',
    icon: '💻',
    color: '#7c6bff',
    description: '10 Questions'
  },
  {
    id: 'history',
    name: 'History',
    icon: '🏛️',
    color: '#ffd93d',
    description: '10 Questions'
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    color: '#ff6b6b',
    description: '10 Questions'
  }
];

const QUESTIONS = {
  science: [
    {
      question: "What is the chemical symbol for Gold?",
      options: ["Ag", "Au", "Go", "Gd"],
      answer: 1
    },
    {
      question: "How many bones are in the adult human body?",
      options: ["196", "206", "216", "226"],
      answer: 1
    },
    {
      question: "What planet is known as the Red Planet?",
      options: ["Jupiter", "Venus", "Mars", "Saturn"],
      answer: 2
    },
    {
      question: "What is the speed of light (approx) in km/s?",
      options: ["300,000", "150,000", "450,000", "200,000"],
      answer: 0
    },
    {
      question: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"],
      answer: 2
    },
    {
      question: "Which gas makes up most of Earth's atmosphere?",
      options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
      answer: 3
    },
    {
      question: "What is the atomic number of Carbon?",
      options: ["4", "6", "8", "12"],
      answer: 1
    },
    {
      question: "What force keeps planets in orbit around the Sun?",
      options: ["Magnetism", "Nuclear force", "Gravity", "Friction"],
      answer: 2
    },
    {
      question: "Which organ produces insulin in the human body?",
      options: ["Liver", "Kidney", "Pancreas", "Heart"],
      answer: 2
    },
    {
      question: "What is the boiling point of water at sea level (°C)?",
      options: ["90°C", "95°C", "100°C", "105°C"],
      answer: 2
    }
  ],

  tech: [
    {
      question: "What does 'HTML' stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Logic",
        "Hyper Tool Meta Language"
      ],
      answer: 0
    },
    {
      question: "Which company developed the JavaScript programming language?",
      options: ["Microsoft", "Netscape", "Sun Microsystems", "Apple"],
      answer: 1
    },
    {
      question: "What does 'CPU' stand for?",
      options: [
        "Central Processing Unit",
        "Core Power Unit",
        "Computer Program Utility",
        "Control Processing Unit"
      ],
      answer: 0
    },
    {
      question: "Which data structure operates on LIFO principle?",
      options: ["Queue", "Array", "Stack", "Linked List"],
      answer: 2
    },
    {
      question: "What is the full form of 'URL'?",
      options: [
        "Universal Resource Locator",
        "Uniform Resource Locator",
        "Unified Reference Link",
        "Universal Reference Link"
      ],
      answer: 1
    },
    {
      question: "Which programming language is known as 'write once, run anywhere'?",
      options: ["Python", "C++", "Java", "Go"],
      answer: 2
    },
    {
      question: "What symbol is used to denote a comment in Python?",
      options: ["//", "/*", "#", "--"],
      answer: 2
    },
    {
      question: "What does 'RAM' stand for?",
      options: [
        "Rapid Access Memory",
        "Random Access Memory",
        "Read Access Module",
        "Runtime Allocation Memory"
      ],
      answer: 1
    },
    {
      question: "In binary, what is the decimal value of '1010'?",
      options: ["8", "10", "12", "14"],
      answer: 1
    },
    {
      question: "Which company created the Git version control system?",
      options: ["Microsoft", "GitHub", "Linus Torvalds", "Apache"],
      answer: 2
    }
  ],

  history: [
    {
      question: "In which year did World War II end?",
      options: ["1943", "1944", "1945", "1946"],
      answer: 2
    },
    {
      question: "Who was the first President of the United States?",
      options: ["John Adams", "Thomas Jefferson", "Abraham Lincoln", "George Washington"],
      answer: 3
    },
    {
      question: "The ancient city of Rome was built on how many hills?",
      options: ["5", "6", "7", "8"],
      answer: 2
    },
    {
      question: "Which empire was ruled by Genghis Khan?",
      options: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Persian Empire"],
      answer: 1
    },
    {
      question: "In which year did India gain independence from British rule?",
      options: ["1945", "1947", "1948", "1950"],
      answer: 1
    },
    {
      question: "The French Revolution began in which year?",
      options: ["1776", "1789", "1799", "1801"],
      answer: 1
    },
    {
      question: "Who painted the Mona Lisa?",
      options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"],
      answer: 2
    },
    {
      question: "Which ancient wonder was located in Alexandria?",
      options: ["Colosseum", "Great Wall", "Lighthouse", "Hanging Gardens"],
      answer: 2
    },
    {
      question: "The Cold War was primarily between the USA and which other country?",
      options: ["China", "Germany", "USSR", "Japan"],
      answer: 2
    },
    {
      question: "In which year did the Berlin Wall fall?",
      options: ["1987", "1988", "1989", "1991"],
      answer: 2
    }
  ],

  sports: [
    {
      question: "How many players are there in a standard football (soccer) team?",
      options: ["9", "10", "11", "12"],
      answer: 2
    },
    {
      question: "Which country has won the most FIFA World Cup titles?",
      options: ["Germany", "Argentina", "Brazil", "France"],
      answer: 2
    },
    {
      question: "In tennis, what is the term for a score of 40-40?",
      options: ["Tie", "Deuce", "Set point", "Break point"],
      answer: 1
    },
    {
      question: "How many rings are on the Olympic flag?",
      options: ["4", "5", "6", "7"],
      answer: 1
    },
    {
      question: "Which sport is played at Wimbledon?",
      options: ["Cricket", "Badminton", "Tennis", "Squash"],
      answer: 2
    },
    {
      question: "In basketball, how many points is a regular field goal worth?",
      options: ["1", "2", "3", "4"],
      answer: 1
    },
    {
      question: "Which country hosted the 2016 Summer Olympics?",
      options: ["China", "UK", "Brazil", "Japan"],
      answer: 2
    },
    {
      question: "How long is a standard marathon race (km)?",
      options: ["40.2", "42.195", "44.5", "45"],
      answer: 1
    },
    {
      question: "In cricket, how many balls are in a standard over?",
      options: ["4", "5", "6", "8"],
      answer: 2
    },
    {
      question: "Who holds the record for most Olympic gold medals?",
      options: ["Usain Bolt", "Carl Lewis", "Michael Phelps", "Mark Spitz"],
      answer: 2
    }
  ]
};