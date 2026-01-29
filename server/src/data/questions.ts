import { Question } from '../types';

/**
 * Minimal seed questions for the assessment.
 * In a real product, these would be stored in a DB (e.g., AWS RDS / DynamoDB),
 * versioned, and editable via an internal admin tool.
 */
export const QUESTIONS: Question[] = [
  {
    id: 'fb-1',
    sport: 'football',
    prompt: 'How many points is a touchdown worth (before the extra point/2-point attempt)?',
    options: ['3', '6', '7', '2'],
    answerIndex: 1,
    explanation: 'A touchdown is worth 6 points. The PAT (extra point) is attempted afterward.',
  },
  {
    id: 'fb-2',
    sport: 'football',
    prompt: 'What is the standard length (in yards) needed for a first down?',
    options: ['5 yards', '10 yards', '15 yards', '20 yards'],
    answerIndex: 1,
    explanation: 'Teams generally need 10 yards to earn a new set of downs (a first down).',
  },
  {
    id: 'fb-3',
    sport: 'football',
    prompt: 'What is it called when the defense catches a pass intended for the offense?',
    options: ['Fumble', 'Interception', 'Sack', 'Safety'],
    answerIndex: 1,
    explanation: 'An interception happens when the defense catches a forward pass.',
  },
  {
    id: 'bb-1',
    sport: 'baseball',
    prompt: 'How many strikes result in a strikeout?',
    options: ['2', '3', '4', '5'],
    answerIndex: 1,
    explanation: 'A batter strikes out after 3 strikes.',
  },
  {
    id: 'bb-2',
    sport: 'baseball',
    prompt: 'How many outs end a half-inning?',
    options: ['2', '3', '4', '6'],
    answerIndex: 1,
    explanation: 'Each half-inning ends after 3 outs.',
  },
  {
    id: 'bb-3',
    sport: 'baseball',
    prompt: 'What is it called when a batter hits the ball and safely reaches first base without an error being made?',
    options: ['Walk', 'Home run', 'Hit', 'Sacrifice'],
    answerIndex: 2,
    explanation: 'That is scored as a hit (assuming no error).',
  },
];
