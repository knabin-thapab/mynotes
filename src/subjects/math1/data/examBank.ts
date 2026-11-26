import {ExamBankQuestion} from '../types/textbook';

export const EXAM_ARCHIVE_METADATA = {
  archiveTitle: 'IOE Past Paper Archive Analysis (SH 401: 2067 Ashwin – 2083 Baishakh Back)',
  note: 'All Verified Past Questions below are sourced directly from attached Tribhuvan University IOE Engineering Mathematics I (SH 401) question papers. Because Unit 5 (Three-Dimensional Geometry) and Sections 2.3, 2.6, and 3.4 (Mass-Spring) are newly added or expanded in the 2080 ENSH 101 syllabus, questions for those sections are honestly categorized under Syllabus-Based Important or Predicted.',
};

export const EXAM_BANK_QUESTIONS: ExamBankQuestion[] = [
  // CHAPTER 1 — VERIFIED PAST
  {
    id: 'eb-ch1-leibnitz-coslog',
    chapterId: 1,
    topicCode: '1.1',
    topicName: "Higher Derivatives & Leibnitz's Theorem",
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2082 Baishakh (Back) / 2079 Bhadra / 2076 Chaitra',
    marks: '5 Marks',
    questionLatex:
      'If $y = a\\cos(\\ln x) + b\\sin(\\ln x)$, prove that $x^2 y_{n+2} + (2n+1)x y_{n+1} + (n^2 + 1)y_n = 0$.',
    solution: {
      originalQuestion:
        'If $y = a\\cos(\\ln x) + b\\sin(\\ln x)$, prove that $x^2 y_{n+2} + (2n+1)x y_{n+1} + (n^2 + 1)y_n = 0$.',
      whatIsAsked: 'Form a 2nd-order ODE from $y$ and differentiate $n$ times using Leibnitz\'s theorem.',
      conceptIdentified: "Successive differentiation and Leibnitz's Theorem.",
      formulaSelected: "$(uv)_n = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2}u_{n-2}v_2$",
      whyFormulaFits: 'Eliminating $\\cos(\\ln x)$ and $\\sin(\\ln x)$ gives a linear Cauchy ODE with polynomial coefficients $x^2, x$.',
      givenData: ['$y = a\\cos(\\ln x) + b\\sin(\\ln x)$'],
      requiredResult: 'Prove $x^2 y_{n+2} + (2n+1)x y_{n+1} + (n^2 + 1)y_n = 0$.',
      steps: [
        {
          title: 'Differentiate Once & Clear $x$',
          math: "$$y_1 = \\frac{-a\\sin(\\ln x) + b\\cos(\\ln x)}{x} \\implies x y_1 = -a\\sin(\\ln x) + b\\cos(\\ln x)$$",
          explanation: 'Multiply by $x$ before differentiating again.',
        },
        {
          title: 'Differentiate a Second Time',
          math: "$$x y_2 + y_1 = \\frac{-a\\cos(\\ln x) - b\\sin(\\ln x)}{x} = -\\frac{y}{x} \\implies x^2 y_2 + x y_1 + y = 0$$",
          explanation: 'Multiply through by $x$ and replace $a\\cos(\\ln x)+b\\sin(\\ln x)$ with $y$.',
        },
        {
          title: "Apply Leibnitz's Theorem $n$ Times",
          math:
            "$$[x^2 y_{n+2} + 2nx y_{n+1} + n(n-1)y_n] + [x y_{n+1} + n y_n] + y_n = 0$$",
          explanation: 'Combine coefficients of $y_{n+1}$ ($2n+1$) and $y_n$ ($n^2 - n + n + 1 = n^2 + 1$).',
        },
      ],
      finalAnswer: '$x^2 y_{n+2} + (2n+1)x y_{n+1} + (n^2 + 1)y_n = 0$ (Proved).',
    },
  },
  {
    id: 'eb-ch1-lhop-tanx',
    chapterId: 1,
    topicCode: '1.2',
    topicName: "Indeterminate Forms & L-Hospital's Rule",
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2081 Baishakh (Back) / 2074 Ashwin / 2070 Ashad',
    marks: '5 Marks',
    questionLatex: 'Evaluate $\\lim_{x\\to 0} \\left(\\frac{\\tan x}{x}\\right)^{1/x^2}$.',
    solution: {
      originalQuestion: 'Evaluate $\\lim_{x\\to 0} \\left(\\frac{\\tan x}{x}\\right)^{1/x^2}$.',
      whatIsAsked: 'Evaluate the $1^\\infty$ indeterminate limit as $x \\to 0$.',
      conceptIdentified: "Logarithmic reduction + L-Hospital's Rule.",
      formulaSelected: '$\\ln L = \\lim_{x\\to 0} \\frac{\\ln(\\tan x / x)}{x^2}$, $L = e^{\\ln L}$',
      whyFormulaFits: 'Since $\\frac{\\tan x}{x} \\to 1$ and $\\frac{1}{x^2} \\to \\infty$, the form is $1^\\infty$.',
      givenData: ['$L = \\lim_{x\\to 0}(\\frac{\\tan x}{x})^{1/x^2}$'],
      requiredResult: 'Exact limit $L$.',
      steps: [
        {
          title: 'Take $\\ln$ on Both Sides',
          math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\ln(\\tan x) - \\ln x}{x^2} \\quad \\left(\\frac{0}{0}\\right)$$",
          explanation: 'Apply L\'Hospital once.',
        },
        {
          title: 'Differentiate Top & Bottom',
          math:
            "$$\\ln L = \\lim_{x\\to 0} \\frac{\\frac{\\sec^2 x}{\\tan x} - \\frac{1}{x}}{2x} = \\lim_{x\\to 0} \\frac{x - \\sin x\\cos x}{2x^2\\sin x\\cos x}$$",
          explanation: 'Use $\\frac{\\sec^2 x}{\\tan x} = \\frac{1}{\\sin x\\cos x}$ and combine fractions.',
        },
        {
          title: 'Replace $\\frac{\\sin x\\cos x}{x} \\to 1$ and Differentiate',
          math:
            "$$\\ln L = \\lim_{x\\to 0} \\frac{x - \\frac{1}{2}\\sin 2x}{2x^3} = \\lim_{x\\to 0} \\frac{1 - \\cos 2x}{6x^2} = \\lim_{x\\to 0} \\frac{2\\sin^2 x}{6x^2} = \\frac{1}{3}$$",
          explanation: 'Using $1 - \\cos 2x = 2\\sin^2 x$ saves an extra derivative!',
        },
      ],
      finalAnswer: '$e^{1/3}$',
      examShortcut: 'Shortcut check: $\\frac{\\tan x}{x} = 1 + \\frac{x^2}{3} + \\dots$, so $e^{\\lim \\frac{1}{x^2}(\\frac{x^2}{3})} = e^{1/3}$!',
    },
  },
  {
    id: 'eb-ch1-asymptote-cubic',
    chapterId: 1,
    topicCode: '1.4',
    topicName: 'Asymptotes to Cartesian Curves',
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2074 Ashwin / 2073 Shrawan / 2071 Chaitra',
    marks: '5 Marks',
    questionLatex: 'Find all asymptotes of the curve $y^3 + 2x y^2 + x^2 y - y + 1 = 0$.',
    solution: {
      originalQuestion: 'Find all asymptotes of the curve $y^3 + 2x y^2 + x^2 y - y + 1 = 0$.',
      whatIsAsked: 'Find horizontal, vertical, and oblique asymptotes of this cubic curve.',
      conceptIdentified: 'Parallel asymptotes + repeated-slope oblique asymptotes.',
      formulaSelected: '$\\phi_3(m) = 0$ and $\\frac{c^2}{2}\\phi_3\'\'(m) + c\\phi_2\'(m) + \\phi_1(m) = 0$',
      whyFormulaFits: 'Degree-3 terms factor as $y(x+y)^2$, giving $m=0$ and repeated $m=-1$.',
      givenData: ['$y^3 + 2xy^2 + x^2 y - y + 1 = 0$'],
      requiredResult: 'All 3 asymptotes.',
      steps: [
        {
          title: 'Asymptote Parallel to x-axis (Highest power of $x$ is $x^2$)',
          math: "$$\\text{Coefficient of } x^2: \\; y = 0$$",
          explanation: 'Horizontal asymptote $y = 0$ found in one step!',
        },
        {
          title: 'Check Oblique Asymptotes ($\\phi_3(m) = 0$)',
          math: "$$\\phi_3(m) = m^3 + 2m^2 + m = m(m+1)^2 = 0 \\implies m = 0, \\; -1, \\; -1$$",
          explanation: 'Note $m=0$ gives $y=0$ (already found). Now handle repeated root $m = -1$ ($\\phi_2 \\equiv 0, \\phi_1(m) = -m$).',
        },
        {
          title: 'Find $c$ for Repeated Slope $m = -1$',
          math:
            "$$\\phi_3'(m) = 3m^2 + 4m + 1, \\; \\phi_3''(m) = 6m + 4 \\implies \\phi_3''(-1) = -2; \\quad \\frac{c^2}{2}(-2) + 0 + (-(-1)) = 0$$",
          explanation: 'Solving $-c^2 + 1 = 0$ gives $c = \\pm 1$.',
        },
      ],
      finalAnswer: '$y = 0$, $x + y = 1$, and $x + y = -1$.',
    },
  },
  // CHAPTER 2 — VERIFIED PAST + SYLLABUS IMPORTANT
  {
    id: 'eb-ch2-duis-cosalpha',
    chapterId: 2,
    topicCode: '2.2',
    topicName: 'Differentiation Under Integral Sign',
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2081 Bhadra (Back)',
    marks: '5 Marks',
    questionLatex:
      'Prove that $\\int_0^{\\pi/2} \\frac{\\ln(1 + \\cos\\alpha\\cos x)}{\\cos x}\\,dx = \\frac{1}{2}\\left(\\frac{\\pi^2}{4} - \\alpha^2\\right)$ ($|\\alpha| < \\pi$).',
    solution: {
      originalQuestion:
        'Prove that $\\int_0^{\\pi/2} \\frac{\\ln(1 + \\cos\\alpha\\cos x)}{\\cos x}\\,dx = \\frac{1}{2}\\left(\\frac{\\pi^2}{4} - \\alpha^2\\right)$.',
      whatIsAsked: 'Evaluate the parametric integral using DUIS w.r.t. $\\alpha$.',
      conceptIdentified: 'Differentiation under the integral sign + Weierstrass substitution $t = \\tan(x/2)$.',
      formulaSelected: "$I'(\\alpha) = \\int_0^{\\pi/2} \\frac{\\partial}{\\partial\\alpha}\\left(\\frac{\\ln(1+\\cos\\alpha\\cos x)}{\\cos x}\\right)dx$",
      whyFormulaFits: 'Differentiating w.r.t. $\\alpha$ cancels $\\cos x$ in the denominator!',
      givenData: ['$I(\\alpha) = \\int_0^{\\pi/2} \\frac{\\ln(1+\\cos\\alpha\\cos x)}{\\cos x}\\,dx$, with $I(\\pi/2) = 0$'],
      requiredResult: 'Prove $I(\\alpha) = \\frac{1}{2}(\\frac{\\pi^2}{4} - \\alpha^2)$.',
      steps: [
        {
          title: 'Differentiate w.r.t. $\\alpha$',
          math: "$$I'(\\alpha) = \\int_0^{\\pi/2} \\frac{-\\sin\\alpha}{1 + \\cos\\alpha\\cos x}\\,dx$$",
          explanation: 'Notice $\\cos x$ cancels cleanly!',
        },
        {
          title: 'Substitute $t = \\tan(x/2)$ ($\\cos x = \\frac{1-t^2}{1+t^2}, dx = \\frac{2dt}{1+t^2}$)',
          math:
            "$$I'(\\alpha) = -\\sin\\alpha \\int_0^1 \\frac{2\\,dt}{(1+t^2) + \\cos\\alpha(1-t^2)} = -2\\sin\\alpha \\int_0^1 \\frac{dt}{(1+\\cos\\alpha) + (1-\\cos\\alpha)t^2}$$",
          explanation: 'Use $1+\\cos\\alpha = 2\\cos^2(\\alpha/2)$ and $1-\\cos\\alpha = 2\\sin^2(\\alpha/2)$.',
        },
        {
          title: 'Integrate to Simplify $I\'(\\alpha)$',
          math:
            "$$I'(\\alpha) = -\\frac{2\\sin(\\alpha/2)\\cos(\\alpha/2)}{\\sin^2(\\alpha/2)} \\int_0^1 \\frac{dt}{t^2 + \\cot^2(\\alpha/2)} = -2\\left[\\tan^{-1}\\left(t\\tan\\frac{\\alpha}{2}\\right)\\right]_0^1 = -\\alpha$$",
          explanation: 'For $0 \\le \\alpha < \\pi$, $\\tan^{-1}(\\tan(\\alpha/2)) = \\alpha/2$, so $I\'(\\alpha) = -\\alpha$!',
        },
        {
          title: 'Integrate w.r.t. $\\alpha$ Using $I(\\pi/2) = 0$',
          math: "$$I(\\alpha) = -\\frac{\\alpha^2}{2} + C; \\quad I(\\pi/2) = 0 \\implies C = \\frac{\\pi^2}{8} \\implies I(\\alpha) = \\frac{1}{2}\\left(\\frac{\\pi^2}{4} - \\alpha^2\\right)$$",
          explanation: 'Because $\\cos(\\pi/2) = 0 \\implies \\ln(1+0)=0$.',
        },
      ],
      finalAnswer: '$I(\\alpha) = \\frac{1}{2}\\left(\\frac{\\pi^2}{4} - \\alpha^2\\right)$ (Proved).',
    },
  },
  {
    id: 'eb-ch2-cycloid-surface',
    chapterId: 2,
    topicCode: '2.5',
    topicName: 'Volume & Surface Area of Revolution',
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2083 Baishakh / 2082 Shrawan / 2075 Chaitra / 2071 Chaitra',
    marks: '5 Marks',
    questionLatex:
      'Find the surface area generated by revolving one arch of the cycloid $x = a(\\theta + \\sin\\theta), \\; y = a(1 + \\cos\\theta)$ about the x-axis (for $-\\pi \\le \\theta \\le \\pi$).',
    solution: {
      originalQuestion:
        'Find the surface area of the solid generated by revolving the cycloid $x = a(\\theta + \\sin\\theta), \\; y = a(1 + \\cos\\theta)$ about the x-axis.',
      whatIsAsked: 'Compute the surface of revolution for one arch ($\\theta \\in [-\\pi, \\pi]$).',
      conceptIdentified: 'Parametric surface area of revolution.',
      formulaSelected: '$S = \\int_{-\\pi}^\\pi 2\\pi y \\sqrt{(x\')^2 + (y\')^2}\\,d\\theta$',
      whyFormulaFits: 'Cycloid is symmetric around $\\theta = 0$ ($x=0$), so double the integral from $0$ to $\\pi$.',
      givenData: ['$x = a(\\theta + \\sin\\theta)$', '$y = a(1 + \\cos\\theta)$'],
      requiredResult: 'Surface area $S$.',
      steps: [
        {
          title: 'Compute $ds = \\sqrt{(x\')^2 + (y\')^2}\\,d\\theta$',
          math:
            "$$x' = a(1+\\cos\\theta), \\; y' = -a\\sin\\theta \\implies ds = a\\sqrt{2(1+\\cos\\theta)}\\,d\\theta = 2a\\cos\\left(\\frac{\\theta}{2}\\right)d\\theta$$",
          explanation: 'Using $1 + \\cos\\theta = 2\\cos^2(\\theta/2)$ ($\\cos(\\theta/2) \\ge 0$ on $[0, \\pi]$).',
        },
        {
          title: 'Set Up Surface Integral ($y = 2a\\cos^2(\\theta/2)$)',
          math:
            "$$S = 2\\int_0^\\pi 2\\pi \\left(2a\\cos^2\\frac{\\theta}{2}\\right)\\left(2a\\cos\\frac{\\theta}{2}\\right)d\\theta = 16\\pi a^2 \\int_0^\\pi \\cos^3\\left(\\frac{\\theta}{2}\\right)d\\theta$$",
          explanation: 'Let $u = \\theta/2 \\implies d\\theta = 2\\,du$, $u: 0 \\to \\pi/2$.',
        },
        {
          title: 'Evaluate $\\int_0^{\\pi/2} \\cos^3 u\\,du$',
          math: "$$S = 32\\pi a^2 \\int_0^{\\pi/2} \\cos^3 u\\,du = 32\\pi a^2 \\cdot \\frac{2}{3} = \\frac{64}{3}\\pi a^2$$",
          explanation: 'Recall Wallis formula $\\int_0^{\\pi/2}\\cos^3 u\\,du = \\frac{2}{3}$.',
        },
      ],
      finalAnswer: '$\\frac{64}{3}\\pi a^2$ sq. units',
    },
  },
  {
    id: 'eb-ch2-moi-parabola',
    chapterId: 2,
    topicCode: '2.6',
    topicName: 'Centroid & Moment of Inertia (New 2080 Explicit)',
    category: 'syllabus-important',
    priority: 'Essential',
    source: 'Syllabus-Based Important (ENSH 101 Section 2.6)',
    marks: '5 Marks',
    questionLatex:
      'Find the moment of inertia $I_y$ of the plane lamina of uniform mass $M$ bounded by $y = 4 - x^2$ and the x-axis about the y-axis.',
    solution: {
      originalQuestion:
        'Find the moment of inertia $I_y$ of a uniform lamina of mass $M$ bounded by $y = 4 - x^2$ and $y = 0$, about the y-axis.',
      whatIsAsked: 'Calculate area $A$, mass density $\\rho = M/A$, and $I_y = \\rho \\int_{-2}^2 x^2 y\\,dx$.',
      conceptIdentified: 'Moment of inertia under area of curve (ENSH 101 Section 2.6).',
      formulaSelected: '$I_y = \\frac{M}{A}\\int_{-2}^2 x^2 y\\,dx$',
      whyFormulaFits: 'Every vertical strip at position $x$ sits at perpendicular distance $|x|$ from the y-axis.',
      givenData: ['$y = 4 - x^2$ meets $y=0$ at $x = \\pm 2$', 'Total mass $= M$'],
      requiredResult: '$I_y$ in terms of $M$.',
      steps: [
        {
          title: 'Find Area $A$ by Symmetry',
          math: "$$A = 2\\int_0^2 (4 - x^2)\\,dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$$",
          explanation: 'So uniform density $\\rho = \\frac{M}{A} = \\frac{3M}{32}$.',
        },
        {
          title: 'Compute Second Moment of Area About y-axis',
          math:
            "$$I_{y,\\text{area}} = 2\\int_0^2 x^2(4 - x^2)\\,dx = 2\\left[\\frac{4x^3}{3} - \\frac{x^5}{5}\\right]_0^2 = 2\\left(\\frac{32}{3} - \\frac{32}{5}\\right) = \\frac{128}{15}$$",
          explanation: 'Even integrand allows doubling $\\int_0^2$.',
        },
        {
          title: 'Multiply by $\\rho = M/A$',
          math: "$$I_y = \\frac{3M}{32} \\cdot \\frac{128}{15} = \\frac{4}{5}M$$",
          explanation: 'Notice $\\frac{128}{32} = 4$ and $\\frac{3}{15} = \\frac{1}{5}$.',
        },
      ],
      finalAnswer: '$I_y = \\frac{4}{5}M$ (Radius of gyration $k_y = \\frac{2}{\\sqrt{5}}$).',
    },
  },
  // CHAPTER 3 — VERIFIED PAST & SYLLABUS IMPORTANT
  {
    id: 'eb-ch3-bernoulli-2082',
    chapterId: 3,
    topicCode: '3.2',
    topicName: "Linear & Bernoulli's Differential Equations",
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2082 Shrawan / 2081 Bhadra / 2075 Chaitra',
    marks: '5 Marks',
    questionLatex: 'Solve $\\frac{dy}{dx} + x\\sin 2y = x^3 \\cos^2 y$.',
    solution: {
      originalQuestion: 'Solve $\\frac{dy}{dx} + x\\sin 2y = x^3 \\cos^2 y$.',
      whatIsAsked: 'Reduce this Bernoulli-type trig ODE to linear form and solve.',
      conceptIdentified: 'Linearization by dividing by $\\cos^2 y$ and letting $v = \\tan y$.',
      formulaSelected: '$v = \\tan y \\implies \\frac{dv}{dx} = \\sec^2 y \\frac{dy}{dx}$',
      whyFormulaFits: '$\\sin 2y / \\cos^2 y = 2\\tan y$ converts the middle term into $2xv$.',
      givenData: ['$\\frac{dy}{dx} + 2x\\sin y\\cos y = x^3\\cos^2 y$'],
      requiredResult: 'General solution.',
      steps: [
        {
          title: 'Divide by $\\cos^2 y$ and Substitute $v = \\tan y$',
          math: "$$\\sec^2 y\\frac{dy}{dx} + 2x\\tan y = x^3 \\implies \\frac{dv}{dx} + 2x\\,v = x^3$$",
          explanation: 'Linear ODE in $v$ with $P(x) = 2x$ and $Q(x) = x^3$.',
        },
        {
          title: 'Find I.F. and Integrate by Substitution $t = x^2$',
          math:
            "$$\\text{I.F.} = e^{\\int 2x\\,dx} = e^{x^2} \\implies v\\,e^{x^2} = \\int x^3 e^{x^2}dx = \\frac{1}{2}\\int t e^t dt = \\frac{1}{2}(t - 1)e^t + C$$",
          explanation: 'Let $t = x^2 \\implies dt = 2x\\,dx$, so $x^3 dx = \\frac{1}{2}t\\,dt$.',
        },
      ],
      finalAnswer: '$\\tan y = \\frac{1}{2}(x^2 - 1) + C e^{-x^2}$',
    },
  },
  {
    id: 'eb-ch3-2ndorder-2082',
    chapterId: 3,
    topicCode: '3.4',
    topicName: '2nd-Order Linear ODEs',
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2082 Shrawan / 2075 Chaitra / 2071 Shawan',
    marks: '5 Marks',
    questionLatex: 'Solve $(D^2 - 2D + 1)y = x^2 e^{3x}$.',
    solution: {
      originalQuestion: 'Solve $(D^2 - 2D + 1)y = x^2 e^{3x}$.',
      whatIsAsked: 'Find $y_c$ and $y_p$ for this repeated-root linear ODE.',
      conceptIdentified: 'Repeated auxiliary roots + $e^{ax}V(x)$ shift rule.',
      formulaSelected: '$\\frac{1}{f(D)}e^{ax}V(x) = e^{ax}\\frac{1}{f(D+a)}V(x)$',
      whyFormulaFits: 'RHS is $e^{3x}$ times polynomial $x^2$.',
      givenData: ['$(D - 1)^2 y = x^2 e^{3x}$'],
      requiredResult: 'General solution $y(x)$.',
      steps: [
        {
          title: 'Find $y_c$',
          math: "$$(m - 1)^2 = 0 \\implies m = 1, 1 \\implies y_c = (c_1 + c_2 x)e^x$$",
          explanation: 'Repeated real root $m=1$.',
        },
        {
          title: 'Apply Shift Rule $D \\to D + 3$',
          math:
            "$$y_p = e^{3x}\\frac{1}{(D + 3 - 1)^2}x^2 = e^{3x}\\frac{1}{(D + 2)^2}x^2 = \\frac{e^{3x}}{4}\\left(1 + \\frac{D}{2}\\right)^{-2}x^2$$",
          explanation: 'Factor out $2^2 = 4$ so binomial series starts with $1$.',
        },
        {
          title: 'Expand $(1 + u)^{-2} = 1 - 2u + 3u^2 - \\dots$ up to $D^2$',
          math:
            "$$y_p = \\frac{e^{3x}}{4}\\left(1 - D + \\frac{3}{4}D^2\\right)x^2 = \\frac{e^{3x}}{4}\\left(x^2 - 2x + \\frac{3}{2}\\right)$$",
          explanation: 'Note $D(x^2)=2x$ and $D^2(x^2)=2$, so $\\frac{3}{4}(2) = \\frac{3}{2}$.',
        },
      ],
      finalAnswer: '$y = (c_1 + c_2 x)e^x + \\frac{e^{3x}}{4}\\left(x^2 - 2x + \\frac{3}{2}\\right)$',
    },
  },
  // CHAPTER 4 — VERIFIED PAST
  {
    id: 'eb-ch4-hyperbola-2081',
    chapterId: 4,
    topicCode: '4.2',
    topicName: 'Conic Identification & Reduction',
    category: 'verified-past',
    priority: 'High',
    source: 'IOE SH 401 — 2081 Baishakh / 2080 Bhadra / 2074 Ashwin / 2073 Chaitra',
    marks: '5 Marks',
    questionLatex: 'Identify the conic $x^2 + 4xy + y^2 - 2x + 2y - 6 = 0$ and reduce it to standard form.',
    solution: {
      originalQuestion: 'Identify the conic $x^2 + 4xy + y^2 - 2x + 2y - 6 = 0$ and reduce it to standard form.',
      whatIsAsked: 'Classify the conic, find its center, and diagonalize it.',
      conceptIdentified: 'Conic classification + translation to center + $45^\\circ$ rotation.',
      formulaSelected: '$h^2 - ab$, $\\frac{\\partial S}{\\partial x}=\\frac{\\partial S}{\\partial y}=0$, $A+B=a+b, AB=ab-h^2$',
      whyFormulaFits: '$a = b = 1$ means rotation angle is $\\theta = 45^\\circ$.',
      givenData: ['$a=1, h=2, b=1, g=-1, f=1, c=-6$'],
      requiredResult: 'Conic type, center, standard equation.',
      steps: [
        {
          title: 'Check $h^2 - ab$ and $\\Delta$',
          math: "$$h^2 - ab = 4 - 1 = 3 > 0; \\quad \\Delta = 1(1)(-6) + 2(1)(-1)(2) - 1(1) - 1(1) - (-6)(4) = -6 - 4 - 1 - 1 + 24 = 12 \\neq 0$$",
          explanation: 'Hyperbola!',
        },
        {
          title: 'Find Center $(x_0, y_0)$ and $c\'$',
          math:
            "$$2x + 4y - 2 = 0, \\quad 4x + 2y + 2 = 0 \\implies x_0 = -1, \\; y_0 = 1; \\quad c' = (-1)(-1) + (1)(1) - 6 = -4$$",
          explanation: 'Shifted equation: $X^2 + 4XY + Y^2 = 4$.',
        },
        {
          title: 'Rotate by $45^\\circ$',
          math: "$$A + B = 2, \\; AB = 1 - 4 = -3 \\implies A = 3, B = -1 \\implies 3X'^2 - Y'^2 = 4$$",
          explanation: 'Divide by $4$: $\\frac{X\'^2}{4/3} - \\frac{Y\'^2}{4} = 1$.',
        },
      ],
      finalAnswer: 'Hyperbola; Center $(-1, 1)$; Standard form $\\frac{X\'^2}{4/3} - \\frac{Y\'^2}{4} = 1$.',
    },
  },
  // CHAPTER 5 — SYLLABUS IMPORTANT & PREDICTED (NO SH 401 PAST PAPERS EXIST)
  {
    id: 'eb-ch5-sd-pred',
    chapterId: 5,
    topicCode: '5.3',
    topicName: 'Shortest Distance Between Skew Lines',
    category: 'predicted',
    priority: 'Essential',
    source: 'Predicted ENSH 101 Pattern (Unit 5 is brand-new in 2080)',
    marks: '5 Marks',
    questionLatex:
      'Find the shortest distance between the lines $\\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4}$ and $\\frac{x - 2}{3} = \\frac{y - 4}{4} = \\frac{z - 5}{5}$.',
    solution: {
      originalQuestion:
        'Find the shortest distance between $\\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4}$ and $\\frac{x - 2}{3} = \\frac{y - 4}{4} = \\frac{z - 5}{5}$.',
      whatIsAsked: 'Compute the minimum perpendicular distance between two skew lines in 3D.',
      conceptIdentified: 'Shortest distance scalar triple product formula.',
      formulaSelected: '$SD = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{d}_1 \\times \\vec{d}_2)|}{\\|\\vec{d}_1 \\times \\vec{d}_2\\|}$',
      whyFormulaFits: 'Points and direction ratios are given directly in symmetrical form.',
      givenData: ['$\\vec{a}_1 = (1,2,3), \\vec{d}_1 = (2,3,4)$', '$\\vec{a}_2 = (2,4,5), \\vec{d}_2 = (3,4,5)$'],
      requiredResult: 'Exact shortest distance $SD$.',
      steps: [
        {
          title: 'Compute $\\vec{a}_2 - \\vec{a}_1$ and $\\vec{d}_1 \\times \\vec{d}_2$',
          math:
            "$$\\vec{a}_2 - \\vec{a}_1 = (1, 2, 2); \\quad \\vec{d}_1 \\times \\vec{d}_2 = (15-16, \\; 12-10, \\; 8-9) = (-1, 2, -1)$$",
          explanation: 'Magnitude $\\|\\vec{d}_1 \\times \\vec{d}_2\\| = \\sqrt{1 + 4 + 1} = \\sqrt{6}$.',
        },
        {
          title: 'Compute Dot Product and Divide',
          math: "$$SD = \\frac{|1(-1) + 2(2) + 2(-1)|}{\\sqrt{6}} = \\frac{|-1 + 4 - 2|}{\\sqrt{6}} = \\frac{1}{\\sqrt{6}}$$",
          explanation: 'Since $SD \\neq 0$, the lines are skew.',
        },
      ],
      finalAnswer: '$\\frac{1}{\\sqrt{6}}$ units',
    },
  },
  {
    id: 'eb-ch5-sphere-great-circle',
    chapterId: 5,
    topicCode: '5.4',
    topicName: 'Sphere & Plane Section',
    category: 'syllabus-important',
    priority: 'Essential',
    source: 'Syllabus-Based Important (ENSH 101 Section 5.4)',
    marks: '5 Marks',
    questionLatex:
      'Find the equation of the sphere having the circle $x^2 + y^2 + z^2 - 2x - 4y + 2z - 3 = 0, \\; 2x - y + 2z = 1$ as a great circle.',
    solution: {
      originalQuestion:
        'Find the equation of the sphere having the circle $x^2 + y^2 + z^2 - 2x - 4y + 2z - 3 = 0, \\; 2x - y + 2z = 1$ as a great circle.',
      whatIsAsked: 'Find the unique sphere $S + \\lambda P = 0$ whose center lies RIGHT ON the plane $P = 0$.',
      conceptIdentified: 'Family of spheres through a circle + great circle condition.',
      formulaSelected: '$S + \\lambda P = 0$, where center $(-u, -v, -w)$ satisfies $P = 0$',
      whyFormulaFits: 'A great circle is a plane section whose plane passes directly through the center of the sphere!',
      givenData: ['$S: x^2+y^2+z^2-2x-4y+2z-3=0$', '$P: 2x-y+2z-1=0$'],
      requiredResult: 'Equation of the required sphere.',
      steps: [
        {
          title: 'Write Family $S + \\lambda P = 0$',
          math: "$$x^2 + y^2 + z^2 + (-2 + 2\\lambda)x + (-4 - \\lambda)y + (2 + 2\\lambda)z + (-3 - \\lambda) = 0$$",
          explanation: 'Every sphere through the intersection circle has this form.',
        },
        {
          title: 'Find Center in Terms of $\\lambda$',
          math: "$$C = \\left(1 - \\lambda, \\; 2 + \\frac{\\lambda}{2}, \\; -1 - \\lambda\\right)$$",
          explanation: 'Negate half of each coefficient of $x, y, z$.',
        },
        {
          title: 'Plug Center $C$ into Plane $2x - y + 2z - 1 = 0$',
          math:
            "$$2(1 - \\lambda) - \\left(2 + \\frac{\\lambda}{2}\\right) + 2(-1 - \\lambda) - 1 = 0 \\implies -\\frac{9}{2}\\lambda - 3 = 0 \\implies \\lambda = -\\frac{2}{3}$$",
          explanation: 'Substitute $\\lambda = -2/3$ back into $S + \\lambda P = 0$ and multiply by $3$.',
        },
      ],
      finalAnswer: '$3(x^2 + y^2 + z^2) - 10x - 10y + 2z - 7 = 0$',
    },
  },
];
