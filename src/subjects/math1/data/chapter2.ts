import {ChapterData} from '../types/textbook';

export const CHAPTER_2: ChapterData = {
  id: 2,
  number: 2,
  title: 'Antiderivatives and its Applications',
  hours: 11,
  summary:
    'Review of definite & indefinite integrals, differentiation under the integral sign (Leibnitz rule), improper integrals (Type I & II), Beta and Gamma functions, Cartesian area/arc length/volume/surface of revolution, and centroid & moment of inertia.',
  syllabusSubtopics: [
    {code: '2.1', title: 'Review of definite and indefinite integrals'},
    {code: '2.2', title: 'Differentiation under integral sign'},
    {code: '2.3', title: 'Improper integrals'},
    {code: '2.4', title: 'Application of Beta and Gamma functions'},
    {code: '2.5', title: 'Area, arc length, volume and surface of revolution in plane for Cartesian curves'},
    {code: '2.6', title: 'Centroid and moment of inertia under area of curve'},
  ],
  topics: [
    {
      id: 'ch2-definite-integrals-review',
      syllabusCode: '2.1',
      title: 'Review of Definite & Indefinite Integrals (Key Properties)',
      basicConcept: [
        'Integration is the reverse of differentiation (antiderivative) and geometrically measures the net signed area under a curve $y = f(x)$ between $x = a$ and $x = b$.',
        'In IOE exams, you rarely solve Q6 by brute-force antiderivatives alone. Instead, 90% of IOE definite integrals collapse in seconds when you use symmetry properties—especially King\'s Property: $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$.',
        'Whenever you see $\\pi$, $a$, or $1$ as the upper limit and a stubborn $x$ multiplying a trig function (like $\\frac{x\\tan x}{\\sec x + \\cos x}$), King\'s property eliminates that $x$ cleanly!',
      ],
      formulas: [
        {
          id: 'ch2-f1-kings',
          chapterId: 2,
          topicId: 'ch2-definite-integrals-review',
          name: "King's Property of Definite Integrals",
          latex: "\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx \\qquad \\text{and} \\qquad \\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx",
          symbolMeanings: [
            '$a, b$: Constant integration limits',
            '$f(a - x)$: Replace every $x$ in the integrand with $(a - x)$',
          ],
          usedFor: 'Eliminating a standalone $x$ factor or combining symmetric denominators like $\\sqrt{x} + \\sqrt{a-x}$.',
          whenToApply: 'When adding $I + I$ (original + reflected) simplifies the integrand to a constant or removes $x$.',
          howToIdentify: 'Look for $\\int_0^\\pi x\\,g(\\sin x, \\cos x)\\,dx$ or $\\int_0^a \\frac{h(x)}{h(x)+h(a-x)}dx$.',
          miniExample: '$I = \\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x}+\\sqrt{a-x}}dx \\implies 2I = \\int_0^a 1\\,dx = a \\implies I = \\frac{a}{2}$.',
        },
        {
          id: 'ch2-f2-even-odd',
          chapterId: 2,
          topicId: 'ch2-definite-integrals-review',
          name: 'Symmetric Interval Properties',
          latex:
            "\\int_{-a}^a f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx, & f(-x)=f(x)\\text{ (even)} \\\\ 0, & f(-x)=-f(x)\\text{ (odd)} \\end{cases}",
          symbolMeanings: [
            '$f(-x) = f(x)$: Graph is symmetric about the y-axis',
            '$f(-x) = -f(x)$: Areas on left and right cancel identically',
          ],
          usedFor: 'Instant evaluation of integrals from $-a$ to $a$.',
          whenToApply: 'Whenever the lower and upper limits are opposites ($-a$ and $+a$).',
          howToIdentify: 'Limits like $[-\\pi/2, \\pi/2]$ or $[-1, 1]$ with powers of $\\sin x, x, \\cos x$.',
          miniExample: '$\\int_{-1}^1 x^3\\cos^2 x\\,dx = 0$ immediately because $x^3\\cos^2 x$ is odd.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Evaluate $I = \\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a - x}}\\,dx$.',
        whatIsAsked: 'Find the definite integral without finding an antiderivative.',
        conceptIdentified: "King's property of definite integrals.",
        formulaSelected: "$\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$",
        whyFormulaFits: 'Replacing $x$ with $a - x$ keeps the exact same denominator $\\sqrt{a-x} + \\sqrt{x}$.',
        givenData: ['$I = \\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a - x}}\\,dx$'],
        requiredResult: 'Value of $I$.',
        steps: [
          {
            title: "Apply King's Property",
            math: "$$I = \\int_0^a \\frac{\\sqrt{a - x}}{\\sqrt{a - x} + \\sqrt{x}}\\,dx$$",
            explanation: 'Replace every $x$ with $(a - x)$. Note $\\sqrt{a-(a-x)} = \\sqrt{x}$.',
          },
          {
            title: 'Add the Original and Transformed Integrals',
            math: "$$2I = \\int_0^a \\frac{\\sqrt{x} + \\sqrt{a-x}}{\\sqrt{x} + \\sqrt{a-x}}\\,dx = \\int_0^a 1\\,dx = a$$",
            explanation: 'Since the denominators are identical, numerators add up to equal the denominator.',
          },
          {
            title: 'Divide by 2',
            math: "$$I = \\frac{a}{2}$$",
            explanation: 'Never forget to divide $2I$ by $2$ at the end!',
          },
        ],
        finalAnswer: '$\\frac{a}{2}$',
        examShortcut: 'Verified IOE SH 401 — 2080 Bhadra / 2071 Shawan! Every $\\int_0^a \\frac{g(x)}{g(x)+g(a-x)}dx$ equals $\\frac{a}{2}$.',
      },
      ioeExample: {
        originalQuestion: 'Evaluate $I = \\int_0^{\\pi} \\frac{x\\tan x}{\\sec x + \\cos x}\\,dx$.',
        whatIsAsked: 'Evaluate the definite integral from $0$ to $\\pi$.',
        conceptIdentified: "King's property + trigonometric substitution.",
        formulaSelected: "$\\int_0^\\pi f(x)\\,dx = \\int_0^\\pi f(\\pi - x)\\,dx$",
        whyFormulaFits: 'Notice $\\tan(\\pi - x) = -\\tan x$, $\\sec(\\pi-x) = -\\sec x$, $\\cos(\\pi-x) = -\\cos x$, so $\\frac{\\tan x}{\\sec x + \\cos x}$ stays unchanged!',
        givenData: ['$I = \\int_0^\\pi \\frac{x\\tan x}{\\sec x + \\cos x}\\,dx$'],
        requiredResult: 'Exact value of $I$.',
        steps: [
          {
            title: "Apply King's Property ($x \\to \\pi - x$)",
            math:
              "$$I = \\int_0^\\pi \\frac{(\\pi - x)\\tan(\\pi - x)}{\\sec(\\pi - x) + \\cos(\\pi - x)}\\,dx = \\int_0^\\pi \\frac{(\\pi - x)(-\\tan x)}{-\\sec x - \\cos x}\\,dx = \\int_0^\\pi \\frac{(\\pi - x)\\tan x}{\\sec x + \\cos x}\\,dx$$",
            explanation: 'All negative signs from top and bottom cancel out!',
          },
          {
            title: 'Add Original $I$ and Transformed $I$',
            math: "$$2I = \\pi \\int_0^\\pi \\frac{\\tan x}{\\sec x + \\cos x}\\,dx \\implies I = \\frac{\\pi}{2} \\int_0^\\pi \\frac{\\sin x / \\cos x}{1/\\cos x + \\cos x}\\,dx$$",
            explanation: 'The stubborn $x$ in the numerator is gone! Now convert $\\tan, \\sec$ to $\\sin, \\cos$.',
          },
          {
            title: 'Simplify and Substitute $t = \\cos x$',
            math:
              "$$I = \\frac{\\pi}{2} \\int_0^\\pi \\frac{\\sin x}{1 + \\cos^2 x}\\,dx$$",
            explanation: 'Let $t = \\cos x \\implies dt = -\\sin x\\,dx$. When $x = 0, t = 1$; when $x = \\pi, t = -1$.',
          },
          {
            title: 'Integrate in $t$',
            math:
              "$$I = \\frac{\\pi}{2} \\int_1^{-1} \\frac{-dt}{1 + t^2} = \\frac{\\pi}{2} \\int_{-1}^1 \\frac{dt}{1 + t^2} = \\frac{\\pi}{2}\\big[\\tan^{-1} t\\big]_{-1}^1 = \\frac{\\pi}{2}\\left(\\frac{\\pi}{4} - \\left(-\\frac{\\pi}{4}\\right)\\right) = \\frac{\\pi^2}{4}$$",
            explanation: 'Flipping limits removes the minus sign; $\\tan^{-1}(1) = \\pi/4$.',
          },
        ],
        finalAnswer: '$\\frac{\\pi^2}{4}$',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh (Back)! After removing $x$, turning everything into $\\sin x, \\cos x$ immediately exposes $t = \\cos x$.',
      },
      examQuestions: [
        {
          id: 'ch2-t1-q1',
          sourceLabel: 'IOE SH 401 — 2078 Bhadra / 2070 Ashad',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $I = \\int_0^1 \\frac{\\ln(1 + x)}{1 + x^2}\\,dx$.',
            whatIsAsked: 'Compute the exact value of this classic log-rational integral.',
            conceptIdentified: "Substitution $x = \\tan\\theta$ followed by King's Property.",
            formulaSelected: '$x = \\tan\\theta$, then $\\int_0^{\\pi/4} f(\\theta)\\,d\\theta = \\int_0^{\\pi/4} f(\\pi/4 - \\theta)\\,d\\theta$',
            whyFormulaFits: '$1 + x^2$ cancels $dx = \\sec^2\\theta\\,d\\theta$ cleanly.',
            givenData: ['$I = \\int_0^1 \\frac{\\ln(1+x)}{1+x^2}\\,dx$'],
            requiredResult: 'Show $I = \\frac{\\pi}{8}\\ln 2$.',
            steps: [
              {
                title: 'Substitute $x = \\tan\\theta$',
                math: "$$dx = \\sec^2\\theta\\,d\\theta; \\quad x:0\\to 1 \\implies \\theta: 0\\to\\frac{\\pi}{4} \\implies I = \\int_0^{\\pi/4} \\ln(1 + \\tan\\theta)\\,d\\theta$$",
                explanation: 'Notice $1 + \\tan^2\\theta = \\sec^2\\theta$ cancels completely.',
              },
              {
                title: "Apply King's Property ($\\theta \\to \\frac{\\pi}{4} - \\theta$)",
                math:
                  "$$I = \\int_0^{\\pi/4} \\ln\\left(1 + \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)\\right)d\\theta = \\int_0^{\\pi/4} \\ln\\left(1 + \\frac{1 - \\tan\\theta}{1 + \\tan\\theta}\\right)d\\theta$$",
                explanation: 'Use $\\tan(\\pi/4 - \\theta) = \\frac{1-\\tan\\theta}{1+\\tan\\theta}$.',
              },
              {
                title: 'Simplify Inside Logarithm & Add to Original $I$',
                math:
                  "$$I = \\int_0^{\\pi/4} \\ln\\left(\\frac{2}{1 + \\tan\\theta}\\right)d\\theta = \\int_0^{\\pi/4} [\\ln 2 - \\ln(1 + \\tan\\theta)]\\,d\\theta = \\frac{\\pi}{4}\\ln 2 - I$$",
                explanation: 'The second term is literally $I$ again!',
              },
              {
                title: 'Solve for $I$',
                math: "$$2I = \\frac{\\pi}{4}\\ln 2 \\implies I = \\frac{\\pi}{8}\\ln 2$$",
                explanation: 'Divide both sides by 2.',
              },
            ],
            finalAnswer: '$\\frac{\\pi}{8}\\ln 2$',
          },
        },
        {
          id: 'ch2-t1-q2',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan (Batch Out) / 2075 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $\\int_0^1 \\cot^{-1}(1 - x + x^2)\\,dx$.',
            whatIsAsked: 'Evaluate the inverse-cotangent definite integral.',
            conceptIdentified: 'Converting $\\cot^{-1}$ to $\\tan^{-1}(A - B)$ telescoping difference.',
            formulaSelected: '$\\tan^{-1} x - \\tan^{-1}(x - 1) = \\tan^{-1}\\left(\\frac{1}{1 + x(x-1)}\\right)$',
            whyFormulaFits: '$\\cot^{-1}(1 - x + x^2) = \\tan^{-1}\\frac{1}{1 + x(x-1)}$ on $[0, 1]$.',
            givenData: ['$I = \\int_0^1 \\cot^{-1}(1 - x + x^2)\\,dx$'],
            requiredResult: 'Exact value.',
            steps: [
              {
                title: 'Rewrite Using $\\tan^{-1}$ Subtraction Identity',
                math:
                  "$$\\cot^{-1}(1 - x + x^2) = \\tan^{-1}\\left(\\frac{x - (x-1)}{1 + x(x-1)}\\right) = \\tan^{-1} x - \\tan^{-1}(x - 1)$$",
                explanation: 'Wait: verify $x - (x-1) = 1$ and $1 + x^2 - x = 1 - x + x^2 > 0$ on $[0, 1]$!',
              },
              {
                title: 'Split Integral and Use Substitution $u = 1 - x$ on Second Part',
                math:
                  "$$I = \\int_0^1 \\tan^{-1}x\\,dx + \\int_0^1 \\tan^{-1}(1-x)\\,dx = 2\\int_0^1 \\tan^{-1}x\\,dx$$",
                explanation: 'Note $-\\tan^{-1}(x-1) = +\\tan^{-1}(1-x)$, and by King\'s property $\\int_0^1 \\tan^{-1}(1-x)dx = \\int_0^1 \\tan^{-1}x\\,dx$.',
              },
              {
                title: 'Integrate $\\tan^{-1}x$ by Parts ($u = \\tan^{-1}x, dv = dx$)',
                math:
                  "$$I = 2\\left[ x\\tan^{-1}x - \\int \\frac{x}{1+x^2}dx \\right]_0^1 = 2\\left[x\\tan^{-1}x - \\frac{1}{2}\\ln(1+x^2)\\right]_0^1 = 2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\ln 2\\right)$$",
                explanation: 'Evaluate carefully at $x=1$ and $x=0$.',
              },
            ],
            finalAnswer: '$\\frac{\\pi}{2} - \\ln 2$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to change the limits of integration when substituting $t = g(x)$.',
          correction: 'Immediately compute the new lower and upper limits on the same line you write $dt = g\'(x)dx$.',
        },
        {
          mistake: 'Adding $I + I = 2I$ and forgetting to divide by $2$ in the final answer.',
          correction: 'Always label your integral $I = \\dots$ and explicitly write $2I = \\dots \\implies I = \\dots$.',
        },
      ],
    },
    {
      id: 'ch2-leibnitz-integral',
      syllabusCode: '2.2',
      title: 'Differentiation Under the Integral Sign (DUIS)',
      basicConcept: [
        'Suppose an integral contains an extra parameter $\\alpha$ (or $a$) inside it, like $I(\\alpha) = \\int_0^\\infty \\frac{e^{-\\alpha x}\\sin x}{x}\\,dx$. Sometimes you cannot integrate it directly as written!',
        'Feynman\'s famous trick (Leibnitz\'s rule for integrals) lets you differentiate $I(\\alpha)$ with respect to $\\alpha$ INSIDE the integral sign (treating $x$ as constant!). That differentiation often kills the troublesome denominator like $x$, leaving an easy integral you can solve.',
        'Once you find $I\'(\\alpha)$, integrate with respect to $\\alpha$ to get $I(\\alpha) + C$, and finally plug in a known special value of $\\alpha$ (like $\\alpha = 0$ or $\\alpha \\to \\infty$) to solve for $C$.',
      ],
      formulas: [
        {
          id: 'ch2-f3-duis',
          chapterId: 2,
          topicId: 'ch2-leibnitz-integral',
          name: 'Leibnitz Rule (Constant Limits)',
          latex: "I(\\alpha) = \\int_a^b f(x, \\alpha)\\,dx \\implies \\frac{dI}{d\\alpha} = \\int_a^b \\frac{\\partial f(x, \\alpha)}{\\partial \\alpha}\\,dx",
          symbolMeanings: [
            '$\\alpha$: Parameter you differentiate with respect to',
            '$\\frac{\\partial}{\\partial\\alpha}$: Partial derivative treating $x$ as a constant!',
          ],
          usedFor: 'Evaluating hard definite integrals containing a parameter $a$ or $\\alpha$ (or by inserting a parameter!).',
          whenToApply: 'When differentiating w.r.t. parameter $a$ cancels a denominator like $x$ or $\\ln x$.',
          howToIdentify: 'Look for $\\int_0^\\infty \\frac{e^{-ax}\\sin x}{x}dx$, $\\int_0^\\infty \\frac{\\ln(1+a^2 x^2)}{1+b^2 x^2}dx$, or $\\int_0^1 \\frac{x^a - 1}{\\ln x}dx$.',
          miniExample: 'If $I(a) = \\int_0^1 \\frac{x^a - 1}{\\ln x}dx$, then $I\'(a) = \\int_0^1 x^a dx = \\frac{1}{a+1} \\implies I(a) = \\ln(a+1)$ since $I(0)=0$.',
        },
        {
          id: 'ch2-f4-duis-var',
          chapterId: 2,
          topicId: 'ch2-leibnitz-integral',
          name: 'General Leibnitz Rule (Variable Limits)',
          latex:
            "\\frac{d}{d\\alpha}\\int_{u(\\alpha)}^{v(\\alpha)} f(x,\\alpha)\\,dx = \\int_{u(\\alpha)}^{v(\\alpha)} \\frac{\\partial f}{\\partial\\alpha}\\,dx + f(v(\\alpha),\\alpha)v'(\\alpha) - f(u(\\alpha),\\alpha)u'(\\alpha)",
          symbolMeanings: [
            '$u(\\alpha), v(\\alpha)$: Lower and upper limits that depend on $\\alpha$',
          ],
          usedFor: 'Differentiating integrals whose endpoints depend on the differentiation variable.',
          whenToApply: 'Only when the limits $u, v$ are functions of $\\alpha$ (if limits are constants, the boundary terms are $0$).',
          howToIdentify: 'Limits contain $\\alpha$ or $x$ while differentiating w.r.t. $\\alpha$ or $x$.',
          miniExample: '$\\frac{d}{dx}\\int_0^{x^2} \\sin(t^2)dt = 2x\\sin(x^4)$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Evaluate $I(a) = \\int_0^1 \\frac{x^a - 1}{\\ln x}\\,dx$ ($a > -1$) by differentiating under the integral sign.',
        whatIsAsked: 'Use DUIS w.r.t. $a$ to evaluate the integral.',
        conceptIdentified: 'Differentiation under the integral sign (constant limits).',
        formulaSelected: "$\\frac{dI}{da} = \\int_0^1 \\frac{\\partial}{\\partial a}\\left(\\frac{x^a - 1}{\\ln x}\\right)dx$",
        whyFormulaFits: '$\\frac{\\partial}{\\partial a}(x^a) = x^a \\ln x$, which cancels the ugly $\\ln x$ denominator!',
        givenData: ['$I(a) = \\int_0^1 \\frac{x^a - 1}{\\ln x}\\,dx$'],
        requiredResult: 'Value of $I(a)$.',
        steps: [
          {
            title: 'Differentiate Under Integral Sign w.r.t. $a$',
            math: "$$I'(a) = \\int_0^1 \\frac{x^a \\ln x - 0}{\\ln x}\\,dx = \\int_0^1 x^a\\,dx$$",
            explanation: '$\\ln x$ is treated as a constant w.r.t. $a$ and cancels cleanly!',
          },
          {
            title: 'Evaluate the Easy Integral in $x$',
            math: "$$I'(a) = \\left[\\frac{x^{a+1}}{a+1}\\right]_0^1 = \\frac{1}{a+1}$$",
            explanation: 'Since $a > -1$, $0^{a+1} = 0$.',
          },
          {
            title: 'Integrate w.r.t. $a$ and Find Constant $C$',
            math: "$$I(a) = \\ln(a + 1) + C; \\quad I(0) = \\int_0^1 0\\,dx = 0 \\implies \\ln(1) + C = 0 \\implies C = 0$$",
            explanation: 'At $a = 0$, $x^0 - 1 = 0$, so $I(0) = 0$.',
          },
        ],
        finalAnswer: '$\\ln(a + 1)$',
      },
      ioeExample: {
        originalQuestion:
          'Using differentiation under the integral sign, prove that $\\int_0^\\infty \\frac{e^{-ax}\\sin x}{x}\\,dx = \\tan^{-1}\\left(\\frac{1}{a}\\right)$ ($a > 0$), and hence deduce $\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$.',
        whatIsAsked: 'Evaluate the Laplace-type Dirichlet integral via parameter $a$ and take $a \\to 0^+$.',
        conceptIdentified: 'Differentiation under the integral sign.',
        formulaSelected: "$I'(a) = \\int_0^\\infty \\frac{\\partial}{\\partial a}\\left(\\frac{e^{-ax}\\sin x}{x}\\right)dx$",
        whyFormulaFits: 'Differentiating $e^{-ax}$ brings down $-x$, which cancels the $x$ in the denominator!',
        givenData: ['$I(a) = \\int_0^\\infty \\frac{e^{-ax}\\sin x}{x}\\,dx$, $a > 0$'],
        requiredResult: 'Prove $I(a) = \\tan^{-1}(1/a)$ and deduce $\\int_0^\\infty \\frac{\\sin x}{x}dx = \\frac{\\pi}{2}$.',
        steps: [
          {
            title: 'Differentiate w.r.t. $a$',
            math: "$$I'(a) = \\int_0^\\infty \\frac{(-x)e^{-ax}\\sin x}{x}\\,dx = -\\int_0^\\infty e^{-ax}\\sin x\\,dx$$",
            explanation: 'The factor $x$ cancels out immediately.',
          },
          {
            title: 'Evaluate Standard Integral $\\int_0^\\infty e^{-ax}\\sin x\\,dx$',
            math:
              "$$I'(a) = -\\left[\\frac{e^{-ax}}{a^2+1}(-a\\sin x - \\cos x)\\right]_0^\\infty = -\\left(0 - \\frac{-1}{a^2+1}\\right) = -\\frac{1}{a^2 + 1}$$",
            explanation: 'Using $\\int e^{-ax}\\sin(bx)dx = \\frac{e^{-ax}}{a^2+b^2}(-a\\sin bx - b\\cos bx)$ with $b=1$; at $x\\to\\infty$, $e^{-ax}\\to 0$ (since $a>0$).',
          },
          {
            title: 'Integrate w.r.t. $a$',
            math: "$$I(a) = -\\tan^{-1} a + C$$",
            explanation: 'Recall $\\int \\frac{1}{1+a^2}da = \\tan^{-1}a$.',
          },
          {
            title: 'Find $C$ by Letting $a \\to \\infty$',
            math:
              "$$\\lim_{a\\to\\infty} I(a) = 0 \\implies 0 = -\\frac{\\pi}{2} + C \\implies C = \\frac{\\pi}{2}$$",
            explanation: 'As $a \\to \\infty$, $e^{-ax} \\to 0$ rapidly so $I(\\infty) = 0$. Note $\\frac{\\pi}{2} - \\tan^{-1} a = \\cot^{-1} a = \\tan^{-1}(1/a)$.',
          },
          {
            title: 'Deduce $\\int_0^\\infty \\frac{\\sin x}{x}dx$ by Letting $a \\to 0^+$',
            math: "$$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\lim_{a\\to 0^+} \\left(\\frac{\\pi}{2} - \\tan^{-1} a\\right) = \\frac{\\pi}{2}$$",
            explanation: 'Setting $a = 0$ gives $\\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}$.',
          },
        ],
        finalAnswer: '$I(a) = \\tan^{-1}(1/a)$, and $\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$.',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh / 2082 Baishakh / 2080 Bhadra / 2079 Bhadra / 2076 Ashwin! One of the highest-frequency questions in IOE Math I.',
      },
      examQuestions: [
        {
          id: 'ch2-t2-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan / 2078 Bhadra / 2076 Chaitra / 2075 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Using differentiation under the integral sign, prove that $\\int_0^\\infty \\frac{\\ln(1 + a^2 x^2)}{1 + b^2 x^2}\\,dx = \\frac{\\pi}{b}\\ln\\left(1 + \\frac{a}{b}\\right)$ ($a\\ge 0, b>0$).',
            whatIsAsked: 'Evaluate the parametric improper integral using DUIS w.r.t. $a$.',
            conceptIdentified: 'DUIS + partial fractions.',
            formulaSelected: "$I'(a) = \\int_0^\\infty \\frac{\\partial}{\\partial a}\\left(\\frac{\\ln(1+a^2 x^2)}{1+b^2 x^2}\\right)dx$",
            whyFormulaFits: 'Differentiating $\\ln(1+a^2 x^2)$ w.r.t. $a$ produces a clean rational function in $x^2$.',
            givenData: ['$I(a) = \\int_0^\\infty \\frac{\\ln(1 + a^2 x^2)}{1 + b^2 x^2}\\,dx$'],
            requiredResult: 'Prove $I(a) = \\frac{\\pi}{b}\\ln(1 + \\frac{a}{b})$.',
            steps: [
              {
                title: 'Differentiate Under the Integral Sign w.r.t. $a$',
                math:
                  "$$I'(a) = \\int_0^\\infty \\frac{2a x^2}{(1 + a^2 x^2)(1 + b^2 x^2)}\\,dx$$",
                explanation: 'Treat $b$ and $x$ as constants while differentiating w.r.t. $a$.',
              },
              {
                title: 'Decompose into Partial Fractions (Put $u = x^2$ Temporarily)',
                math:
                  "$$\\frac{x^2}{(1+a^2 x^2)(1+b^2 x^2)} = \\frac{1}{a^2 - b^2}\\left(\\frac{1}{1+b^2 x^2} - \\frac{1}{1+a^2 x^2}\\right)$$",
                explanation: 'Check: $(1+a^2x^2) - (1+b^2x^2) = (a^2-b^2)x^2$. Exact match!',
              },
              {
                title: 'Integrate Each $\\frac{1}{1 + k^2 x^2}$ Term from $0$ to $\\infty$',
                math:
                  "$$I'(a) = \\frac{2a}{a^2 - b^2}\\left[\\frac{1}{b}\\tan^{-1}(bx) - \\frac{1}{a}\\tan^{-1}(ax)\\right]_0^\\infty = \\frac{2a}{a^2 - b^2}\\cdot\\frac{\\pi}{2}\\left(\\frac{1}{b} - \\frac{1}{a}\\right) = \\frac{\\pi}{b(a + b)}$$",
                explanation: 'Notice $(a - b)$ cancels cleanly from $(a^2-b^2) = (a-b)(a+b)$ and $a(\\frac{1}{b}-\\frac{1}{a}) = \\frac{a-b}{b}$!',
              },
              {
                title: 'Integrate w.r.t. $a$ and Use $I(0) = 0$',
                math:
                  "$$I(a) = \\frac{\\pi}{b}\\ln(a + b) + C; \\quad I(0) = 0 \\implies C = -\\frac{\\pi}{b}\\ln b \\implies I(a) = \\frac{\\pi}{b}\\ln\\left(\\frac{a+b}{b}\\right) = \\frac{\\pi}{b}\\ln\\left(1 + \\frac{a}{b}\\right)$$",
                explanation: 'When $a = 0$, $\\ln(1 + 0) = 0$, so $I(0) = 0$.',
              },
            ],
            finalAnswer: '$\\frac{\\pi}{b}\\ln\\left(1 + \\frac{a}{b}\\right)$ (Proved).',
          },
        },
        {
          id: 'ch2-t2-q2',
          sourceLabel: 'IOE SH 401 — 2081 Baishakh / 2073 Chaitra / 2071 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Evaluate $\\int_0^{\\pi/2} \\frac{dx}{(a^2\\sin^2 x + b^2\\cos^2 x)^2}$ by differentiating a suitable integral.',
            whatIsAsked: 'Start from $I(a,b) = \\int_0^{\\pi/2} \\frac{dx}{a^2\\sin^2 x + b^2\\cos^2 x}$ and differentiate w.r.t. $a$ and $b$.',
            conceptIdentified: 'DUIS w.r.t. two parameters $a$ and $b$.',
            formulaSelected: "$\\int_0^{\\pi/2} \\frac{dx}{a^2\\sin^2 x + b^2\\cos^2 x} = \\frac{\\pi}{2ab}$",
            whyFormulaFits: 'Differentiating $\\frac{1}{u}$ produces $\\frac{1}{u^2}$!',
            givenData: ['$I = \\int_0^{\\pi/2} \\frac{dx}{a^2\\sin^2 x + b^2\\cos^2 x} = \\frac{\\pi}{2ab}$ ($a,b>0$)'],
            requiredResult: 'Show $\\int_0^{\\pi/2} \\frac{dx}{(a^2\\sin^2 x + b^2\\cos^2 x)^2} = \\frac{\\pi(a^2+b^2)}{4a^3b^3}$.',
            steps: [
              {
                title: 'First Evaluate Base Integral $I(a,b)$',
                math:
                  "$$I = \\int_0^{\\pi/2} \\frac{\\sec^2 x\\,dx}{a^2\\tan^2 x + b^2} = \\frac{1}{a^2}\\int_0^\\infty \\frac{dt}{t^2 + (b/a)^2} = \\frac{1}{a^2}\\cdot\\frac{a}{b}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{2ab}$$",
                explanation: 'Divide numerator & denominator by $\\cos^2 x$ and let $t = \\tan x$.',
              },
              {
                title: 'Differentiate Both Sides w.r.t. $a$ and Divide by $(-2a)$',
                math:
                  "$$\\int_0^{\\pi/2} \\frac{-2a\\sin^2 x\\,dx}{(a^2\\sin^2 x + b^2\\cos^2 x)^2} = -\\frac{\\pi}{2a^2 b} \\implies \\int_0^{\\pi/2} \\frac{\\sin^2 x\\,dx}{(a^2\\sin^2 x+b^2\\cos^2 x)^2} = \\frac{\\pi}{4a^3 b}$$",
                explanation: 'Keep this equation as (1).',
              },
              {
                title: 'Differentiate Base Integral w.r.t. $b$ and Divide by $(-2b)$',
                math:
                  "$$\\int_0^{\\pi/2} \\frac{\\cos^2 x\\,dx}{(a^2\\sin^2 x+b^2\\cos^2 x)^2} = \\frac{\\pi}{4a b^3}$$",
                explanation: 'Keep this equation as (2).',
              },
              {
                title: 'Add (1) and (2) using $\\sin^2 x + \\cos^2 x = 1$',
                math:
                  "$$\\int_0^{\\pi/2} \\frac{dx}{(a^2\\sin^2 x+b^2\\cos^2 x)^2} = \\frac{\\pi}{4a^3 b} + \\frac{\\pi}{4a b^3} = \\frac{\\pi(a^2 + b^2)}{4a^3 b^3}$$",
                explanation: 'Common denominator is $4a^3b^3$.',
              },
            ],
            finalAnswer: '$\\frac{\\pi(a^2 + b^2)}{4a^3 b^3}$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to integrate back and determine the constant $C$ after finding $I\'(\\alpha)$.',
          correction: 'DUIS finds $I\'(\\alpha)$, NOT $I(\\alpha)$! Always integrate w.r.t. $\\alpha$ and solve for $C$.',
        },
      ],
    },
    {
      id: 'ch2-improper-integrals',
      syllabusCode: '2.3',
      title: 'Improper Integrals (Type I, Type II & Convergence)',
      basicConcept: [
        'A normal definite integral $\\int_a^b f(x)\\,dx$ requires two things: (1) finite endpoints $a, b$, and (2) a bounded function $f(x)$ with no vertical asymptotes in $[a, b]$.',
        'Whenever either rule is broken, we get an **Improper Integral**: Type I has an infinite limit ($\\int_a^\\infty$ or $\\int_{-\\infty}^b$); Type II has an infinite discontinuity (division by zero) at an endpoint or inside $[a, b]$ (like $\\int_{-1}^1 \\frac{1}{x^2}dx$).',
        'We NEVER plug $\\infty$ directly into an antiderivative or ignore a blow-up inside $[a, b]$! Instead, replace the bad endpoint with a variable $t$, compute the definite integral, and take $\\lim$. If the limit is a finite number, the integral **converges**; otherwise it **diverges**.',
      ],
      formulas: [
        {
          id: 'ch2-f5-imp-type1',
          chapterId: 2,
          topicId: 'ch2-improper-integrals',
          name: 'Type I Improper Integral (Infinite Limits)',
          latex: "\\int_a^\\infty f(x)\\,dx = \\lim_{t\\to\\infty} \\int_a^t f(x)\\,dx",
          symbolMeanings: [
            '$t$: Dummy upper bound sent to $+\\infty$ via limit',
          ],
          usedFor: 'Testing convergence and computing area of infinite tails.',
          whenToApply: 'When one or both integration limits are $\\pm\\infty$.',
          howToIdentify: 'Look for $\\infty$ or $-\\infty$ on the integral symbol.',
          miniExample: '$\\int_1^\\infty \\frac{1}{x^p}\\,dx$ converges to $\\frac{1}{p-1}$ if $p > 1$, and diverges if $p \\le 1$.',
        },
        {
          id: 'ch2-f6-imp-type2',
          chapterId: 2,
          topicId: 'ch2-improper-integrals',
          name: 'Type II Improper Integral (Interior Discontinuity at $c \\in (a,b)$)',
          latex: "\\int_a^b f(x)\\,dx = \\lim_{t\\to c^-} \\int_a^t f(x)\\,dx + \\lim_{s\\to c^+} \\int_s^b f(x)\\,dx",
          symbolMeanings: [
            '$c$: Point inside $[a, b]$ where $f(x) \\to \\pm\\infty$',
          ],
          usedFor: 'Avoiding the fatal trap of integrating across a vertical asymptote.',
          whenToApply: 'Whenever the denominator hits $0$ at $a$, $b$, or an interior point $c \\in (a,b)$.',
          howToIdentify: 'Integrands like $\\frac{1}{x^2}$ on $[-1, 1]$ or $\\frac{1}{\\sqrt{1-x}}$ on $[0, 1]$.',
          miniExample: '$\\int_0^1 \\frac{dx}{\\sqrt{x}} = \\lim_{\\epsilon\\to 0^+}[2\\sqrt{x}]_\\epsilon^1 = 2$ (converges!).',
        },
      ],
      visual: {
        id: 'improper-integral',
        title: 'P-Test for Improper Integral ∫₁^∞ (1/xᵖ) dx',
        explanation:
          'Drag the exponent $p$ across $p = 1$. When $p > 1$ (green), the tail shrinks fast enough to have a finite area $\\frac{1}{p-1}$. When $p \\le 1$ (red), the area grows without bound (diverges).',
      },
      simpleExample: {
        originalQuestion: 'Test the convergence of $\\int_1^\\infty \\frac{dx}{x^2}$ and $\\int_1^\\infty \\frac{dx}{x}$.',
        whatIsAsked: 'Evaluate both Type I improper integrals using limits.',
        conceptIdentified: 'Type I improper integral ($p$-test intuition).',
        formulaSelected: "$\\int_1^\\infty f(x)\\,dx = \\lim_{t\\to\\infty} \\int_1^t f(x)\\,dx$",
        whyFormulaFits: 'Upper limit is $\\infty$.',
        givenData: ['$I_1 = \\int_1^\\infty x^{-2}dx$, $I_2 = \\int_1^\\infty x^{-1}dx$'],
        requiredResult: 'Convergence or divergence of each.',
        steps: [
          {
            title: 'Evaluate $I_1$',
            math: "$$I_1 = \\lim_{t\\to\\infty}\\int_1^t x^{-2}dx = \\lim_{t\\to\\infty}\\left[-\\frac{1}{x}\\right]_1^t = \\lim_{t\\to\\infty}\\left(1 - \\frac{1}{t}\\right) = 1$$",
            explanation: 'Finite limit $1$ exists, so $I_1$ converges to $1$.',
          },
          {
            title: 'Evaluate $I_2$',
            math: "$$I_2 = \\lim_{t\\to\\infty}\\int_1^t \\frac{dx}{x} = \\lim_{t\\to\\infty}\\big[\\ln x\\big]_1^t = \\lim_{t\\to\\infty}\\ln t = +\\infty$$",
            explanation: 'Since $\\ln t \\to \\infty$, $I_2$ diverges.',
          },
        ],
        finalAnswer: '$\\int_1^\\infty \\frac{dx}{x^2}$ converges to $1$; $\\int_1^\\infty \\frac{dx}{x}$ diverges.',
      },
      ioeExample: {
        originalQuestion: 'Examine the convergence of $\\int_{-1}^1 \\frac{dx}{x^2}$ and $\\int_0^3 \\frac{dx}{(x-1)^{2/3}}$.',
        whatIsAsked: 'Split each Type II integral at its interior singularity and test limits.',
        conceptIdentified: 'Type II improper integrals with interior blow-up.',
        formulaSelected: "$\\int_a^b f(x)\\,dx = \\lim_{\\epsilon\\to 0^+}\\int_a^{c-\\epsilon}f(x)dx + \\lim_{\\delta\\to 0^+}\\int_{c+\\delta}^b f(x)dx$",
        whyFormulaFits: 'Both integrands blow up inside the interval ($x=0$ and $x=1$).',
        givenData: ['Interval $[-1,1]$ with blow-up at $c=0$; interval $[0,3]$ with blow-up at $c=1$'],
        requiredResult: 'Convergence status and value if convergent.',
        steps: [
          {
            title: 'Test $\\int_{-1}^1 \\frac{dx}{x^2}$ by Splitting at $x = 0$',
            math:
              "$$\\int_{-1}^1 \\frac{dx}{x^2} = \\lim_{\\epsilon\\to 0^+}\\left[-\\frac{1}{x}\\right]_{-1}^{-\\epsilon} + \\lim_{\\delta\\to 0^+}\\left[-\\frac{1}{x}\\right]_{\\delta}^1 = \\lim_{\\epsilon\\to 0^+}\\left(\\frac{1}{\\epsilon} - 1\\right) + \\lim_{\\delta\\to 0^+}\\left(-1 + \\frac{1}{\\delta}\\right) = +\\infty$$",
            explanation: 'CAUTION: Naive antiderivative $[-1/x]_{-1}^1 = -1 - 1 = -2$ is completely WRONG because $1/x^2 > 0$ cannot have a negative area! Splitting proves it diverges.',
          },
          {
            title: 'Test $\\int_0^3 \\frac{dx}{(x-1)^{2/3}}$ by Splitting at $x = 1$',
            math:
              "$$\\lim_{\\epsilon\\to 0^+}\\big[3(x-1)^{1/3}\\big]_0^{1-\\epsilon} + \\lim_{\\delta\\to 0^+}\\big[3(x-1)^{1/3}\\big]_{1+\\delta}^3 = (0 - (-3)) + (3\\cdot 2^{1/3} - 0) = 3 + 3\\sqrt[3]{2}$$",
            explanation: 'Both limits are finite, so this improper integral converges!',
          },
        ],
        finalAnswer: '$\\int_{-1}^1 \\frac{dx}{x^2}$ diverges; $\\int_0^3 \\frac{dx}{(x-1)^{2/3}}$ converges to $3(1 + 2^{1/3})$.',
        examShortcut: 'Part 1 appeared verbatim in IOE SH 401 — 2074 Chaitra! Always check if the denominator is $0$ anywhere inside $[a,b]$ before integrating.',
      },
      examQuestions: [
        {
          id: 'ch2-t3-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Section 2.3)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion: 'Test the convergence of $\\int_{-\\infty}^\\infty \\frac{dx}{1 + x^2}$ and $\\int_0^1 \\ln x\\,dx$.',
            whatIsAsked: 'Evaluate both Type I (doubly infinite) and Type II (endpoint blow-up at $0$) improper integrals.',
            conceptIdentified: 'Improper integrals of Type I and Type II.',
            formulaSelected: '$\\int_{-\\infty}^\\infty f(x)dx = \\int_{-\\infty}^0 f(x)dx + \\int_0^\\infty f(x)dx$',
            whyFormulaFits: 'Must split doubly infinite intervals at a convenient finite point like $0$, and use a limit at $0^+$ for $\\ln x$.',
            givenData: ['$I_1 = \\int_{-\\infty}^\\infty \\frac{dx}{1+x^2}$, $I_2 = \\int_0^1 \\ln x\\,dx$'],
            requiredResult: 'Values and convergence status.',
            steps: [
              {
                title: 'Evaluate $I_1$',
                math:
                  "$$I_1 = \\lim_{a\\to -\\infty}[\\tan^{-1}x]_a^0 + \\lim_{b\\to\\infty}[\\tan^{-1}x]_0^b = \\left(0 - (-\\frac{\\pi}{2})\\right) + \\left(\\frac{\\pi}{2} - 0\\right) = \\pi$$",
                explanation: 'Both halves converge independently, so $I_1$ converges to $\\pi$.',
              },
              {
                title: 'Evaluate $I_2$ by Parts',
                math:
                  "$$I_2 = \\lim_{\\epsilon\\to 0^+}\\big[x\\ln x - x\\big]_\\epsilon^1 = -1 - \\lim_{\\epsilon\\to 0^+}(\\epsilon\\ln\\epsilon - \\epsilon) = -1 - 0 = -1$$",
                explanation: 'By L\'Hospital\'s rule, $\\lim_{\\epsilon\\to 0^+}\\frac{\\ln\\epsilon}{1/\\epsilon} = \\lim (-\\epsilon) = 0$.',
              },
            ],
            finalAnswer: '$I_1$ converges to $\\pi$, and $I_2$ converges to $-1$.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Blindly substituting $[-1/x]_{-1}^1 = -2$ for $\\int_{-1}^1 \\frac{dx}{x^2}$.',
          correction: 'Check for discontinuities inside $[a, b]$ first! Here $x=0$ makes $1/x^2$ infinite, so you MUST split at $0$.',
        },
      ],
    },
    {
      id: 'ch2-beta-gamma',
      syllabusCode: '2.4',
      title: 'Beta and Gamma Functions',
      basicConcept: [
        'Gamma ($\\Gamma(n)$) and Beta ($\\beta(m,n)$) are special improper integrals designed to solve tricky integrals involving powers, square roots, and high powers of $\\sin\\theta$ and $\\cos\\theta$ without messy integration by parts.',
        'Think of Gamma $\\Gamma(n)$ as a continuous version of the factorial: for positive integers, $\\Gamma(n) = (n-1)!$, and the magical half-integer value is $\\Gamma(1/2) = \\sqrt{\\pi}$.',
        'Whenever an integral looks like $\\int_0^{\\pi/2} \\sin^p\\theta\\cos^q\\theta\\,d\\theta$ or $\\int_0^a x^k (a^m - x^m)^r dx$, Beta and Gamma evaluate it in three lines of arithmetic!',
      ],
      formulas: [
        {
          id: 'ch2-f7-gamma',
          chapterId: 2,
          topicId: 'ch2-beta-gamma',
          name: 'Gamma Function & Properties',
          latex:
            '\\Gamma(n) = \\int_0^\\infty e^{-x} x^{n-1}\\,dx \\;(n>0), \\quad \\Gamma(n+1) = n\\Gamma(n), \\quad \\Gamma(1)=1, \\quad \\Gamma\\left(\\tfrac{1}{2}\\right)=\\sqrt{\\pi}',
          symbolMeanings: [
            '$\\Gamma(n)$: Gamma function of $n$',
            'For integer $n \\ge 1$: $\\Gamma(n) = (n - 1)!$',
          ],
          usedFor: 'Evaluating exponential-power integrals and simplifying Beta functions.',
          whenToApply: 'When an integral has $e^{-x^k} x^m$ from $0$ to $\\infty$, or after converting to $\\beta(m,n)$.',
          howToIdentify: 'Look for $\\int_0^\\infty e^{-\\dots} x^{\\dots}dx$ or use it as the final step of Beta evaluations.',
          miniExample: '$\\Gamma(5/2) = \\frac{3}{2}\\cdot\\frac{1}{2}\\Gamma(1/2) = \\frac{3\\sqrt{\\pi}}{4}$.',
        },
        {
          id: 'ch2-f8-beta',
          chapterId: 2,
          topicId: 'ch2-beta-gamma',
          name: 'Beta Function, Trig Form & Beta-Gamma Relation',
          latex:
            '\\beta(m,n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}',
          symbolMeanings: [
            '$m, n > 0$: Beta parameters (notice the $-1$ in $x^{m-1}(1-x)^{n-1}$!)',
            'Trig shortcut: $\\int_0^{\\pi/2} \\sin^p\\theta\\cos^q\\theta\\,d\\theta = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}$',
          ],
          usedFor: 'Solving algebraic integrals with $(1-x^k)$ or $(a-x)$ and trig power integrals.',
          whenToApply: 'Any time limits are $[0,1]$, $[0,a]$, $[0,2a]$, or $[0,\\pi/2]$ with powers and roots.',
          howToIdentify: 'Look for $\\int_0^1 x^p(1-x^k)^q dx$, $\\int_0^{2a} x^p\\sqrt{2ax-x^2}dx$, or $\\int_0^{\\pi/2} \\sin^p\\theta\\cos^q\\theta d\\theta$.',
          miniExample: '$\\int_0^{\\pi/2}\\sin^4\\theta\\cos^2\\theta d\\theta = \\frac{\\Gamma(5/2)\\Gamma(3/2)}{2\\Gamma(4)} = \\frac{(3\\sqrt{\\pi}/4)(\\sqrt{\\pi}/2)}{12} = \\frac{\\pi}{32}$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Evaluate $I = \\int_0^1 x^6 \\sqrt{1 - x^2}\\,dx$.',
        whatIsAsked: 'Evaluate the algebraic square-root integral using Beta-Gamma.',
        conceptIdentified: 'Beta function via substitution $t = x^2$.',
        formulaSelected: '$\\beta(m, n) = \\int_0^1 t^{m-1}(1-t)^{n-1}dt = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$',
        whyFormulaFits: 'Substituting $t = x^2$ converts $\\sqrt{1-x^2}$ into $(1-t)^{1/2}$ on $[0, 1]$.',
        givenData: ['$I = \\int_0^1 x^6 (1 - x^2)^{1/2} dx$'],
        requiredResult: 'Exact value of $I$.',
        steps: [
          {
            title: 'Substitute $x^2 = t$',
            math: "$$x = t^{1/2} \\implies dx = \\frac{1}{2}t^{-1/2}dt; \\quad t: 0 \\to 1$$",
            explanation: 'Always convert $(1 - x^k)$ to $(1 - t)$ by setting $t = x^k$.',
          },
          {
            title: 'Rewrite Integral in Standard Beta Form',
            math:
              "$$I = \\frac{1}{2}\\int_0^1 t^3 (1-t)^{1/2} t^{-1/2}dt = \\frac{1}{2}\\int_0^1 t^{7/2 - 1} (1-t)^{3/2 - 1}dt = \\frac{1}{2}\\beta\\left(\\frac{7}{2}, \\frac{3}{2}\\right)$$",
            explanation: 'Add $1$ to each exponent to read off $m = 5/2 + 1 = 7/2$ and $n = 1/2 + 1 = 3/2$.',
          },
          {
            title: 'Convert to Gamma and Compute',
            math:
              "$$I = \\frac{1}{2}\\frac{\\Gamma(7/2)\\Gamma(3/2)}{\\Gamma(5)} = \\frac{1}{2}\\cdot\\frac{\\frac{5}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi} \\cdot \\frac{1}{2}\\sqrt{\\pi}}{4!} = \\frac{15\\pi}{32 \\cdot 24} = \\frac{5\\pi}{256}$$",
            explanation: 'Use $\\Gamma(5) = 4! = 24$ and $\\Gamma(1/2)^2 = \\pi$.',
          },
        ],
        finalAnswer: '$\\frac{5\\pi}{256}$',
        examShortcut: 'Verified IOE SH 401 — 2080 Bhadra / 2078 Kartik / 2068 Chaitra! You can also substitute $x = \\sin\\theta$ directly.',
      },
      ioeExample: {
        originalQuestion: 'Evaluate $I = \\int_0^{\\pi/6} \\cos^4(3\\theta)\\sin^2(6\\theta)\\,d\\theta$.',
        whatIsAsked: 'Evaluate the trigonometric integral by matching angle and Beta limits.',
        conceptIdentified: 'Trigonometric Beta-Gamma formula.',
        formulaSelected: "$\\int_0^{\\pi/2} \\sin^p u\\cos^q u\\,du = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}$",
        whyFormulaFits: 'Setting $u = 3\\theta$ changes the upper limit from $\\pi/6$ directly to $\\pi/2$!',
        givenData: ['$I = \\int_0^{\\pi/6} \\cos^4(3\\theta)\\sin^2(6\\theta)\\,d\\theta$'],
        requiredResult: 'Exact value in terms of $\\pi$.',
        steps: [
          {
            title: 'Unify Angles Using $\\sin(6\\theta) = 2\\sin(3\\theta)\\cos(3\\theta)$',
            math:
              "$$I = \\int_0^{\\pi/6} \\cos^4(3\\theta) \\cdot 4\\sin^2(3\\theta)\\cos^2(3\\theta)\\,d\\theta = 4\\int_0^{\\pi/6} \\sin^2(3\\theta)\\cos^6(3\\theta)\\,d\\theta$$",
            explanation: 'Now every trig function has the same argument $3\\theta$.',
          },
          {
            title: 'Substitute $u = 3\\theta$',
            math: "$$du = 3\\,d\\theta \\implies d\\theta = \\frac{du}{3}; \\quad \\theta:0\\to\\frac{\\pi}{6} \\implies u: 0\\to\\frac{\\pi}{2}$$",
            explanation: 'The upper limit becomes exactly $\\pi/2$!',
          },
          {
            title: 'Apply Trig Gamma Formula ($p=2, q=6$)',
            math:
              "$$I = \\frac{4}{3}\\int_0^{\\pi/2} \\sin^2 u\\cos^6 u\\,du = \\frac{4}{3}\\cdot\\frac{\\Gamma(3/2)\\Gamma(7/2)}{2\\Gamma(5)}$$",
            explanation: 'Substitute $\\frac{p+1}{2}=\\frac{3}{2}$, $\\frac{q+1}{2}=\\frac{7}{2}$, $\\frac{p+q+2}{2}=5$.',
          },
          {
            title: 'Compute Factorials & Half-Gammas',
            math:
              "$$I = \\frac{2}{3}\\cdot\\frac{\\left(\\frac{1}{2}\\sqrt{\\pi}\\right)\\left(\\frac{5}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi}\\right)}{24} = \\frac{2}{3}\\cdot\\frac{15\\pi / 16}{24} = \\frac{5\\pi}{192}$$",
            explanation: 'Cancel $2\\cdot 15 = 30$ against $3\\cdot 16\\cdot 24$.',
          },
        ],
        finalAnswer: '$\\frac{5\\pi}{192}$',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh / 2076 Ashwin / 2075 Ashwin / 2070 Ashad / 2067 Ashadh!',
      },
      examQuestions: [
        {
          id: 'ch2-t4-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan / 2079 Baishakh / 2071 Chaitra / 2070 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $\\int_0^1 \\frac{dx}{(1 - x^6)^{1/6}}$.',
            whatIsAsked: 'Evaluate the improper Beta-type integral on $[0, 1]$.',
            conceptIdentified: 'Beta function + Euler reflection formula $\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)}$.',
            formulaSelected: '$\\beta(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$ and $\\Gamma(n)\\Gamma(1-n)=\\frac{\\pi}{\\sin(n\\pi)}$',
            whyFormulaFits: 'Setting $t = x^6$ converts it to $\\beta(1/6, 5/6)$, where $1/6 + 5/6 = 1$ triggers the reflection formula.',
            givenData: ['$I = \\int_0^1 (1 - x^6)^{-1/6}\\,dx$'],
            requiredResult: 'Exact value.',
            steps: [
              {
                title: 'Substitute $x^6 = t$',
                math: "$$x = t^{1/6} \\implies dx = \\frac{1}{6}t^{-5/6}dt; \\quad t: 0 \\to 1$$",
                explanation: 'Keep track of the $t^{-5/6}$ exponent.',
              },
              {
                title: 'Write as Beta and Gamma',
                math:
                  "$$I = \\frac{1}{6}\\int_0^1 t^{1/6 - 1}(1-t)^{5/6 - 1}dt = \\frac{1}{6}\\beta\\left(\\frac{1}{6}, \\frac{5}{6}\\right) = \\frac{1}{6}\\frac{\\Gamma(1/6)\\Gamma(5/6)}{\\Gamma(1)}$$",
                explanation: 'Notice $\\Gamma(1) = 1$, and $5/6 = 1 - 1/6$.',
              },
              {
                title: 'Apply Euler Reflection Formula',
                math:
                  "$$\\Gamma\\left(\\frac{1}{6}\\right)\\Gamma\\left(1 - \\frac{1}{6}\\right) = \\frac{\\pi}{\\sin(\\pi/6)} = \\frac{\\pi}{1/2} = 2\\pi \\implies I = \\frac{2\\pi}{6} = \\frac{\\pi}{3}$$",
                explanation: 'Whenever $m + n = 1$, $\\Gamma(m)\\Gamma(1-m) = \\frac{\\pi}{\\sin(m\\pi)}$.',
              },
            ],
            finalAnswer: '$\\frac{\\pi}{3}$',
          },
        },
        {
          id: 'ch2-t4-q2',
          sourceLabel: 'IOE SH 401 — 2082 Baishakh / 2081 Bhadra / 2074 Ashwin / 2073 Shrawan',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $\\int_0^{2a} x^5 \\sqrt{2ax - x^2}\\,dx$.',
            whatIsAsked: 'Evaluate the integral using trigonometric substitution and Beta-Gamma.',
            conceptIdentified: 'Trig substitution $x = 2a\\sin^2\\theta$ (or $x = 2a\\cos^2\\theta$).',
            formulaSelected: '$x = 2a\\sin^2\\theta \\implies 2ax - x^2 = (2a\\sin\\theta\\cos\\theta)^2$',
            whyFormulaFits: 'Setting $x = 2a\\sin^2\\theta$ turns $\\sqrt{x(2a-x)}$ into $2a\\sin\\theta\\cos\\theta$ and sets limits to $[0, \\pi/2]$.',
            givenData: ['$I = \\int_0^{2a} x^5 \\sqrt{x(2a-x)}\\,dx$'],
            requiredResult: 'Value in terms of $\\pi$ and $a$.',
            steps: [
              {
                title: 'Substitute $x = 2a\\sin^2\\theta$',
                math:
                  "$$dx = 4a\\sin\\theta\\cos\\theta\\,d\\theta; \\quad \\sqrt{x(2a-x)} = 2a\\sin\\theta\\cos\\theta; \\quad \\theta: 0\\to\\frac{\\pi}{2}$$",
                explanation: 'Check limits: $x=0 \\implies \\theta=0$, $x=2a \\implies \\sin^2\\theta=1 \\implies \\theta=\\pi/2$.',
              },
              {
                title: 'Assemble Trig Power Integral',
                math:
                  "$$I = \\int_0^{\\pi/2} (2a)^5 \\sin^{10}\\theta \\cdot (2a\\sin\\theta\\cos\\theta) \\cdot (4a\\sin\\theta\\cos\\theta)\\,d\\theta = 2^8 a^7 \\int_0^{\\pi/2} \\sin^{12}\\theta\\cos^2\\theta\\,d\\theta$$",
                explanation: 'Combine powers: $32\\cdot 2\\cdot 4 = 256 = 2^8$, $a^5\\cdot a\\cdot a = a^7$, $\\sin^{10+1+1}\\theta = \\sin^{12}\\theta$.',
              },
              {
                title: 'Apply Gamma Formula ($p=12, q=2$)',
                math:
                  "$$I = 256 a^7 \\cdot \\frac{\\Gamma(13/2)\\Gamma(3/2)}{2\\Gamma(8)} = 128 a^7 \\cdot \\frac{\\frac{11\\cdot 9\\cdot 7\\cdot 5\\cdot 3\\cdot 1}{2^6}\\sqrt{\\pi} \\cdot \\frac{1}{2}\\sqrt{\\pi}}{7!} = \\frac{33\\pi a^7}{16}$$",
                explanation: 'Note $128 / 2^7 = 1$, and $\\frac{11\\cdot 9\\cdot 7\\cdot 5\\cdot 3}{7\\cdot 6\\cdot 5\\cdot 4\\cdot 3\\cdot 2} = \\frac{11\\cdot 3}{16} = \\frac{33}{16}$.',
              },
            ],
            finalAnswer: '$\\frac{33}{16}\\pi a^7$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Confusing $\\Gamma(n) = n!$ instead of $(n-1)!$.',
          correction: 'Remember $\\Gamma(5) = 4! = 24$, NOT $120$. The index is always one larger than the factorial!',
        },
        {
          mistake: 'Forgetting the factor of $2$ in the denominator of $\\int_0^{\\pi/2} \\sin^p\\theta\\cos^q\\theta\\,d\\theta = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}$.',
          correction: 'Always include that $2$ in the denominator (it comes from $\\beta = 2\\int$).',
        },
      ],
    },
    {
      id: 'ch2-geometric-applications',
      syllabusCode: '2.5',
      title: 'Area, Arc Length, Volume & Surface of Revolution (Cartesian)',
      basicConcept: [
        'Integrals let us measure real physical geometry by slicing curves into tiny strips, segments, disks, or bands and adding them up.',
        'Area slices vertically ($y\\,dx$) or horizontally ($x\\,dy$). Arc length adds tiny hypotenuse pieces $ds = \\sqrt{1 + (dy/dx)^2}\\,dx$.',
        'Volume of revolution spins a vertical strip around the x-axis to form a thin coin (disk) of radius $y$ and volume $\\pi y^2 dx$. Surface area of revolution spins the tiny curve piece $ds$ around the x-axis to form a narrow ribbon of circumference $2\\pi y$ and area $2\\pi y\\,ds$.',
      ],
      formulas: [
        {
          id: 'ch2-f9-area-arc',
          chapterId: 2,
          topicId: 'ch2-geometric-applications',
          name: 'Area & Arc Length (Cartesian)',
          latex:
            'A = \\int_a^b |y_1 - y_2|\\,dx, \\qquad s = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx = \\int_{t_1}^{t_2} \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt',
          symbolMeanings: [
            '$y_1, y_2$: Upper and lower curves bounding the region',
            '$ds$: Infinitesimal arc length element',
          ],
          usedFor: 'Finding plane areas and curve perimeters.',
          whenToApply: 'When asked for area bounded by curves or length of an arc.',
          howToIdentify: 'Keywords: "area bounded by", "area of loop", "length of arc", or "perimeter".',
          miniExample: 'Perimeter of circle $x=a\\cos t, y=a\\sin t$: $\\int_0^{2\\pi} a\\,dt = 2\\pi a$.',
        },
        {
          id: 'ch2-f10-vol-surf',
          chapterId: 2,
          topicId: 'ch2-geometric-applications',
          name: 'Volume & Surface Area of Revolution (about x-axis)',
          latex:
            'V_x = \\int_a^b \\pi y^2\\,dx, \\qquad S_x = \\int_a^b 2\\pi y\\,ds = \\int_a^b 2\\pi y\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx',
          symbolMeanings: [
            '$V_x$: Volume generated by revolving $y=f(x)$ around the $x$-axis',
            '$S_x$: Curved surface area generated around the $x$-axis (about $y$-axis: swap $x \\leftrightarrow y$!)',
          ],
          usedFor: 'Computing 3D solid volumes (tanks, nozzles, spindles) and painted surface areas.',
          whenToApply: 'When a curve or region is revolved about an axis.',
          howToIdentify: 'Keywords: "revolved about the x-axis", "volume of solid generated", or "surface of revolution".',
          miniExample: 'Revolving $y=\\sqrt{R^2-x^2}$ on $[-R, R]$ about x-axis gives sphere volume $\\frac{4}{3}\\pi R^3$ and surface $4\\pi R^2$.',
        },
      ],
      visual: {
        id: 'volume-revolution',
        title: 'Disk Method for Volume of Revolution',
        explanation:
          'Slide the disk along $y = \\sqrt{x}$ revolved around the x-axis. Each thin cross-section is a circle of radius $r = y$ and area $\\pi y^2$.',
      },
      simpleExample: {
        originalQuestion: 'Find the volume and surface area of a sphere of radius $a$ by revolving the upper semicircle $x^2 + y^2 = a^2$ about the x-axis.',
        whatIsAsked: 'Derive $V = \\frac{4}{3}\\pi a^3$ and $S = 4\\pi a^2$ via Cartesian integration.',
        conceptIdentified: 'Volume and surface area of revolution about the x-axis.',
        formulaSelected: "$V = \\int_{-a}^a \\pi y^2\\,dx$ and $S = \\int_{-a}^a 2\\pi y\\sqrt{1 + (y')^2}\\,dx$",
        whyFormulaFits: 'Axis of revolution is the x-axis, and symmetry about $x=0$ lets us double $\\int_0^a$.',
        givenData: ['$y = \\sqrt{a^2 - x^2}$ on $[-a, a]$'],
        requiredResult: 'Volume $V$ and surface area $S$.',
        steps: [
          {
            title: 'Calculate Volume $V$',
            math:
              "$$V = 2\\pi \\int_0^a (a^2 - x^2)\\,dx = 2\\pi \\left[a^2 x - \\frac{x^3}{3}\\right]_0^a = 2\\pi\\left(a^3 - \\frac{a^3}{3}\\right) = \\frac{4}{3}\\pi a^3$$",
            explanation: 'Notice $y^2 = a^2 - x^2$ avoids square roots completely.',
          },
          {
            title: 'Compute $ds = \\sqrt{1 + (y\')^2}\\,dx$',
            math:
              "$$y' = \\frac{-x}{\\sqrt{a^2 - x^2}} \\implies \\sqrt{1 + (y')^2} = \\sqrt{1 + \\frac{x^2}{a^2 - x^2}} = \\frac{a}{\\sqrt{a^2 - x^2}} = \\frac{a}{y}$$",
            explanation: 'The $y$ in $2\\pi y\\,ds$ cancels the $y$ in the denominator of $ds$!',
          },
          {
            title: 'Calculate Surface Area $S$',
            math:
              "$$S = 2\\int_0^a 2\\pi y \\cdot \\frac{a}{y}\\,dx = 4\\pi a \\int_0^a dx = 4\\pi a^2$$",
            explanation: 'Integrating constant $1$ over $[0, a]$ gives $4\\pi a^2$.',
          },
        ],
        finalAnswer: 'Volume $V = \\frac{4}{3}\\pi a^3$, Surface Area $S = 4\\pi a^2$.',
      },
      ioeExample: {
        originalQuestion: 'Find the total area enclosed by the astroid $x^{2/3} + y^{2/3} = a^{2/3}$.',
        whatIsAsked: 'Calculate the total area inside all four symmetric quadrants of the astroid.',
        conceptIdentified: 'Cartesian area using symmetry and parametric substitution.',
        formulaSelected: "$A = 4 \\int_0^a y\\,dx$ (using 4-fold symmetry)",
        whyFormulaFits: 'Both $x$ and $y$ appear with even powers ($x^{2/3}$), so the curve is identical in all 4 quadrants.',
        givenData: ['$x^{2/3} + y^{2/3} = a^{2/3}$, or $x = a\\cos^3 t, y = a\\sin^3 t$'],
        requiredResult: 'Total area $A$.',
        steps: [
          {
            title: 'Set Up Quadrant I Area Parametrically',
            math:
              "$$A = 4\\int_{x=0}^{x=a} y\\,dx; \\quad x = a\\cos^3 t \\implies dx = -3a\\cos^2 t\\sin t\\,dt$$",
            explanation: 'When $x = 0, t = \\pi/2$; when $x = a, t = 0$.',
          },
          {
            title: 'Substitute into Integral and Flip Limits',
            math:
              "$$A = 4\\int_{\\pi/2}^0 (a\\sin^3 t)(-3a\\cos^2 t\\sin t\\,dt) = 12a^2 \\int_0^{\\pi/2} \\sin^4 t\\cos^2 t\\,dt$$",
            explanation: 'Flipping $\\int_{\\pi/2}^0$ to $\\int_0^{\\pi/2}$ cancels the minus sign.',
          },
          {
            title: 'Evaluate Using Beta-Gamma Formula ($p=4, q=2$)',
            math:
              "$$A = 12a^2 \\cdot \\frac{\\Gamma(5/2)\\Gamma(3/2)}{2\\Gamma(4)} = 6a^2 \\cdot \\frac{\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi} \\cdot \\frac{1}{2}\\sqrt{\\pi}}{3!} = 6a^2 \\cdot \\frac{3\\pi/8}{6} = \\frac{3\\pi a^2}{8}$$",
            explanation: 'Both 6s cancel cleanly!',
          },
        ],
        finalAnswer: '$A = \\frac{3\\pi a^2}{8}$',
        examShortcut: 'Verified IOE SH 401 — 2079 Bhadra / 2074 Ashwin!',
      },
      examQuestions: [
        {
          id: 'ch2-t5-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan / 2078 Bhadra / 2076 Chaitra / 2070 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find the whole area of the loops of the curve $a^2 y^2 = a^2 x^2 - x^4$.',
            whatIsAsked: 'Find the total area enclosed by both symmetric loops of the lemniscate-like curve.',
            conceptIdentified: 'Cartesian area of closed loops by symmetry.',
            formulaSelected: '$A = 4\\int_0^a y\\,dx$',
            whyFormulaFits: '$y^2 = x^2(a^2 - x^2)/a^2$ is symmetric about both axes and exists only for $-a \\le x \\le a$, meeting $y=0$ at $x=0$ and $x=\\pm a$.',
            givenData: ['$a^2 y^2 = x^2(a^2 - x^2)$'],
            requiredResult: 'Total area of both loops.',
            steps: [
              {
                title: 'Solve for $y \\ge 0$ in Quadrant I',
                math: "$$y = \\frac{x}{a}\\sqrt{a^2 - x^2}, \\quad 0 \\le x \\le a$$",
                explanation: 'Each loop has a top half and bottom half, and there is a left loop and right loop (4 identical quarters).',
              },
              {
                title: 'Set Up Integral and Substitute $u = a^2 - x^2$',
                math:
                  "$$A = 4\\int_0^a \\frac{x}{a}\\sqrt{a^2 - x^2}\\,dx; \\quad u = a^2 - x^2 \\implies du = -2x\\,dx$$",
                explanation: 'Notice $x\\,dx = -du/2$; when $x=0, u=a^2$; when $x=a, u=0$.',
              },
              {
                title: 'Integrate',
                math:
                  "$$A = \\frac{4}{a}\\cdot\\frac{1}{2}\\int_0^{a^2} u^{1/2}\\,du = \\frac{2}{a}\\left[\\frac{2}{3}u^{3/2}\\right]_0^{a^2} = \\frac{4}{3a}\\cdot a^3 = \\frac{4}{3}a^2$$",
                explanation: 'Clean rational answer!',
              },
            ],
            finalAnswer: '$\\frac{4}{3}a^2$ sq. units',
          },
        },
        {
          id: 'ch2-t5-q2',
          sourceLabel: 'IOE SH 401 — 2081 Bhadra / 2072 Chaitra / 2069 Ashad',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find the area bounded by the cissoid $y^2(a - x) = x^3$ and its asymptote $x = a$.',
            whatIsAsked: 'Find the finite area trapped between the cissoid and its vertical asymptote.',
            conceptIdentified: 'Symmetric Cartesian area leading to a trigonometric Beta integral.',
            formulaSelected: '$A = 2\\int_0^a y\\,dx$',
            whyFormulaFits: 'Curve is symmetric about the x-axis and trapped between $x=0$ and $x=a$.',
            givenData: ['$y = \\frac{x^{3/2}}{\\sqrt{a - x}}$'],
            requiredResult: 'Total enclosed area.',
            steps: [
              {
                title: 'Set Up Integral',
                math: "$$A = 2\\int_0^a \\frac{x^{3/2}}{\\sqrt{a - x}}\\,dx$$",
                explanation: 'Multiply by 2 for upper and lower symmetric branches.',
              },
              {
                title: 'Substitute $x = a\\sin^2\\theta$',
                math:
                  "$$dx = 2a\\sin\\theta\\cos\\theta\\,d\\theta, \\quad \\sqrt{a-x} = \\sqrt{a}\\cos\\theta; \\quad \\theta: 0\\to\\frac{\\pi}{2}$$",
                explanation: 'This turns the improper integral at $x=a$ into a smooth trig integral!',
              },
              {
                title: 'Evaluate with Gamma Formula',
                math:
                  "$$A = 2\\int_0^{\\pi/2} \\frac{a^{3/2}\\sin^3\\theta}{\\sqrt{a}\\cos\\theta}(2a\\sin\\theta\\cos\\theta)\\,d\\theta = 4a^2\\int_0^{\\pi/2} \\sin^4\\theta\\,d\\theta = 4a^2 \\cdot \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3}{4}\\pi a^2$$",
                explanation: 'Using Wallis / Gamma formula for $\\int_0^{\\pi/2} \\sin^4\\theta\\,d\\theta = \\frac{3\\pi}{16}$.',
              },
            ],
            finalAnswer: '$\\frac{3}{4}\\pi a^2$ sq. units',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to multiply by $2$ or $4$ when using symmetry to restrict limits to Quadrant I.',
          correction: 'Always sketch or test signs of $x \\to -x$ and $y \\to -y$ to count the exact number of symmetric halves/quarters.',
        },
      ],
    },
    {
      id: 'ch2-centroid-moment-inertia',
      syllabusCode: '2.6',
      title: 'Centroid & Moment of Inertia Under Area of Curve',
      basicConcept: [
        'The **Centroid** $(\\bar{x}, \\bar{y})$ is the geometric balance point (center of gravity for uniform density) of a flat lamina bounded by curves. If you cut the shape out of cardboard, it would balance perfectly on a needle placed at $(\\bar{x}, \\bar{y})$.',
        'To find $\\bar{x}$ and $\\bar{y}$, take a thin vertical strip of area $dA = y\\,dx$ whose own center sits at $(x, y/2)$. Then average $x$ and $y/2$ over the entire area!',
        'The **Moment of Inertia** ($I_x, I_y$) measures how hard it is to spin that flat area around the x-axis or y-axis. Each tiny area piece $dA$ located at distance $r$ from the axis contributes $r^2 dA$. Think of an engineer checking beam bending stiffness!',
      ],
      formulas: [
        {
          id: 'ch2-f11-centroid',
          chapterId: 2,
          topicId: 'ch2-centroid-moment-inertia',
          name: 'Centroid $(\\bar{x}, \\bar{y})$ of Area Under $y = f(x)$',
          latex:
            '\\bar{x} = \\frac{\\int_a^b x\\,y\\,dx}{\\int_a^b y\\,dx}, \\qquad \\bar{y} = \\frac{\\int_a^b \\frac{1}{2}y^2\\,dx}{\\int_a^b y\\,dx}',
          symbolMeanings: [
            '$\\bar{x}, \\bar{y}$: Coordinates of the centroid',
            '$A = \\int_a^b y\\,dx$: Total area of the lamina',
            '$y/2$: Height of the midpoint of a vertical strip from $0$ to $y$',
          ],
          usedFor: 'Locating the balance center of areas bounded between curves and axes.',
          whenToApply: 'When asked to find the centroid or center of gravity of a plane area.',
          howToIdentify: 'Keywords: "centroid", "center of gravity", "center of mass of lamina".',
          miniExample: 'For triangle $y=h(1-x/b)$ on $[0, b]$, $\\bar{x} = b/3$, $\\bar{y} = h/3$.',
        },
        {
          id: 'ch2-f12-moi',
          chapterId: 2,
          topicId: 'ch2-centroid-moment-inertia',
          name: 'Second Moment of Area / Moment of Inertia ($I_x, I_y$)',
          latex:
            'I_x = \\int_a^b \\frac{1}{3}y^3\\,dx, \\qquad I_y = \\int_a^b x^2 y\\,dx \\qquad (\\text{for region } 0 \\le y \\le f(x))',
          symbolMeanings: [
            '$I_x$: Moment of inertia of the area about the x-axis (for mass $M = \\rho A$, multiply by $\\rho = M/A$)',
            '$I_y$: Moment of inertia about the y-axis (strip is at distance $x$ from y-axis)',
            '$I_0 = I_x + I_y$: Polar moment of inertia about origin (Perpendicular Axis Theorem)',
          ],
          usedFor: 'Finding structural/rotational resistance of a planar region under a curve.',
          whenToApply: 'Whenever moment of inertia or radius of gyration ($k = \\sqrt{I/A}$) is asked for a plane area.',
          howToIdentify: 'Keywords: "moment of inertia", "second moment of area", or "radius of gyration".',
          miniExample: 'For rectangle $0 \\le x \\le b, 0 \\le y \\le h$: $I_x = \\frac{1}{3}bh^3$, $I_y = \\frac{1}{3}hb^3$.',
        },
      ],
      visual: {
        id: 'centroid-inertia',
        title: 'Centroid & Vertical Strip under y = x² on [0, 1]',
        explanation:
          'Notice the centroid $(\\frac{3}{4}, \\frac{3}{10})$ sits nearer to the wider right side ($x=1$) and lower bottom ($y=0$) where most of the area is concentrated.',
      },
      simpleExample: {
        originalQuestion: 'Find the centroid of the area bounded by the parabola $y = x^2$, the x-axis, and the line $x = 1$.',
        whatIsAsked: 'Compute $(\\bar{x}, \\bar{y})$ of the shaded parabolic spandrel.',
        conceptIdentified: 'Centroid of a planar area using vertical strips.',
        formulaSelected: "$\\bar{x} = \\frac{\\int_0^1 xy\\,dx}{A}, \\quad \\bar{y} = \\frac{\\frac{1}{2}\\int_0^1 y^2\\,dx}{A}$",
        whyFormulaFits: 'Region lies cleanly between $y = 0$ and $y = x^2$ from $x=0$ to $x=1$.',
        givenData: ['$y = x^2$, $x \\in [0, 1]$'],
        requiredResult: 'Coordinates $(\\bar{x}, \\bar{y})$.',
        steps: [
          {
            title: 'Find Total Area $A$',
            math: "$$A = \\int_0^1 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^1 = \\frac{1}{3}$$",
            explanation: 'Denominator for both $\\bar{x}$ and $\\bar{y}$.',
          },
          {
            title: 'Compute $\\bar{x}$',
            math: "$$\\bar{x} = \\frac{\\int_0^1 x(x^2)\\,dx}{1/3} = 3\\int_0^1 x^3\\,dx = 3\\left[\\frac{x^4}{4}\\right]_0^1 = \\frac{3}{4}$$",
            explanation: 'Wait: check intuition—most area is near $x=1$, so $\\bar{x} = 0.75 > 0.5$ makes physical sense!',
          },
          {
            title: 'Compute $\\bar{y}$',
            math: "$$\\bar{y} = \\frac{\\frac{1}{2}\\int_0^1 (x^2)^2\\,dx}{1/3} = \\frac{3}{2}\\int_0^1 x^4\\,dx = \\frac{3}{2}\\cdot\\frac{1}{5} = \\frac{3}{10}$$",
            explanation: 'Never forget the factor $\\frac{1}{2}$ in $\\bar{y}$ because the vertical strip\'s own center is at $y/2$!',
          },
        ],
        finalAnswer: '$(\\bar{x}, \\bar{y}) = \\left(\\frac{3}{4}, \\frac{3}{10}\\right)$',
      },
      ioeExample: {
        originalQuestion:
          'Find the moment of inertia $I_x$ and $I_y$ (and radii of gyration) of the area bounded by the parabola $y^2 = 4ax$, the x-axis, and the latus rectum $x = a$ in the first quadrant.',
        whatIsAsked: 'Compute $I_x$, $I_y$, and radii of gyration $k_x, k_y$ for the first-quadrant parabolic region.',
        conceptIdentified: 'Moment of inertia under area of curve (ENSH 101 Section 2.6).',
        formulaSelected: "$I_x = \\int_0^a \\frac{1}{3}y^3\\,dx$, $I_y = \\int_0^a x^2 y\\,dx$, $k_x = \\sqrt{I_x / A}$",
        whyFormulaFits: 'Vertical strip from $y=0$ to $y = 2\\sqrt{ax}$ has $dI_x = \\frac{1}{3}y^3\\,dx$ and $dI_y = x^2 y\\,dx$.',
        givenData: ['$y = 2\\sqrt{a}\\,x^{1/2}$ for $0 \\le x \\le a$'],
        requiredResult: '$I_x, I_y, k_x, k_y$ (both geometric second moment of area and in terms of mass $M$ if density $= M/A$).',
        steps: [
          {
            title: 'Find Area $A$',
            math: "$$A = \\int_0^a 2\\sqrt{a}\\,x^{1/2}dx = 2\\sqrt{a}\\left[\\frac{2}{3}x^{3/2}\\right]_0^a = \\frac{4}{3}a^2$$",
            explanation: 'Needed for radii of gyration (or expressing $I = M k^2$).',
          },
          {
            title: 'Compute $I_x$',
            math:
              "$$I_x = \\frac{1}{3}\\int_0^a (2\\sqrt{a}x^{1/2})^3 dx = \\frac{8a^{3/2}}{3}\\int_0^a x^{3/2}dx = \\frac{8a^{3/2}}{3}\\left[\\frac{2}{5}x^{5/2}\\right]_0^a = \\frac{16}{15}a^4$$",
            explanation: 'Notice $k_x^2 = I_x / A = \\frac{16/15}{4/3}a^2 = \\frac{4}{5}a^2$.',
          },
          {
            title: 'Compute $I_y$',
            math:
              "$$I_y = \\int_0^a x^2 (2\\sqrt{a}x^{1/2})dx = 2\\sqrt{a}\\int_0^a x^{5/2}dx = 2\\sqrt{a}\\left[\\frac{2}{7}x^{7/2}\\right]_0^a = \\frac{4}{7}a^4$$",
            explanation: 'And $k_y^2 = I_y / A = \\frac{4/7}{4/3}a^2 = \\frac{3}{7}a^2$.',
          },
        ],
        finalAnswer:
          'Area moments: $I_x = \\frac{16}{15}a^4$, $I_y = \\frac{4}{7}a^4$ (For uniform mass $M$: $I_x = \\frac{4}{5}Ma^2$, $I_y = \\frac{3}{7}Ma^2$); $k_x = \\frac{2}{\\sqrt{5}}a$, $k_y = \\sqrt{\\frac{3}{7}}a$.',
      },
      examQuestions: [
        {
          id: 'ch2-t6-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Section 2.6)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Find the centroid $(\\bar{x}, \\bar{y})$ of the first-quadrant area of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
            whatIsAsked: 'Locate the balance point of a quarter-ellipse.',
            conceptIdentified: 'Centroid of planar lamina.',
            formulaSelected: '$\\bar{x} = \\frac{\\int_0^a xy\\,dx}{A}$, $\\bar{y} = \\frac{\\frac{1}{2}\\int_0^a y^2\\,dx}{A}$',
            whyFormulaFits: 'Quarter-ellipse area is $A = \\frac{\\pi ab}{4}$ and $y = \\frac{b}{a}\\sqrt{a^2-x^2}$.',
            givenData: ['$y = \\frac{b}{a}\\sqrt{a^2 - x^2}$ on $[0, a]$, $A = \\frac{\\pi ab}{4}$'],
            requiredResult: 'Coordinates $(\\bar{x}, \\bar{y})$.',
            steps: [
              {
                title: 'Compute $\\int_0^a xy\\,dx$ for $\\bar{x}$',
                math:
                  "$$\\int_0^a x\\frac{b}{a}\\sqrt{a^2-x^2}\\,dx = \\frac{b}{a}\\left[-\\frac{1}{3}(a^2-x^2)^{3/2}\\right]_0^a = \\frac{b}{a}\\cdot\\frac{a^3}{3} = \\frac{a^2 b}{3}$$",
                explanation: 'Use substitution $u = a^2 - x^2$.',
              },
              {
                title: 'Divide by $A = \\frac{\\pi ab}{4}$',
                math: "$$\\bar{x} = \\frac{a^2 b / 3}{\\pi ab / 4} = \\frac{4a}{3\\pi}$$",
                explanation: 'By symmetry ($a \\leftrightarrow b$), $\\bar{y}$ must equal $\\frac{4b}{3\\pi}$—let us verify!',
              },
              {
                title: 'Verify $\\bar{y}$ Directly',
                math:
                  "$$\\frac{1}{2}\\int_0^a \\frac{b^2}{a^2}(a^2 - x^2)\\,dx = \\frac{b^2}{2a^2}\\left(a^3 - \\frac{a^3}{3}\\right) = \\frac{ab^2}{3} \\implies \\bar{y} = \\frac{ab^2 / 3}{\\pi ab / 4} = \\frac{4b}{3\\pi}$$",
                explanation: 'Exact agreement! For a semicircle of radius $a$ ($b=a$), $\\bar{y} = \\frac{4a}{3\\pi}$.',
              },
            ],
            finalAnswer: '$(\\bar{x}, \\bar{y}) = \\left(\\frac{4a}{3\\pi}, \\frac{4b}{3\\pi}\\right)$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Writing $\\int y^2 dx$ instead of $\\frac{1}{2}\\int y^2 dx$ for $\\bar{y}$, or $\\int y^3 dx$ instead of $\\frac{1}{3}\\int y^3 dx$ for $I_x$.',
          correction: 'A vertical strip from $0$ to $y$ has its midpoint at $y/2$ (giving $\\frac{1}{2}y^2$) and its rod MOI about its end is $\\frac{1}{3}L^2$ (giving $\\frac{1}{3}y^3$).',
        },
      ],
    },
  ],
};
