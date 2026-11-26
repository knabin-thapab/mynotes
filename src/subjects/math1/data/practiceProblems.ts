import {PracticeProblem} from '../types/textbook';

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  // CHAPTER 1
  {
    id: 'prac-ch1-1',
    chapterId: 1,
    topicId: 'ch1-lhospital-indeterminate',
    difficulty: 'Basic',
    title: "L'Hospital's Rule (0/0 Form)",
    question: 'Evaluate $\\lim_{x\\to 0} \\frac{x - \\sin x}{x^3}$.',
    hint: 'Direct substitution gives $0/0$. Differentiate top and bottom three times (or use $\\sin x \\approx x - x^3/6$).',
    steps: [
      {
        title: 'First L-Hospital Application',
        math: "$$\\lim_{x\\to 0} \\frac{1 - \\cos x}{3x^2} \\quad \\left(\\frac{0}{0}\\right)$$",
        explanation: 'Differentiate $x - \\sin x$ and $x^3$ separately.',
      },
      {
        title: 'Second & Third Applications',
        math: "$$\\lim_{x\\to 0} \\frac{\\sin x}{6x} = \\lim_{x\\to 0} \\frac{\\cos x}{6} = \\frac{1}{6}$$",
        explanation: 'Using $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$ finishes immediately.',
      },
    ],
    finalAnswer: '$\\frac{1}{6}$',
  },
  {
    id: 'prac-ch1-2',
    chapterId: 1,
    topicId: 'ch1-mean-value-theorems',
    difficulty: 'Intermediate',
    title: "Lagrange's MVT on Logarithm",
    question: "Find the value of $c$ in Lagrange's Mean Value Theorem for $f(x) = \\ln x$ on $[1, e]$.",
    hint: 'Compute $\\frac{f(e) - f(1)}{e - 1}$ and set it equal to $f\'(c) = 1/c$.',
    steps: [
      {
        title: 'Evaluate Endpoints and Slope',
        math: "$$f(1) = \\ln 1 = 0, \\; f(e) = \\ln e = 1 \\implies \\frac{f(e)-f(1)}{e-1} = \\frac{1}{e - 1}$$",
        explanation: '$\\ln x$ is continuous on $[1,e]$ and differentiable on $(1,e)$.',
      },
      {
        title: 'Solve $f\'(c) = \\frac{1}{e-1}$',
        math: "$$\\frac{1}{c} = \\frac{1}{e - 1} \\implies c = e - 1 \\approx 1.718 \\in (1, e)$$",
        explanation: 'Verified $1 < 1.718 < 2.718$.',
      },
    ],
    finalAnswer: '$c = e - 1$',
  },
  {
    id: 'prac-ch1-3',
    chapterId: 1,
    topicId: 'ch1-differentiability-leibnitz',
    difficulty: 'IOE-Level',
    title: "Leibnitz's Theorem (Verified IOE Pattern)",
    question:
      'If $y^{1/m} + y^{-1/m} = 2x$, prove that $(x^2 - 1)y_{n+2} + (2n+1)x y_{n+1} + (n^2 - m^2)y_n = 0$.',
    hint: 'First solve the quadratic in $y^{1/m}$ to get $y = (x + \\sqrt{x^2-1})^{\\pm m}$, differentiate once, square, differentiate again, then apply Leibnitz.',
    steps: [
      {
        title: 'Solve for $y^{1/m}$ and Differentiate Once',
        math:
          "$$(y^{1/m})^2 - 2x(y^{1/m}) + 1 = 0 \\implies y^{1/m} = x \\pm \\sqrt{x^2 - 1} \\implies y = \\left(x \\pm \\sqrt{x^2-1}\\right)^m$$",
        explanation: 'Differentiating gives $y_1 = \\pm \\frac{m y}{\\sqrt{x^2 - 1}} \\implies (x^2 - 1)y_1^2 = m^2 y^2$.',
      },
      {
        title: 'Differentiate Again & Apply Leibnitz $n$ Times',
        math:
          "$$(x^2 - 1)y_2 + x y_1 - m^2 y = 0 \\xrightarrow{\\text{Leibnitz } n} [(x^2-1)y_{n+2} + 2nx y_{n+1} + n(n-1)y_n] + [x y_{n+1} + n y_n] - m^2 y_n = 0$$",
        explanation: 'Combine $2n+1$ and $n^2 - n + n - m^2 = n^2 - m^2$.',
      },
    ],
    finalAnswer: '$(x^2 - 1)y_{n+2} + (2n+1)x y_{n+1} + (n^2 - m^2)y_n = 0$ (Proved).',
  },
  // CHAPTER 2
  {
    id: 'prac-ch2-1',
    chapterId: 2,
    topicId: 'ch2-beta-gamma',
    difficulty: 'Basic',
    title: 'Gamma Function Evaluation',
    question: 'Evaluate $\\int_0^\\infty x^4 e^{-x}\\,dx$ and $\\int_0^{\\pi/2} \\sin^5\\theta\\cos^3\\theta\\,d\\theta$.',
    hint: 'Recall $\\Gamma(n) = \\int_0^\\infty x^{n-1}e^{-x}dx = (n-1)!$ and $\\int_0^{\\pi/2}\\sin^p\\theta\\cos^q\\theta d\\theta = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}$.',
    steps: [
      {
        title: 'Evaluate First Integral',
        math: "$$\\int_0^\\infty x^{5-1}e^{-x}dx = \\Gamma(5) = 4! = 24$$",
        explanation: 'Match exponent $4 = n - 1 \\implies n = 5$.',
      },
      {
        title: 'Evaluate Second Integral ($p=5, q=3$)',
        math: "$$\\frac{\\Gamma(3)\\Gamma(2)}{2\\Gamma(5)} = \\frac{2! \\cdot 1!}{2 \\cdot 4!} = \\frac{2}{48} = \\frac{1}{24}$$",
        explanation: 'All Gamma arguments are clean integers!',
      },
    ],
    finalAnswer: 'First $= 24$; Second $= \\frac{1}{24}$.',
  },
  {
    id: 'prac-ch2-2',
    chapterId: 2,
    topicId: 'ch2-improper-integrals',
    difficulty: 'Intermediate',
    title: 'Improper Integral Convergence',
    question: 'Determine whether $\\int_0^1 \\frac{dx}{\\sqrt{1 - x^2}}$ converges, and find its value if it does.',
    hint: 'The integrand blows up at the upper endpoint $x = 1$. Replace $1$ by $t \\to 1^-$.',
    steps: [
      {
        title: 'Set Up Limit at $x \\to 1^-$',
        math: "$$\\lim_{t\\to 1^-}\\int_0^t \\frac{dx}{\\sqrt{1 - x^2}} = \\lim_{t\\to 1^-}\\big[\\sin^{-1}x\\big]_0^t$$",
        explanation: 'Standard antiderivative of $\\frac{1}{\\sqrt{1-x^2}}$ is $\\sin^{-1}x$.',
      },
      {
        title: 'Evaluate Limit',
        math: "$$\\lim_{t\\to 1^-} (\\sin^{-1} t - 0) = \\frac{\\pi}{2}$$",
        explanation: 'Limit is finite.',
      },
    ],
    finalAnswer: 'Converges to $\\frac{\\pi}{2}$.',
  },
  {
    id: 'prac-ch2-3',
    chapterId: 2,
    topicId: 'ch2-centroid-moment-inertia',
    difficulty: 'IOE-Level',
    title: 'Centroid Between Parabola & Line',
    question: 'Find the centroid $(\\bar{x}, \\bar{y})$ of the area enclosed by $y = x^2$ and $y = x$.',
    hint: 'Intersection points are $(0,0)$ and $(1,1)$. Remember for two curves $y_{\\text{top}} = x, y_{\\text{bot}} = x^2$, $\\bar{y} = \\frac{\\frac{1}{2}\\int_0^1 (y_{\\text{top}}^2 - y_{\\text{bot}}^2)dx}{A}$.',
    steps: [
      {
        title: 'Find Area $A$',
        math: "$$A = \\int_0^1 (x - x^2)\\,dx = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$$",
        explanation: '$x \\ge x^2$ on $[0, 1]$.',
      },
      {
        title: 'Compute $\\bar{x}$ and $\\bar{y}$',
        math:
          "$$\\bar{x} = 6\\int_0^1 x(x - x^2)\\,dx = 6\\left(\\frac{1}{3} - \\frac{1}{4}\\right) = \\frac{1}{2}; \\quad \\bar{y} = 6\\cdot\\frac{1}{2}\\int_0^1 (x^2 - x^4)\\,dx = 3\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2}{5}$$",
        explanation: 'Always use $\\frac{y_{\\text{top}} + y_{\\text{bot}}}{2}\\cdot(y_{\\text{top}} - y_{\\text{bot}}) = \\frac{1}{2}(y_{\\text{top}}^2 - y_{\\text{bot}}^2)$!',
      },
    ],
    finalAnswer: '$(\\bar{x}, \\bar{y}) = \\left(\\frac{1}{2}, \\frac{2}{5}\\right)$',
  },
  // CHAPTER 3
  {
    id: 'prac-ch3-1',
    chapterId: 3,
    topicId: 'ch3-order-degree-homogeneous',
    difficulty: 'Basic',
    title: 'Variable Separation',
    question: 'Solve $\\sec^2 x\\tan y\\,dx + \\sec^2 y\\tan x\\,dy = 0$.',
    hint: 'Divide both sides by $\\tan x \\tan y$ to separate $x$ and $y$.',
    steps: [
      {
        title: 'Separate Variables',
        math: "$$\\frac{\\sec^2 x}{\\tan x}\\,dx + \\frac{\\sec^2 y}{\\tan y}\\,dy = 0$$",
        explanation: 'Numerator is exact derivative of denominator!',
      },
      {
        title: 'Integrate',
        math: "$$\\ln|\\tan x| + \\ln|\\tan y| = \\ln C \\implies \\tan x\\tan y = C$$",
        explanation: 'Combine logarithms.',
      },
    ],
    finalAnswer: '$\\tan x\\tan y = C$',
  },
  {
    id: 'prac-ch3-2',
    chapterId: 3,
    topicId: 'ch3-higher-degree-clairaut',
    difficulty: 'Intermediate',
    title: "Clairaut's Equation (General & Singular)",
    question: 'Solve $y = px + \\sqrt{a^2 p^2 + b^2}$.',
    hint: 'Directly in Clairaut form! Differentiate w.r.t. $x$ and eliminate $p$ between the two equations for the singular ellipse.',
    steps: [
      {
        title: 'General Solution',
        math: "$$y = C x + \\sqrt{a^2 C^2 + b^2}$$",
        explanation: 'From $\\frac{dp}{dx} = 0 \\implies p = C$.',
      },
      {
        title: 'Singular Solution',
        math:
          "$$x + \\frac{a^2 p}{\\sqrt{a^2 p^2 + b^2}} = 0 \\implies p = \\frac{-b x}{a\\sqrt{a^2 - x^2}} \\implies \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$$",
        explanation: 'The envelope of tangents is the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
      },
    ],
    finalAnswer: 'General: $y = Cx + \\sqrt{a^2 C^2 + b^2}$; Singular: $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
  },
  {
    id: 'prac-ch3-3',
    chapterId: 3,
    topicId: 'ch3-second-order-cauchy-spring',
    difficulty: 'IOE-Level',
    title: "Cauchy's 2nd-Order ODE",
    question: 'Solve $x^2 y\'\' + 4 x y\' + 2 y = e^x$.',
    hint: 'Note the RHS is $e^x$ (i.e. $e^{e^z}$)! Either substitute $x = e^z$ or notice $(x^2 y)\'\' = e^x$ directly!',
    steps: [
      {
        title: 'Transform via $x = e^z$ ($\\theta = d/dz$)',
        math: "$$[\\theta(\\theta - 1) + 4\\theta + 2]y = e^{e^z} \\implies (\\theta^2 + 3\\theta + 2)y = e^{e^z}$$",
        explanation: 'Roots of $m^2+3m+2=0$ are $m=-1, -2 \\implies y_c = c_1 x^{-1} + c_2 x^{-2}$.',
      },
      {
        title: 'Solve $y_p$ via Partial Fractions $\\frac{1}{\\theta+1} - \\frac{1}{\\theta+2}$',
        math:
          "$$\\frac{1}{\\theta+1}e^{e^z} = e^{-z}\\int e^z e^{e^z}dz = \\frac{e^x}{x}; \\quad \\frac{1}{\\theta+2}e^{e^z} = e^{-2z}\\int e^{2z}e^{e^z}dz = \\frac{(x-1)e^x}{x^2}$$",
        explanation: 'Subtracting gives $y_p = \\frac{e^x}{x} - \\frac{(x-1)e^x}{x^2} = \\frac{e^x}{x^2}$!',
      },
    ],
    finalAnswer: '$y = \\frac{c_1}{x} + \\frac{c_2}{x^2} + \\frac{e^x}{x^2}$',
  },
  // CHAPTER 4
  {
    id: 'prac-ch4-1',
    chapterId: 4,
    topicId: 'ch4-translation-rotation',
    difficulty: 'Basic',
    title: 'Translation of Origin',
    question: 'Transform the equation $x^2 + y^2 - 4x + 6y - 3 = 0$ by translating the origin to $(2, -3)$.',
    hint: 'Substitute $x = X + 2$ and $y = Y - 3$.',
    steps: [
      {
        title: 'Substitute $x = X+2, y = Y-3$',
        math: "$$(X+2)^2 + (Y-3)^2 - 4(X+2) + 6(Y-3) - 3 = 0$$",
        explanation: 'Expand and collect terms.',
      },
      {
        title: 'Simplify',
        math: "$$X^2 + 4X + 4 + Y^2 - 6Y + 9 - 4X - 8 + 6Y - 18 - 3 = 0 \\implies X^2 + Y^2 = 16$$",
        explanation: 'Linear terms vanish, revealing a circle of radius $4$ centered at $(2, -3)$.',
      },
    ],
    finalAnswer: '$X^2 + Y^2 = 16$',
  },
  {
    id: 'prac-ch4-2',
    chapterId: 4,
    topicId: 'ch4-conics-cartesian-polar',
    difficulty: 'IOE-Level',
    title: 'Polar Conic Analysis',
    question: 'Identify the conic $r = \\frac{12}{3 + 2\\cos\\theta}$ and find its semi-major axis $a$ and semi-minor axis $b$.',
    hint: 'Divide by $3$ to get $l = 4, e = 2/3$. Vertices occur at $\\theta = 0$ and $\\theta = \\pi$, and major axis $2a = r(0) + r(\\pi)$.',
    steps: [
      {
        title: 'Normalize to $\\frac{l}{r} = 1 + e\\cos\\theta$',
        math: "$$r = \\frac{4}{1 + \\frac{2}{3}\\cos\\theta} \\implies l = 4, \\; e = \\frac{2}{3} < 1 \\;(\\text{Ellipse})$$",
        explanation: 'Compute vertices: $r(0) = \\frac{12}{5}$, $r(\\pi) = 12$.',
      },
      {
        title: 'Find Semi-Axes $a, b$',
        math:
          "$$2a = \\frac{12}{5} + 12 = \\frac{72}{5} \\implies a = \\frac{36}{5}; \\quad b = a\\sqrt{1 - e^2} = \\frac{36}{5}\\sqrt{1 - \\frac{4}{9}} = \\frac{12\\sqrt{5}}{5}$$",
        explanation: 'Notice check: $l = b^2/a = \\frac{720/25}{36/5} = 4$. Exact!',
      },
    ],
    finalAnswer: 'Ellipse; $e = \\frac{2}{3}$; $a = \\frac{36}{5}$; $b = \\frac{12}{\\sqrt{5}}$.',
  },
  // CHAPTER 5
  {
    id: 'prac-ch5-1',
    chapterId: 5,
    topicId: 'ch5-sphere',
    difficulty: 'Basic',
    title: 'Center & Radius of Sphere',
    question: 'Find the center and radius of the sphere $2x^2 + 2y^2 + 2z^2 - 4x + 8y - 12z + 10 = 0$.',
    hint: 'Divide the entire equation by $2$ FIRST!',
    steps: [
      {
        title: 'Normalize Coefficients of $x^2, y^2, z^2$ to $1$',
        math: "$$x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0$$",
        explanation: 'Now $2u = -2, 2v = 4, 2w = -6, d = 5 \\implies u=-1, v=2, w=-3$.',
      },
      {
        title: 'Read Center and Radius',
        math: "$$C = (1, -2, 3), \\qquad R = \\sqrt{1^2 + (-2)^2 + 3^2 - 5} = \\sqrt{9} = 3$$",
        explanation: 'Always negate $(u,v,w)$ for center.',
      },
    ],
    finalAnswer: 'Center $(1, -2, 3)$, Radius $R = 3$.',
  },
  {
    id: 'prac-ch5-2',
    chapterId: 5,
    topicId: 'ch5-coplanar-lines',
    difficulty: 'Intermediate',
    title: 'Coplanar Lines Check',
    question:
      'Test whether the lines $\\frac{x - 1}{2} = \\frac{y + 1}{3} = \\frac{z - 1}{4}$ and $\\frac{x - 3}{1} = \\frac{y - 2}{2} = \\frac{z}{1}$ are coplanar.',
    hint: 'Evaluate the $3 \\times 3$ determinant with top row $(x_2-x_1, y_2-y_1, z_2-z_1) = (2, 3, -1)$.',
    steps: [
      {
        title: 'Form Determinant',
        math:
          "$$\\Delta = \\begin{vmatrix} 3-1 & 2-(-1) & 0-1 \\\\ 2 & 3 & 4 \\\\ 1 & 2 & 1 \\end{vmatrix} = \\begin{vmatrix} 2 & 3 & -1 \\\\ 2 & 3 & 4 \\\\ 1 & 2 & 1 \\end{vmatrix}$$",
        explanation: 'Expand along row 1.',
      },
      {
        title: 'Evaluate',
        math: "$$2(3 - 8) - 3(2 - 4) - 1(4 - 3) = -10 + 6 - 1 = -5 \\neq 0$$",
        explanation: 'Non-zero determinant means the lines do NOT lie in the same plane.',
      },
    ],
    finalAnswer: 'Not coplanar (the two lines are skew).',
  },
  {
    id: 'prac-ch5-3',
    chapterId: 5,
    topicId: 'ch5-cone-cylinder',
    difficulty: 'IOE-Level',
    title: 'Right Circular Cone Through 3 Axes',
    question:
      'Find the equation of the right circular cone whose vertex is $(0, 0, 0)$ and which passes through the three coordinate axes ($x$-, $y$-, $z$-axes).',
    hint: 'Since $(1,0,0), (0,1,0), (0,0,1)$ are generators making equal angles with the axis, the axis must have DRs $(1,1,1)$!',
    steps: [
      {
        title: 'Find Axis and $\\cos^2\\theta$',
        math:
          "$$\\text{Axis: } (1,1,1), \\; \\text{Generator: } (1,0,0) \\implies \\cos^2\\theta = \\frac{(1\\cdot 1 + 0 + 0)^2}{(1^2+1^2+1^2)(1^2+0+0)} = \\frac{1}{3}$$",
        explanation: 'All three coordinate axes make angle $\\cos^{-1}(1/\\sqrt{3})$ with $(1,1,1)$.',
      },
      {
        title: 'Apply Cone Formula',
        math:
          "$$(x + y + z)^2 = 3(x^2 + y^2 + z^2)\\cdot\\frac{1}{3} = x^2 + y^2 + z^2 \\implies 2(xy + yz + zx) = 0$$",
        explanation: 'Squaring $(x+y+z)$ cancels $x^2+y^2+z^2$ identically!',
      },
    ],
    finalAnswer: '$xy + yz + zx = 0$',
  },
];
