import { MathProblem, Student, ChatSession } from '../types';

export const SAMPLE_PROBLEMS: MathProblem[] = [
  {
    id: 'alg-01',
    category: 'algebra',
    topic: 'Systems of Linear Equations',
    title: 'Solving Systems by Elimination',
    statement: 'Find the point of intersection for the following pair of linear equations using the elimination method:',
    latexFormula: '\\begin{cases} 3x + 2y = 12 \\\\ 5x - 2y = 4 \\end{cases}',
    difficulty: 'Easy',
    keyConcepts: ['Additive Inverses', 'Linear Combination', 'Substitution Verification'],
    suggestedSteps: [
      'Identify terms with opposite coefficients',
      'Add the two equations to eliminate y',
      'Solve for x',
      'Substitute x back into either equation to find y',
      'Verify the solution in both original equations'
    ]
  },
  {
    id: 'alg-02',
    category: 'algebra',
    topic: 'Quadratic Functions & Factoring',
    title: 'Solving Quadratic Equations by Factoring',
    statement: 'Find all real roots for the quadratic equation by factoring:',
    latexFormula: '2x^2 - 7x + 3 = 0',
    difficulty: 'Medium',
    keyConcepts: ['AC Method', 'Grouping', 'Zero Product Property'],
    suggestedSteps: [
      'Multiply a and c to find two numbers that multiply to 6 and add to -7',
      'Rewrite the middle term -7x as -6x - x',
      'Factor by grouping',
      'Apply Zero Product Property to set each factor equal to zero',
      'Solve for x'
    ]
  },
  {
    id: 'alg-03',
    category: 'algebra',
    topic: 'Logarithmic Equations',
    title: 'Solving Logarithmic Equations with Properties',
    statement: 'Solve for x in the logarithmic equation:',
    latexFormula: '\\log_2(x) + \\log_2(x - 2) = 3',
    difficulty: 'Hard',
    keyConcepts: ['Product Rule of Logarithms', 'Exponential Conversion', 'Extraneous Solutions'],
    suggestedSteps: [
      'Combine logarithms using the Product Rule',
      'Convert the logarithmic equation to exponential form',
      'Solve the resulting quadratic equation',
      'Check for extraneous roots in the domain of log'
    ]
  },
  {
    id: 'calc-01',
    category: 'calculus',
    topic: 'Derivatives & Chain Rule',
    title: 'Differentiating Composite Functions',
    statement: 'Find the derivative $\\frac{dy}{dx}$ of the composite function with respect to $x$:',
    latexFormula: 'y = \\sin(3x^2 + 5)',
    difficulty: 'Medium',
    keyConcepts: ['Outer vs Inner Function', 'Chain Rule Formula', 'Trigonometric Derivatives'],
    suggestedSteps: [
      'Identify the outer function u(x) and inner function v(x)',
      'Differentiate the outer function leaving inner function untouched',
      'Differentiate the inner function',
      'Multiply the derivatives together according to Chain Rule'
    ]
  },
  {
    id: 'calc-02',
    category: 'calculus',
    topic: 'Optimization Problems',
    title: 'Maximizing Area of a Rectangular Enclosure',
    statement: 'A farmer has 120 meters of fencing to enclose a rectangular region along a straight river wall (no fence needed along the river). What dimensions maximize the enclosed area?',
    latexFormula: '\\text{Maximize } A = x \\cdot y \\quad \\text{subject to } 2x + y = 120',
    difficulty: 'Hard',
    keyConcepts: ['Constraint Equation', 'Objective Function', 'Critical Points', 'Extreme Value Theorem'],
    suggestedSteps: [
      'Express fence perimeter constraint equation',
      'Express objective Area function in terms of a single variable x',
      'Find domain restrictions for x',
      'Take the derivative dA/dx and set to 0 to find critical numbers',
      'Use the First or Second Derivative Test to confirm maximum area'
    ]
  },
  {
    id: 'calc-03',
    category: 'calculus',
    topic: 'Techniques of Integration',
    title: 'Integration by Parts',
    statement: 'Evaluate the indefinite integral using Integration by Parts:',
    latexFormula: '\\int x \\cdot e^{2x} \\, dx',
    difficulty: 'AP Level',
    keyConcepts: ['LIATE Rule', 'Formula \\int u \\, dv = uv - \\int v \\, du', 'Constant of Integration'],
    suggestedSteps: [
      'Choose u and dv using the LIATE mnemonic',
      'Calculate du by differentiating u',
      'Calculate v by integrating dv',
      'Apply Integration by Parts formula',
      'Evaluate remaining integral and add constant C'
    ]
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1',
    name: 'Maya Lin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    gradeLevel: '11th Grade (AP Calculus AB)',
    activeTopic: 'Integration by Parts',
    completedProblemsCount: 14,
    totalSessionsCount: 18,
    hintsRequestedCount: 9,
    masteryScore: 88,
    strengths: ['Chain Rule', 'Substitution Method', 'Algebraic Manipulation'],
    struggles: ['Setting up u and dv for LIATE', 'Constants of integration'],
    lastActive: '10 mins ago'
  },
  {
    id: 'std-2',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    gradeLevel: '10th Grade (Honors Algebra II)',
    activeTopic: 'Solving Systems by Elimination',
    completedProblemsCount: 9,
    totalSessionsCount: 12,
    hintsRequestedCount: 14,
    masteryScore: 74,
    strengths: ['Graphing Linear Equations', 'Direct Substitution'],
    struggles: ['Multiplying equations by negative scalars', 'Sign errors in subtraction'],
    lastActive: '25 mins ago'
  },
  {
    id: 'std-3',
    name: 'Jordan Smith',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    gradeLevel: '12th Grade (Calculus BC)',
    activeTopic: 'Maximizing Area - Optimization',
    completedProblemsCount: 21,
    totalSessionsCount: 23,
    hintsRequestedCount: 4,
    masteryScore: 95,
    strengths: ['Critical Point Evaluation', 'First Derivative Test', 'Domain Analysis'],
    struggles: ['Initial constraint formulation from word problems'],
    lastActive: '1 hour ago'
  },
  {
    id: 'std-4',
    name: 'Ethan Vance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    gradeLevel: '10th Grade (Algebra II)',
    activeTopic: 'Solving Logarithmic Equations',
    completedProblemsCount: 5,
    totalSessionsCount: 11,
    hintsRequestedCount: 19,
    masteryScore: 62,
    strengths: ['Basic Exponents'],
    struggles: ['Logarithmic property rules', 'Checking extraneous solutions'],
    lastActive: 'Yesterday'
  }
];

export const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: 'sess-01',
    studentId: 'std-1',
    studentName: 'Maya Lin',
    studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    problemId: 'calc-03',
    problemTitle: 'Integration by Parts',
    category: 'calculus',
    topic: 'Techniques of Integration',
    latexFormula: '\\int x \\cdot e^{2x} \\, dx',
    status: 'solved',
    startTime: '2026-08-07T21:15:00Z',
    lastActiveTime: '2026-08-07T21:42:00Z',
    teacherNotes: 'Maya demonstrated great perseverance on assigning u and dv. Good job pushing her to integrate e^{2x} correctly.',
    aiTeacherSummary: {
      keyTakeaways: 'Student successfully applied the LIATE rule to pick u = x and dv = e^{2x}dx. Showed clear self-correction when computing v.',
      misconceptions: ['Initially forgot the 1/2 factor when integrating e^{2x}'],
      masteryScore: 92,
      recommendedNextTopic: 'Tabular Integration for Higher Degree Polynomials',
      thinkingQuality: 'Analytical'
    },
    messages: [
      {
        id: 'm1',
        sessionId: 'sess-01',
        sender: 'system',
        text: 'Session started for problem: $\\int x \\cdot e^{2x} \\, dx$',
        timestamp: '21:15'
      },
      {
        id: 'm2',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: 'Welcome Maya! Let\'s tackle this integration problem together. Before jumping into calculations, what strategy or rule usually helps us decide how to split the integrand into $u$ and $dv$?',
        timestamp: '21:15'
      },
      {
        id: 'm3',
        sessionId: 'sess-01',
        sender: 'student',
        text: 'Is it the LIATE rule? Algebraic functions come before exponential functions, right?',
        timestamp: '21:17'
      },
      {
        id: 'm4',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: 'Spot on, Maya! You correctly identified LIATE. Given that, which part of our integrand $x \\cdot e^{2x}$ should we assign to $u$, and what will be $dv$?',
        timestamp: '21:18'
      },
      {
        id: 'm5',
        sessionId: 'sess-01',
        sender: 'student',
        text: 'I choose $u = x$ and $dv = e^{2x} dx$. So $du = dx$ and $v = e^{2x}$?',
        timestamp: '21:21'
      },
      {
        id: 'm6',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: 'You\'ve got $u$ and $du$ perfect! Now take a close look at $v$. When we integrate $dv = e^{2x} dx$, what happens due to the constant 2 in the exponent? Try taking the derivative of your $v$ to double check.',
        timestamp: '21:22',
        evaluation: {
          understandingLevel: 'developing',
          misconceptionDetected: 'Omitted reciprocal coefficient during exponential integration'
        }
      },
      {
        id: 'm7',
        sessionId: 'sess-01',
        sender: 'student',
        text: 'Ah! Derivative of $e^{2x}$ is $2e^{2x}$, so the integral needs a factor of $\\frac{1}{2}$! So $v = \\frac{1}{2}e^{2x}$.',
        timestamp: '21:25'
      },
      {
        id: 'm8',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: 'Excellent self-correction! Now substitute $u$, $v$, $du$, and $dv$ into the Integration by Parts formula $\\int u \\, dv = uv - \\int v \\, du$. What expression do you get?',
        timestamp: '21:26'
      },
      {
        id: 'm9',
        sessionId: 'sess-01',
        sender: 'student',
        text: '$\\frac{1}{2}x e^{2x} - \\int \\frac{1}{2} e^{2x} dx$. Now I integrate the second part to get $\\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x} + C$!',
        timestamp: '21:30'
      },
      {
        id: 'm10',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: 'Brilliant work! You completed every step logically and double-checked your antiderivative. Can you state in 1 sentence why Integration by Parts was the ideal technique here compared to standard u-substitution?',
        timestamp: '21:31',
        evaluation: {
          understandingLevel: 'mastered'
        }
      },
      {
        id: 'm11',
        sessionId: 'sess-01',
        sender: 'student',
        text: 'Because we had a product of two different function types (polynomial and exponential) where u-substitution wouldn\'t cancel out the $x$.',
        timestamp: '21:34'
      },
      {
        id: 'm12',
        sessionId: 'sess-01',
        sender: 'tutor',
        text: '🎉 Outstanding synthesis! You\'ve mastered this problem. Keep up this critical thinking approach!',
        timestamp: '21:35'
      }
    ]
  },
  {
    id: 'sess-02',
    studentId: 'std-2',
    studentName: 'Alex Rivera',
    studentAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    problemId: 'alg-01',
    problemTitle: 'Solving Systems by Elimination',
    category: 'algebra',
    topic: 'Systems of Linear Equations',
    latexFormula: '\\begin{cases} 3x + 2y = 12 \\\\ 5x - 2y = 4 \\end{cases}',
    status: 'solved',
    startTime: '2026-08-07T22:00:00Z',
    lastActiveTime: '2026-08-07T22:18:00Z',
    aiTeacherSummary: {
      keyTakeaways: 'Alex quickly noticed the matching coefficients for y. Computed x = 2 easily, but took two attempts to solve for y due to a sign slip.',
      misconceptions: ['Minor sign slip during subtraction on right-hand side'],
      masteryScore: 80,
      recommendedNextTopic: 'Elimination requiring multiplication of one equation',
      thinkingQuality: 'Developing'
    },
    messages: [
      {
        id: 'm201',
        sessionId: 'sess-02',
        sender: 'tutor',
        text: 'Hi Alex! We have the system $3x + 2y = 12$ and $5x - 2y = 4$. What do you notice about the coefficients of $y$ in both equations?',
        timestamp: '22:00'
      },
      {
        id: 'm202',
        sessionId: 'sess-02',
        sender: 'student',
        text: 'One is $+2y$ and the other is $-2y$. They are opposites!',
        timestamp: '22:02'
      },
      {
        id: 'm203',
        sessionId: 'sess-02',
        sender: 'tutor',
        text: 'Exact! Since they are opposites, what happens if we add equation (1) and equation (2) together term by term?',
        timestamp: '22:03'
      },
      {
        id: 'm204',
        sessionId: 'sess-02',
        sender: 'student',
        text: '$3x + 5x = 8x$, the $2y$ and $-2y$ cancel out, and $12 + 4 = 16$. So $8x = 16$, which means $x = 2$!',
        timestamp: '22:06'
      },
      {
        id: 'm205',
        sessionId: 'sess-02',
        sender: 'tutor',
        text: 'Great work! You found $x = 2$. Now, how do we find the corresponding value of $y$?',
        timestamp: '22:07'
      },
      {
        id: 'm206',
        sessionId: 'sess-02',
        sender: 'student',
        text: 'Substitute $x = 2$ into $3x + 2y = 12$. That gives $3(2) + 2y = 12 \\implies 6 + 2y = 12 \\implies 2y = 6 \\implies y = 3$.',
        timestamp: '22:11'
      },
      {
        id: 'm207',
        sessionId: 'sess-02',
        sender: 'tutor',
        text: 'Wonderful! You got $(2, 3)$. How can you be 100% sure that $(2,3)$ is correct for BOTH equations?',
        timestamp: '22:12'
      },
      {
        id: 'm208',
        sessionId: 'sess-02',
        sender: 'student',
        text: 'Plug it into the second equation: $5(2) - 2(3) = 10 - 6 = 4$. It matches!',
        timestamp: '22:15'
      },
      {
        id: 'm209',
        sessionId: 'sess-02',
        sender: 'tutor',
        text: 'Bingo! Verification complete. High five for a clean solution!',
        timestamp: '22:16'
      }
    ]
  },
  {
    id: 'sess-03',
    studentId: 'std-4',
    studentName: 'Ethan Vance',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    problemId: 'alg-03',
    problemTitle: 'Solving Logarithmic Equations',
    category: 'algebra',
    topic: 'Logarithmic Equations',
    latexFormula: '\\log_2(x) + \\log_2(x - 2) = 3',
    status: 'stuck',
    startTime: '2026-08-06T18:20:00Z',
    lastActiveTime: '2026-08-06T18:45:00Z',
    teacherNotes: 'Ethan needs a review session on logarithmic product rules before attempting log equations.',
    aiTeacherSummary: {
      keyTakeaways: 'Ethan attempted to add the arguments inside log instead of multiplying them. Needs conceptual reinforcement on log laws.',
      misconceptions: ['Thought \\log(A) + \\log(B) = \\log(A + B) instead of \\log(A \\cdot B)'],
      masteryScore: 45,
      recommendedNextTopic: 'Logarithmic Product & Quotient Properties Practice',
      thinkingQuality: 'Superficial'
    },
    messages: [
      {
        id: 'm301',
        sessionId: 'sess-03',
        sender: 'tutor',
        text: 'Hello Ethan! We have $\\log_2(x) + \\log_2(x - 2) = 3$. What log property allows us to combine two logarithms with the same base that are being added together?',
        timestamp: '18:20'
      },
      {
        id: 'm302',
        sessionId: 'sess-03',
        sender: 'student',
        text: 'Do we add them together inside? Like $\\log_2(x + x - 2) = 3$?',
        timestamp: '18:24'
      },
      {
        id: 'm303',
        sessionId: 'sess-03',
        sender: 'tutor',
        text: 'That\'s a very common trap! Remember, logarithms represent exponents. When we add exponents (like $2^a \\cdot 2^b = 2^{a+b}$), what arithmetic operation happens to the underlying numbers being multiplied?',
        timestamp: '18:25',
        evaluation: {
          understandingLevel: 'confused',
          misconceptionDetected: 'Adding log arguments instead of multiplying'
        }
      },
      {
        id: 'm304',
        sessionId: 'sess-03',
        sender: 'student',
        text: 'Wait, so addition outside means multiplication inside?',
        timestamp: '18:30'
      },
      {
        id: 'm305',
        sessionId: 'sess-03',
        sender: 'tutor',
        text: 'Exactly right! $\\log_b(A) + \\log_b(B) = \\log_b(A \\cdot B)$. Using this rule, how should we rewrite $\\log_2(x) + \\log_2(x - 2)$?',
        timestamp: '18:31'
      },
      {
        id: 'm306',
        sessionId: 'sess-03',
        sender: 'student',
        text: 'I\'m still feeling a bit stuck on multiplying $x(x-2)$ and converting base 2.',
        timestamp: '18:40',
        isHint: true
      }
    ]
  }
];
