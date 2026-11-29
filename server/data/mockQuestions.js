// Pre-written sample questions for mock mode.
// Used when GEMINI_API_KEY is not set.

const mockSets = {
  biology: [
    {
      id: 'b1',
      question: 'What is the primary function of chlorophyll in photosynthesis?',
      options: [
        'To absorb carbon dioxide from the air',
        'To absorb light energy and convert it to chemical energy',
        'To transport water from the roots to the leaves',
        'To release oxygen into the atmosphere',
      ],
      correctIndex: 1,
      topic: 'Photosynthesis',
    },
    {
      id: 'b2',
      question: 'In which part of the chloroplast do the light-dependent reactions occur?',
      options: ['Stroma', 'Outer membrane', 'Thylakoid membrane', 'Cytoplasm'],
      correctIndex: 2,
      topic: 'Photosynthesis',
    },
    {
      id: 'b3',
      question: 'What molecule is produced by the light-independent reactions (Calvin cycle)?',
      options: ['ATP', 'NADPH', 'Glucose (G3P)', 'Oxygen'],
      correctIndex: 2,
      topic: 'Calvin Cycle',
    },
    {
      id: 'b4',
      question: 'Which organelle is responsible for cellular respiration in eukaryotic cells?',
      options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'],
      correctIndex: 2,
      topic: 'Cell Organelles',
    },
    {
      id: 'b5',
      question: 'What is the net ATP yield from one glucose molecule during glycolysis?',
      options: ['38 ATP', '2 ATP', '34 ATP', '6 ATP'],
      correctIndex: 1,
      topic: 'Cellular Respiration',
    },
  ],
  history: [
    {
      id: 'h1',
      question: 'Which event is widely considered the trigger for World War I?',
      options: [
        'The sinking of the Lusitania',
        'The assassination of Archduke Franz Ferdinand',
        'The signing of the Treaty of Versailles',
        'Germany\'s invasion of Poland',
      ],
      correctIndex: 1,
      topic: 'World War I',
    },
    {
      id: 'h2',
      question: 'The Treaty of Versailles was signed in which year?',
      options: ['1917', '1918', '1919', '1920'],
      correctIndex: 2,
      topic: 'World War I',
    },
    {
      id: 'h3',
      question: 'Which alliance system included Germany, Austria-Hungary, and Italy before WWI?',
      options: ['Triple Entente', 'Central Powers', 'Triple Alliance', 'Allied Forces'],
      correctIndex: 2,
      topic: 'WWI Alliances',
    },
    {
      id: 'h4',
      question: 'What economic policy did Stalin use to rapidly industrialize the Soviet Union?',
      options: ['New Economic Policy', 'Five-Year Plans', 'Marshall Plan', 'Glasnost'],
      correctIndex: 1,
      topic: 'Soviet History',
    },
    {
      id: 'h5',
      question: 'The Cold War was primarily a conflict between which two superpowers?',
      options: ['USA and China', 'USSR and UK', 'USA and USSR', 'USA and Germany'],
      correctIndex: 2,
      topic: 'Cold War',
    },
  ],
  programming: [
    {
      id: 'p1',
      question: 'What does the "this" keyword refer to in a JavaScript object method?',
      options: [
        'The global window object',
        'The function itself',
        'The object the method belongs to',
        'The parent class',
      ],
      correctIndex: 2,
      topic: 'JavaScript Fundamentals',
    },
    {
      id: 'p2',
      question: 'Which data structure follows the Last In, First Out (LIFO) principle?',
      options: ['Queue', 'Linked List', 'Stack', 'Hash Map'],
      correctIndex: 2,
      topic: 'Data Structures',
    },
    {
      id: 'p3',
      question: 'What is the time complexity of binary search on a sorted array?',
      options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
      correctIndex: 2,
      topic: 'Algorithms',
    },
    {
      id: 'p4',
      question: 'In React, what hook would you use to perform a side effect after render?',
      options: ['useState', 'useContext', 'useEffect', 'useReducer'],
      correctIndex: 2,
      topic: 'React',
    },
    {
      id: 'p5',
      question: 'Which HTTP method is typically used to update an existing resource partially?',
      options: ['GET', 'PUT', 'PATCH', 'DELETE'],
      correctIndex: 2,
      topic: 'REST APIs',
    },
  ],
}

// Practice questions for weak topics
const practiceByTopic = {
  Photosynthesis: [
    {
      id: 'pb1',
      question: 'What are the two main stages of photosynthesis?',
      options: [
        'Glycolysis and Krebs cycle',
        'Light-dependent and light-independent reactions',
        'Fermentation and oxidation',
        'Mitosis and meiosis',
      ],
      correctIndex: 1,
      topic: 'Photosynthesis',
    },
    {
      id: 'pb2',
      question: 'Which gas is released as a byproduct of the light-dependent reactions?',
      options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
      correctIndex: 2,
      topic: 'Photosynthesis',
    },
  ],
  'Calvin Cycle': [
    {
      id: 'pb3',
      question: 'What is the main input molecule fixed during the Calvin Cycle?',
      options: ['Oxygen', 'Carbon dioxide', 'Glucose', 'ATP'],
      correctIndex: 1,
      topic: 'Calvin Cycle',
    },
  ],
  default: [
    {
      id: 'pd1',
      question: 'Which of the following best describes active recall as a study technique?',
      options: [
        'Re-reading notes multiple times',
        'Testing yourself on material without looking at notes',
        'Highlighting key terms in a textbook',
        'Watching video lectures',
      ],
      correctIndex: 1,
      topic: 'Study Skills',
    },
    {
      id: 'pd2',
      question: 'The spacing effect in learning suggests that distributed practice is:',
      options: [
        'Less effective than massed practice',
        'Only useful for memorization tasks',
        'More effective than cramming for long-term retention',
        'Only effective for visual learners',
      ],
      correctIndex: 2,
      topic: 'Learning Science',
    },
    {
      id: 'pd3',
      question: 'Which technique involves connecting new information to existing knowledge?',
      options: ['Rote memorization', 'Elaborative interrogation', 'Speed reading', 'Passive review'],
      correctIndex: 1,
      topic: 'Learning Science',
    },
  ],
}

module.exports = { mockSets, practiceByTopic }
