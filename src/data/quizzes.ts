import { QuizQuestion } from '../types/curriculum';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ========================
  // LOCAL (SRI LANKA)
  // ========================
  {
    id: 'q_sl_1',
    topicId: 'sl_ol_quadratics',
    syllabusId: 'local_sl',
    prompt: 'What are the roots of the quadratic equation:',
    latex: 'x^2 - 7x + 12 = 0',
    options: ['x = 3 or x = 4', 'x = −3 or x = −4', 'x = 2 or x = 6', 'x = 1 or x = 12'],
    correctIndex: 0,
    quickHint: 'Look for two numbers whose product is +12 and sum is −7.',
    detailedSolution: [
      'Factorise x² − 7x + 12 = 0 into (x − 3)(x − 4) = 0.',
      'Check: (−3) × (−4) = +12 and (−3) + (−4) = −7.',
      'Set each factor to zero: x = 3 or x = 4.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_sl_2',
    topicId: 'sl_ol_circles',
    syllabusId: 'local_sl',
    prompt:
      'In a cyclic quadrilateral PQRS, ∠P = 74°. What is the value of the opposite angle ∠R?',
    options: ['74°', '106°', '148°', '90°'],
    correctIndex: 1,
    quickHint: 'Opposite angles of a cyclic quadrilateral add up to 180°.',
    detailedSolution: [
      'By the cyclic quadrilateral theorem: ∠P + ∠R = 180°.',
      'Substitute ∠P = 74°: 74° + ∠R = 180°.',
      '∠R = 180° − 74° = 106°.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_sl_3',
    topicId: 'sl_ol_trig',
    syllabusId: 'local_sl',
    prompt:
      'In a right-angled triangle, the side opposite angle θ is 6 cm and the adjacent side is 6 cm. What is θ?',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 1,
    quickHint: 'Use tan θ = Opposite / Adjacent.',
    detailedSolution: [
      'tan θ = Opposite / Adjacent = 6 / 6 = 1.',
      'The acute angle whose tangent equals 1 is θ = 45°.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_sl_4',
    topicId: 'sl_al_calculus',
    syllabusId: 'local_sl',
    prompt: 'Evaluate the derivative at x = 2 for:',
    latex: 'y = 4x^3 - 5x + 9, \\quad \\left.\\frac{dy}{dx}\\right|_{x=2} = \\;?',
    options: ['38', '43', '48', '52'],
    correctIndex: 1,
    quickHint: 'Differentiate term-by-term using the power rule first.',
    detailedSolution: [
      'Differentiate y = 4x³ − 5x + 9 → dy/dx = 12x² − 5.',
      'Substitute x = 2: dy/dx = 12(2²) − 5 = 12(4) − 5 = 48 − 5 = 43.',
    ],
    difficulty: 'exam',
  },
  {
    id: 'q_sl_5',
    topicId: 'sl_al_kinematics',
    syllabusId: 'local_sl',
    prompt:
      'A car starts from rest and accelerates uniformly at 3 m/s² for 4 s. What distance does it travel?',
    options: ['12 m', '18 m', '24 m', '48 m'],
    correctIndex: 2,
    quickHint: 'Use s = ut + ½at² with u = 0.',
    detailedSolution: [
      'Given: u = 0, a = 3 m/s², t = 4 s.',
      's = ut + ½at² = 0 + ½(3)(4²) = 1.5 × 16 = 24 m.',
    ],
    difficulty: 'exam',
  },

  // ========================
  // CAMBRIDGE (CAIE)
  // ========================
  {
    id: 'q_caie_1',
    topicId: 'caie_igcse_lines',
    syllabusId: 'cambridge',
    prompt: 'Line L has equation y = 3x − 4. What is the gradient of a line perpendicular to L?',
    latex: 'L: \\; y = 3x - 4',
    options: ['3', '−3', '1/3', '−1/3'],
    correctIndex: 3,
    quickHint: 'Perpendicular gradients satisfy m₁ × m₂ = −1.',
    detailedSolution: [
      'The gradient of L is m₁ = 3.',
      'For a perpendicular line: m₂ = −1 / m₁ = −1/3.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_caie_2',
    topicId: 'caie_igcse_mensuration',
    syllabusId: 'cambridge',
    prompt: 'What is the arc length of a quarter-circle (90°) with radius 8 cm in terms of π?',
    options: ['2π cm', '4π cm', '8π cm', '16π cm'],
    correctIndex: 1,
    quickHint: 'Arc length = (90 / 360) × 2πr.',
    detailedSolution: [
      'A quarter-circle is 1/4 of the circumference 2πr.',
      'Arc length = (1/4) × 2π(8) = (1/4) × 16π = 4π cm.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_caie_3',
    topicId: 'caie_al_discriminant',
    syllabusId: 'cambridge',
    prompt: 'For which value of c does the equation below have exactly one repeated real root?',
    latex: 'x^2 - 6x + c = 0',
    options: ['c = 3', 'c = 6', 'c = 9', 'c = 12'],
    correctIndex: 2,
    quickHint: 'Set the discriminant b² − 4ac equal to zero.',
    detailedSolution: [
      'Here a = 1, b = −6, and c is unknown.',
      'Set b² − 4ac = 0: (−6)² − 4(1)(c) = 0.',
      '36 − 4c = 0 → 4c = 36 → c = 9.',
    ],
    difficulty: 'exam',
  },
  {
    id: 'q_caie_4',
    topicId: 'caie_al_integration',
    syllabusId: 'cambridge',
    prompt: 'Evaluate the definite integral:',
    latex: '\\int_0^2 3x^2\\,dx',
    options: ['4', '6', '8', '12'],
    correctIndex: 2,
    quickHint: 'The antiderivative of 3x² is x³.',
    detailedSolution: [
      'Integrate: ∫ 3x² dx = x³.',
      'Evaluate between 0 and 2: 2³ − 0³ = 8 − 0 = 8.',
    ],
    difficulty: 'exam',
  },

  // ========================
  // EDEXCEL (PEARSON)
  // ========================
  {
    id: 'q_edx_1',
    topicId: 'edexcel_igcse_sequences',
    syllabusId: 'edexcel',
    prompt: 'An arithmetic sequence has first term a = 7 and common difference d = 3. What is the 10th term?',
    options: ['30', '34', '37', '40'],
    correctIndex: 1,
    quickHint: 'Use uₙ = a + (n − 1)d with n = 10.',
    detailedSolution: [
      'u₁₀ = a + 9d = 7 + 9(3).',
      'u₁₀ = 7 + 27 = 34.',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_edx_2',
    topicId: 'edexcel_igcse_trig_rules',
    syllabusId: 'edexcel',
    prompt: 'A triangle has sides 6 cm and 10 cm with an included angle of 30°. What is its area?',
    options: ['15 cm²', '30 cm²', '60 cm²', '26 cm²'],
    correctIndex: 0,
    quickHint: 'Use Area = ½ ab sin C (remember sin 30° = 0.5).',
    detailedSolution: [
      'Area = ½ × 6 × 10 × sin 30°.',
      'Area = 30 × 0.5 = 15 cm².',
    ],
    difficulty: 'core',
  },
  {
    id: 'q_edx_3',
    topicId: 'edexcel_ial_logs',
    syllabusId: 'edexcel',
    prompt: 'Find the exact value of:',
    latex: '\\log_3(81)',
    options: ['3', '4', '9', '27'],
    correctIndex: 1,
    quickHint: 'Ask yourself: 3 raised to what power equals 81?',
    detailedSolution: [
      'Since 3⁴ = 3 × 3 × 3 × 3 = 81, log₃(81) = 4.',
    ],
    difficulty: 'exam',
  },
  {
    id: 'q_edx_4',
    topicId: 'edexcel_ial_m1',
    syllabusId: 'edexcel',
    prompt:
      'A resultant horizontal force of 18 N acts on a 4.5 kg box on a smooth table. What is its acceleration?',
    options: ['2 m/s²', '3 m/s²', '4 m/s²', '81 m/s²'],
    correctIndex: 2,
    quickHint: "Apply Newton's Second Law: F = ma.",
    detailedSolution: [
      'F = ma → 18 = 4.5 × a.',
      'a = 18 / 4.5 = 4 m/s².',
    ],
    difficulty: 'exam',
  },
];
