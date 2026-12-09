/** The four pillars of the site, used by the home page, the hub pages and the default menu. */
export interface PillarItem { label: string; url: string; note: string }
export interface Pillar { url: string; title: string; intro: string; items: PillarItem[] }

export const PILLARS: Pillar[] = [
  {
    url: '/english-learning', title: 'English Learning', intro: 'Lessons and reference for every skill, from A1 to C2.',
    items: [
      { label: 'Grammar', url: '/learn/grammar', note: 'Lessons by level' },
      { label: 'Vocabulary', url: '/vocabulary', note: 'Word lists, examples and topics' },
      { label: 'Pronunciation', url: '/learn/pronunciation', note: 'Sounds and how to say them' },
      { label: 'Listening', url: '/learn/listening', note: 'Lessons, dictation and dialogues' },
      { label: 'Speaking', url: '/learn/speaking', note: 'Topics and model sentences' },
    ],
  },
  {
    url: '/tools', title: 'Interactive Tools', intro: 'Practise by doing: type, tap, speak and play.',
    items: [
      { label: 'Vocabulary Trainer', url: '/tools/vocabulary', note: 'Type the word for a definition' },
      { label: 'Grammar Checker', url: '/tools/grammar-checker', note: 'Find mistakes in your writing' },
      { label: 'English Quiz', url: '/quiz', note: 'Multiple choice with explanations' },
      { label: 'Sentence Builder', url: '/tools/sentence-builder', note: 'Put the words in order' },
      { label: 'Pronunciation Practice', url: '/tools/pronunciation', note: 'Speak into the microphone and compare' },
    ],
  },
  {
    url: '/practice', title: 'Tests & Exercises', intro: 'Find your level, prepare for exams and practise a little every day.',
    items: [
      { label: 'English Level Test', url: '/practice/level-test', note: 'Estimate your level' },
      { label: 'CEFR A1–C2', url: '/cefr', note: 'Study level by level' },
      { label: 'IELTS Practice', url: '/practice/ielts', note: 'Questions and timed mock tests' },
      { label: 'TOEFL Practice', url: '/practice/toefl', note: 'Questions and timed mock tests' },
      { label: 'Daily Exercises', url: '/practice/daily', note: 'A new set every day' },
    ],
  },
  {
    url: '/resources', title: 'Learning Resources', intro: 'Material to download, print and keep.',
    items: [
      { label: 'PDF Worksheets', url: '/resources/worksheet', note: 'Printable exercises' },
      { label: 'Study Guides', url: '/resources/study-guide', note: 'How to study on your own' },
      { label: 'English Books', url: '/resources/books', note: 'Recommended reading' },
      { label: 'Vocabulary Lists', url: '/resources/vocabulary-lists', note: 'Word lists and CSV download' },
      { label: 'Learning Roadmaps', url: '/resources/roadmaps', note: 'Plans for your goals' },
    ],
  },
];

/** Extra practice that belongs with a pillar but is not in its core list. */
export const MORE: Record<string, PillarItem[]> = {
  '/tools': [
    { label: 'Dictation', url: '/tools/dictation', note: 'Listen and type what you hear' },
    { label: 'Word Games', url: '/games', note: 'Word Rain, Crossword, Balloon Pop and more' },
    { label: 'Turtle Race', url: '/game', note: 'Timed quiz game, A1 to C2' },
  ],
  '/practice': [
    { label: 'Mock tests', url: '/mock', note: 'Timed IELTS and TOEFL tests with marking' },
    { label: 'Word Review', url: '/review', note: 'Spaced repetition for your words' },
  ],
  '/english-learning': [
    { label: 'Dialogues', url: '/dialogues', note: 'Read and listen with male and female voices' },
  ],
};
