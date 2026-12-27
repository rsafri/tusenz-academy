import { Topic } from '../types/curriculum';

export const TOPICS: Topic[] = [
  // ========================
  // LOCAL (SRI LANKA)
  // ========================
  {
    id: 'sl_ol_quadratics',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'local_sl',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'GCE O/L • Gr 11',
    title: 'Quadratic Equations',
    subtitle: 'Factorisation, completing the square & formula method',
    estimatedMinutes: 8,
    isPro: false,
    summaryPoints: [
      'A quadratic equation has the standard form ax² + bx + c = 0 where a ≠ 0.',
      'First check if the expression factorises cleanly into (px + q)(rx + s) = 0.',
      'For equations that do not factorise into integers, use completing the square or the quadratic formula.',
    ],
    keyFormulas: [
      {
        label: 'Standard Form',
        expression: 'ax² + bx + c = 0',
        latex: 'ax^2 + bx + c = 0',
      },
      {
        label: 'Quadratic Formula',
        expression: 'x = [ -b ± √(b² − 4ac) ] / 2a',
        latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      },
      {
        label: 'Perfect Square',
        expression: 'x² + bx + (b/2)² = (x + b/2)²',
        latex: 'x^2 + bx + \\left(\\frac{b}{2}\\right)^2 = \\left(x + \\frac{b}{2}\\right)^2',
      },
    ],
    workedExamples: [
      {
        id: 'sl_q_ex1',
        title: 'Solving by Factorisation (O/L Part I)',
        problem: 'Solve the equation x² − 5x + 6 = 0.',
        latex: 'x^2 - 5x + 6 = 0',
        steps: [
          'Find two numbers that multiply to +6 and add to −5: they are −2 and −3.',
          'Rewrite as (x − 2)(x − 3) = 0.',
          'Set each factor to zero: x − 2 = 0 or x − 3 = 0.',
        ],
        finalAnswer: 'x = 2 or x = 3',
      },
      {
        id: 'sl_q_ex2',
        title: 'Completing the Square (O/L Part II)',
        problem: 'Solve x² + 6x − 7 = 0 by completing the square.',
        latex: 'x^2 + 6x - 7 = 0',
        steps: [
          'Move the constant term: x² + 6x = 7.',
          'Add (6/2)² = 9 to both sides: x² + 6x + 9 = 16.',
          'Factor left side: (x + 3)² = 16.',
          'Take square roots: x + 3 = ±4 → x = −3 + 4 or x = −3 − 4.',
        ],
        finalAnswer: 'x = 1 or x = −7',
        isPro: true,
      },
    ],
  },
  {
    id: 'sl_ol_circles',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'local_sl',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'GCE O/L • Gr 11',
    title: 'Circle Theorems & Cyclic Quads',
    subtitle: 'Angles at the centre, same segment & cyclic quadrilaterals',
    estimatedMinutes: 10,
    isPro: false,
    summaryPoints: [
      'The angle subtended by an arc at the centre is twice the angle subtended at the circumference.',
      'Angles subtended by the same arc in the same segment are equal.',
      'Opposite angles of a cyclic quadrilateral are supplementary (sum to 180°).',
      'The angle in a semicircle is always a right angle (90°).',
    ],
    keyFormulas: [
      {
        label: 'Centre Angle Theorem',
        expression: '∠Centre = 2 × ∠Circumference',
        latex: '\\angle\\text{Centre} = 2 \\times \\angle\\text{Circumference}',
      },
      {
        label: 'Cyclic Quadrilateral',
        expression: '∠A + ∠C = 180°',
        latex: '\\angle A + \\angle C = 180^\\circ',
      },
      {
        label: 'Exterior Angle of Cyclic Quad',
        expression: 'Exterior ∠ = Interior Opposite ∠',
      },
    ],
    workedExamples: [
      {
        id: 'sl_c_ex1',
        title: 'Centre & Circumference Angle',
        problem:
          'Points A, B, and C lie on a circle with centre O. If ∠AOC = 116°, find ∠ABC on the major arc.',
        steps: [
          'Both ∠AOC and ∠ABC are subtended by the minor arc AC.',
          'Apply the theorem: ∠AOC = 2 × ∠ABC.',
          'Divide by 2: ∠ABC = 116° ÷ 2.',
        ],
        finalAnswer: '∠ABC = 58°',
      },
    ],
  },
  {
    id: 'sl_ol_trig',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'local_sl',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'GCE O/L • Gr 11',
    title: 'Trigonometry & Bearings',
    subtitle: 'Right-angled triangles, elevation & depression problems',
    estimatedMinutes: 7,
    isPro: false,
    summaryPoints: [
      'Always label Hypotenuse (H), Opposite (O), and Adjacent (A) relative to the reference angle θ.',
      'Angles of elevation and depression are always measured from a horizontal line.',
      'Three-figure bearings are measured clockwise from North (e.g., 045°, 210°).',
    ],
    keyFormulas: [
      {
        label: 'Sine Ratio',
        expression: 'sin θ = Opposite / Hypotenuse',
        latex: '\\sin \\theta = \\frac{\\text{Opposite}}{\\text{Hypotenuse}}',
      },
      {
        label: 'Cosine Ratio',
        expression: 'cos θ = Adjacent / Hypotenuse',
        latex: '\\cos \\theta = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}}',
      },
      {
        label: 'Tangent Ratio',
        expression: 'tan θ = Opposite / Adjacent',
        latex: '\\tan \\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}}',
      },
    ],
    workedExamples: [
      {
        id: 'sl_t_ex1',
        title: 'Angle of Elevation',
        problem:
          'A 10 m ladder leans against a vertical wall making an angle of 30° with the horizontal ground. Find the height reached on the wall.',
        steps: [
          'The height h is opposite to 30° and the ladder (10 m) is the hypotenuse.',
          'Use sin 30° = h / 10.',
          'Since sin 30° = 0.5, h = 10 × 0.5.',
        ],
        finalAnswer: 'Height = 5 m',
      },
    ],
  },
  {
    id: 'sl_al_calculus',
    subjectId: 'maths',
    levelId: 'local_al',
    syllabusId: 'local_sl',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'GCE A/L • Pure',
    title: 'Differentiation & Turning Points',
    subtitle: 'Combined Maths I: derivatives, tangents & max/min classification',
    estimatedMinutes: 14,
    isPro: true,
    summaryPoints: [
      'Stationary points occur where the first derivative dy/dx = 0.',
      'If d²y/dx² > 0 at a stationary point, it is a local minimum; if d²y/dx² < 0, it is a local maximum.',
      'Chain, product, and quotient rules handle composite and rational functions in A/L Part B questions.',
    ],
    keyFormulas: [
      {
        label: 'Power Rule',
        expression: 'd/dx (xⁿ) = n·xⁿ⁻¹',
        latex: '\\frac{d}{dx}(x^n) = n x^{n-1}',
      },
      {
        label: 'Product Rule',
        expression: 'd/dx (uv) = u(dv/dx) + v(du/dx)',
        latex: '\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}',
      },
      {
        label: 'Stationary Condition',
        expression: 'dy/dx = 0',
        latex: '\\frac{dy}{dx} = 0',
      },
    ],
    workedExamples: [
      {
        id: 'sl_al_c_ex1',
        title: 'Classifying Stationary Points (A/L Combined Pure)',
        problem: 'Find and classify the stationary points of y = x³ − 3x² − 9x + 5.',
        latex: 'y = x^3 - 3x^2 - 9x + 5',
        steps: [
          'Differentiate: dy/dx = 3x² − 6x − 9 = 3(x² − 2x − 3) = 3(x − 3)(x + 1).',
          'Set dy/dx = 0 to get x = 3 and x = −1.',
          'Second derivative: d²y/dx² = 6x − 6.',
          'At x = 3: d²y/dx² = 12 > 0 (Minimum), y = 27 − 27 − 27 + 5 = −22.',
          'At x = −1: d²y/dx² = −12 < 0 (Maximum), y = −1 − 3 + 9 + 5 = 10.',
        ],
        finalAnswer: 'Max at (−1, 10) and Min at (3, −22)',
      },
    ],
  },
  {
    id: 'sl_al_kinematics',
    subjectId: 'maths',
    levelId: 'local_al',
    syllabusId: 'local_sl',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'GCE A/L • Applied',
    title: 'Kinematics & Vertical Motion',
    subtitle: 'Combined Maths II: constant acceleration & projectile equations',
    estimatedMinutes: 12,
    isPro: true,
    summaryPoints: [
      'Choose a clear positive direction before assigning signs to displacement, velocity, and acceleration.',
      'At the highest point of vertical motion under gravity, instantaneous vertical velocity v = 0.',
      'For projectiles, horizontal velocity u cos α stays constant while vertical motion experiences −g.',
    ],
    keyFormulas: [
      { label: 'Velocity-Time', expression: 'v = u + at', latex: 'v = u + at' },
      {
        label: 'Displacement-Time',
        expression: 's = ut + ½at²',
        latex: 's = ut + \\frac{1}{2}at^2',
      },
      {
        label: 'Velocity-Displacement',
        expression: 'v² = u² + 2as',
        latex: 'v^2 = u^2 + 2as',
      },
    ],
    workedExamples: [
      {
        id: 'sl_al_k_ex1',
        title: 'Maximum Height Under Gravity',
        problem:
          'A particle is projected vertically upwards with speed 20 m/s. Taking g = 10 m/s², find the maximum height reached.',
        steps: [
          'Take upwards as positive: u = 20 m/s, a = −10 m/s², v = 0 at max height h.',
          'Use v² = u² + 2as: 0 = 20² + 2(−10)h.',
          'Solve: 20h = 400 → h = 20.',
        ],
        finalAnswer: 'Maximum height = 20 m',
      },
    ],
  },

  // ========================
  // CAMBRIDGE (CAIE)
  // ========================
  {
    id: 'caie_igcse_lines',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'cambridge',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'IGCSE 0580',
    title: 'Coordinate Geometry & Lines',
    subtitle: 'Gradients, midpoints, equation y = mx + c & perpendicular lines',
    estimatedMinutes: 8,
    isPro: false,
    summaryPoints: [
      'Gradient measures steepness: m = (y₂ − y₁) / (x₂ − x₁).',
      'Parallel lines share the exact same gradient (m₁ = m₂).',
      'Perpendicular lines have negative reciprocal gradients (m₁ × m₂ = −1).',
    ],
    keyFormulas: [
      {
        label: 'Gradient',
        expression: 'm = (y₂ − y₁) / (x₂ − x₁)',
        latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
      },
      {
        label: 'Midpoint',
        expression: 'M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )',
        latex: 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)',
      },
      {
        label: 'Distance',
        expression: 'd = √[ (x₂ − x₁)² + (y₂ − y₁)² ]',
        latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      },
    ],
    workedExamples: [
      {
        id: 'caie_l_ex1',
        title: 'Equation of a Straight Line',
        problem: 'Find the equation of the straight line passing through A(2, 5) and B(6, 13).',
        steps: [
          'Calculate gradient: m = (13 − 5) / (6 − 2) = 8 / 4 = 2.',
          'Substitute A(2, 5) into y = mx + c: 5 = 2(2) + c.',
          'Solve for y-intercept: c = 5 − 4 = 1.',
        ],
        finalAnswer: 'y = 2x + 1',
      },
    ],
  },
  {
    id: 'caie_igcse_mensuration',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'cambridge',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'IGCSE 0580',
    title: 'Arcs, Sectors & 3D Solids',
    subtitle: 'Exact π answers, sector areas & surface area of cones/cylinders',
    estimatedMinutes: 9,
    isPro: false,
    summaryPoints: [
      'A sector of angle θ° is simply the fraction θ/360 of the full circle.',
      'Always check if Cambridge asks for the answer in terms of π or rounded to 3 significant figures.',
      'Watch unit conversions: 1 m² = 10,000 cm² and 1 litre = 1,000 cm³.',
    ],
    keyFormulas: [
      {
        label: 'Arc Length',
        expression: 'L = (θ / 360) × 2πr',
        latex: 'L = \\frac{\\theta}{360^\\circ} \\times 2\\pi r',
      },
      {
        label: 'Sector Area',
        expression: 'A = (θ / 360) × πr²',
        latex: 'A = \\frac{\\theta}{360^\\circ} \\times \\pi r^2',
      },
      {
        label: 'Cone Volume',
        expression: 'V = ⅓πr²h',
        latex: 'V = \\frac{1}{3}\\pi r^2 h',
      },
    ],
    workedExamples: [
      {
        id: 'caie_m_ex1',
        title: 'Area of a Sector in Terms of π',
        problem: 'A sector has radius 6 cm and angle 60°. Find its exact area in terms of π.',
        steps: [
          'Use sector area formula: A = (θ / 360) × πr².',
          'Substitute r = 6 and θ = 60: A = (60 / 360) × π × 36.',
          'Simplify: (1/6) × 36π = 6π.',
        ],
        finalAnswer: '6π cm²',
      },
    ],
  },
  {
    id: 'caie_al_discriminant',
    subjectId: 'maths',
    levelId: 'ias_ial',
    syllabusId: 'cambridge',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'AS 9709 • P1',
    title: 'Discriminant & Functions',
    subtitle: 'Nature of roots, line-curve intersections & inverse functions',
    estimatedMinutes: 12,
    isPro: true,
    summaryPoints: [
      'The discriminant Δ = b² − 4ac determines the number of real roots of ax² + bx + c = 0.',
      'Δ > 0 gives two distinct real roots; Δ = 0 gives one repeated root (tangent); Δ < 0 gives no real roots.',
      'A function f(x) has an inverse f⁻¹(x) only if it is one-to-one on its given domain.',
    ],
    keyFormulas: [
      { label: 'Discriminant', expression: 'Δ = b² − 4ac', latex: '\\Delta = b^2 - 4ac' },
      {
        label: 'Tangent Condition',
        expression: 'b² − 4ac = 0',
        latex: 'b^2 - 4ac = 0',
      },
      {
        label: 'Composite Function',
        expression: 'fg(x) = f(g(x))',
        latex: 'fg(x) = f(g(x))',
      },
    ],
    workedExamples: [
      {
        id: 'caie_al_d_ex1',
        title: 'Equal Roots Parameter Question (9709 P1)',
        problem: 'Find the values of k for which 2x² + kx + 8 = 0 has two equal real roots.',
        latex: '2x^2 + kx + 8 = 0',
        steps: [
          'Identify coefficients: a = 2, b = k, c = 8.',
          'For equal roots, set discriminant b² − 4ac = 0.',
          'Substitute: k² − 4(2)(8) = 0 → k² − 64 = 0 → k² = 64.',
        ],
        finalAnswer: 'k = 8 or k = −8',
      },
    ],
  },
  {
    id: 'caie_al_integration',
    subjectId: 'maths',
    levelId: 'ias_ial',
    syllabusId: 'cambridge',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'AS 9709 • P1',
    title: 'Definite Integration & Areas',
    subtitle: 'Reverse power rule, bounded regions & volumes of revolution',
    estimatedMinutes: 13,
    isPro: true,
    summaryPoints: [
      'To integrate axⁿ (n ≠ −1), raise the power by 1 and divide by the new power.',
      'Definite integrals evaluate F(b) − F(a); the constant of integration C cancels out.',
      'For regions below the x-axis, the definite integral is negative—take the absolute value for geometric area.',
    ],
    keyFormulas: [
      {
        label: 'Power Integration',
        expression: '∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C',
        latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + C',
      },
      {
        label: 'Area Under Curve',
        expression: 'Area = ∫[a → b] y dx',
        latex: '\\text{Area} = \\int_a^b y\\,dx',
      },
      {
        label: 'Volume (x-axis)',
        expression: 'V = π ∫[a → b] y² dx',
        latex: 'V = \\pi \\int_a^b y^2\\,dx',
      },
    ],
    workedExamples: [
      {
        id: 'caie_al_i_ex1',
        title: 'Evaluating a Definite Integral',
        problem: 'Evaluate ∫[1 → 3] (3x² + 2) dx.',
        latex: '\\int_1^3 (3x^2 + 2)\\,dx',
        steps: [
          'Integrate term-by-term: [ x³ + 2x ] from x = 1 to x = 3.',
          'Evaluate upper limit (x = 3): 3³ + 2(3) = 27 + 6 = 33.',
          'Evaluate lower limit (x = 1): 1³ + 2(1) = 1 + 2 = 3.',
          'Subtract: 33 − 3 = 30.',
        ],
        finalAnswer: '30',
      },
    ],
  },

  // ========================
  // EDEXCEL (PEARSON)
  // ========================
  {
    id: 'edexcel_igcse_sequences',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'edexcel',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'IGCSE 4MA1',
    title: 'Arithmetic Series & Sequences',
    subtitle: 'nth term formulas, common difference & sum of n terms',
    estimatedMinutes: 8,
    isPro: false,
    summaryPoints: [
      'An arithmetic sequence increases or decreases by a constant common difference d.',
      'The nth term is uₙ = a + (n − 1)d where a is the first term.',
      'The sum of the first n terms is given on the Edexcel 4MA1 formula sheet: Sₙ = (n/2)[2a + (n − 1)d].',
    ],
    keyFormulas: [
      { label: 'nth Term', expression: 'uₙ = a + (n − 1)d', latex: 'u_n = a + (n - 1)d' },
      {
        label: 'Sum of n Terms',
        expression: 'Sₙ = (n / 2)[ 2a + (n − 1)d ]',
        latex: 'S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]',
      },
      {
        label: 'Sum with Last Term',
        expression: 'Sₙ = (n / 2)(a + l)',
        latex: 'S_n = \\frac{n}{2}(a + l)',
      },
    ],
    workedExamples: [
      {
        id: 'edx_s_ex1',
        title: 'Finding the 12th Term',
        problem: 'Find the 12th term of the arithmetic sequence 4, 9, 14, 19, …',
        steps: [
          'Identify first term a = 4 and common difference d = 9 − 4 = 5.',
          'Apply uₙ = a + (n − 1)d with n = 12.',
          'Compute: u₁₂ = 4 + (12 − 1)(5) = 4 + 55.',
        ],
        finalAnswer: 'u₁₂ = 59',
      },
    ],
  },
  {
    id: 'edexcel_igcse_trig_rules',
    subjectId: 'maths',
    levelId: 'ol_igcse',
    syllabusId: 'edexcel',
    medium: 'en',
    level: 'foundation',
    levelBadge: 'IGCSE 4MA1',
    title: 'Sine Rule, Cosine Rule & Area',
    subtitle: 'Solving non-right-angled triangles accurately in Paper 1H & 2H',
    estimatedMinutes: 9,
    isPro: false,
    summaryPoints: [
      'Use the Sine Rule when you know a side and its opposite angle pair.',
      'Use the Cosine Rule when you know all 3 sides (SSS) or two sides and the included angle (SAS).',
      'Triangle area ½ab sin C always requires the angle C squeezed directly between sides a and b.',
    ],
    keyFormulas: [
      {
        label: 'Sine Rule',
        expression: 'a / sin A = b / sin B = c / sin C',
        latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}',
      },
      {
        label: 'Cosine Rule',
        expression: 'a² = b² + c² − 2bc cos A',
        latex: 'a^2 = b^2 + c^2 - 2bc \\cos A',
      },
      {
        label: 'Triangle Area',
        expression: 'Area = ½ ab sin C',
        latex: '\\text{Area} = \\frac{1}{2} ab \\sin C',
      },
    ],
    workedExamples: [
      {
        id: 'edx_t_ex1',
        title: 'Area of a Non-Right Triangle',
        problem:
          'Triangle ABC has AB = 8 cm, AC = 10 cm, and ∠BAC = 30°. Calculate its area.',
        steps: [
          'The angle 30° is included between the two given sides 8 cm and 10 cm.',
          'Use Area = ½ ab sin C = ½ × 8 × 10 × sin 30°.',
          'Since sin 30° = 0.5, Area = 40 × 0.5.',
        ],
        finalAnswer: '20 cm²',
      },
    ],
  },
  {
    id: 'edexcel_ial_logs',
    subjectId: 'maths',
    levelId: 'ias_ial',
    syllabusId: 'edexcel',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'IAL • Pure P2',
    title: 'Logarithms & Exponential Laws',
    subtitle: 'Laws of logs, solving logarithmic equations & natural base e',
    estimatedMinutes: 12,
    isPro: true,
    summaryPoints: [
      'y = aˣ is equivalent to logₐ(y) = x (for a > 0, a ≠ 1, y > 0).',
      'Always reject negative or zero solutions that fall outside the domain of log(x).',
      'Combine logs into a single logarithm before converting to exponential form.',
    ],
    keyFormulas: [
      {
        label: 'Product Law',
        expression: 'logₐ(xy) = logₐ x + logₐ y',
        latex: '\\log_a(xy) = \\log_a x + \\log_a y',
      },
      {
        label: 'Quotient Law',
        expression: 'logₐ(x/y) = logₐ x − logₐ y',
        latex: '\\log_a\\!\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y',
      },
      {
        label: 'Power Law',
        expression: 'logₐ(xⁿ) = n · logₐ x',
        latex: '\\log_a(x^n) = n \\log_a x',
      },
    ],
    workedExamples: [
      {
        id: 'edx_l_ex1',
        title: 'Solving a Log Equation (Edexcel IAL P2)',
        problem: 'Solve log₂(x) + log₂(x − 2) = 3.',
        latex: '\\log_2(x) + \\log_2(x - 2) = 3',
        steps: [
          'Apply the product law: log₂[ x(x − 2) ] = 3.',
          'Convert to index form: x(x − 2) = 2³ = 8.',
          'Rearrange: x² − 2x − 8 = 0 → (x − 4)(x + 2) = 0.',
          'Check domain (x > 2): x = −2 is invalid, so keep x = 4.',
        ],
        finalAnswer: 'x = 4',
      },
    ],
  },
  {
    id: 'edexcel_ial_m1',
    subjectId: 'maths',
    levelId: 'ias_ial',
    syllabusId: 'edexcel',
    medium: 'en',
    level: 'advanced',
    levelBadge: 'IAL • Mechanics M1',
    title: "Newton's Laws & Connected Pulleys",
    subtitle: 'F = ma, tension in strings & smooth pulley acceleration',
    estimatedMinutes: 13,
    isPro: true,
    summaryPoints: [
      'Draw a separate clear force diagram for each particle before writing F = ma.',
      'For a light inextensible string over a smooth pulley, tension T and acceleration magnitude a are equal on both sides.',
      'Use g = 9.8 m/s² for Edexcel Mechanics M1 unless told otherwise.',
    ],
    keyFormulas: [
      { label: "Newton's 2nd Law", expression: 'F_net = m · a', latex: 'F_{\\text{net}} = ma' },
      {
        label: 'Weight',
        expression: 'W = m · g (g = 9.8 m/s²)',
        latex: 'W = mg \\quad (g = 9.8\\text{ m s}^{-2})',
      },
      {
        label: 'Pulley Acceleration',
        expression: 'a = [ (m₂ − m₁) / (m₂ + m₁) ] · g',
        latex: 'a = \\frac{m_2 - m_1}{m_2 + m_1}\\,g',
      },
    ],
    workedExamples: [
      {
        id: 'edx_m1_ex1',
        title: 'Two Masses Over a Smooth Pulley',
        problem:
          'Particles of mass 3 kg and 5 kg are connected by a light inextensible string over a smooth pulley. Find their acceleration (g = 9.8 m/s²).',
        steps: [
          'For the 5 kg mass moving down: 5g − T = 5a.',
          'For the 3 kg mass moving up: T − 3g = 3a.',
          'Add both equations to eliminate T: 2g = 8a → a = (2/8)g = 0.25 × 9.8.',
        ],
        finalAnswer: 'a = 2.45 m/s²',
      },
    ],
  },
];
