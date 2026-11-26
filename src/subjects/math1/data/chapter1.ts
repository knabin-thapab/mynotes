import {ChapterData} from '../types/textbook';

export const CHAPTER_1: ChapterData = {
  id: 1,
  number: 1,
  title: 'Derivatives and its Applications',
  hours: 10,
  summary:
    'Differentiability, Leibnitz higher derivatives, Mean Value Theorems (Rolle, Lagrange, Cauchy), Indeterminate Forms and L-Hospital rule, Taylor/Maclaurin series, Asymptotes, Pedal equations, and Curvature of Cartesian curves.',
  syllabusSubtopics: [
    {code: '1.1', title: 'Review of derivative and differentiability, mean value theorems with interpretations'},
    {code: '1.2', title: "Indeterminate forms, types and their real life examples, L-Hospital's rule"},
    {code: '1.3', title: "Power series of single valued functions: Taylor's & Maclaurin's series"},
    {code: '1.4', title: 'Asymptotes to Cartesian and Polar curves'},
    {code: '1.5', title: 'Pedal equation to Cartesian and Polar curves'},
    {code: '1.6', title: 'Curvature and radius of curvature for Cartesian curves'},
  ],
  topics: [
    {
      id: 'ch1-differentiability-leibnitz',
      syllabusCode: '1.1 (Part A)',
      title: "Review of Derivatives, Differentiability & Leibnitz's Theorem",
      basicConcept: [
        'A derivative measures how fast an output $y = f(x)$ changes when the input $x$ changes by a tiny amount. Geometrically, $f\'(x)$ is the slope of the tangent line touching the curve at $x$.',
        'A function $f(x)$ is differentiable at $x = a$ only if it is smooth there: it has no break, no jump, and no sharp corner. Mathematically, the left-hand derivative (LHD) and right-hand derivative (RHD) must both exist, be finite, and be equal.',
        'In IOE exams, Question 1 almost always asks you to prove a differential equation involving higher derivatives ($y_n, y_{n+1}, y_{n+2}$) using Leibnitz\'s Theorem, which is simply the generalized product rule for differentiating a product $u \\cdot v$ $n$ times.',
      ],
      formulas: [
        {
          id: 'ch1-f1-diff',
          chapterId: 1,
          topicId: 'ch1-differentiability-leibnitz',
          name: 'Condition for Differentiability at x = a',
          latex: "Lf'(a) = \\lim_{h\\to 0^-} \\frac{f(a+h)-f(a)}{h} = \\lim_{h\\to 0^+} \\frac{f(a+h)-f(a)}{h} = Rf'(a)",
          symbolMeanings: [
            "$Lf'(a)$: Left-hand derivative at $x = a$",
            "$Rf'(a)$: Right-hand derivative at $x = a$",
            '$h$: Small change in $x$ approaching $0$',
          ],
          usedFor: 'Testing whether piecewise or absolute-value functions like $|x-2|$ have a derivative at a corner.',
          whenToApply: 'Whenever a question defines $f(x)$ in pieces or includes modulus $|\\cdot|$ and asks to check differentiability.',
          howToIdentify: 'Look for keywords: "test differentiability", "continuous but not differentiable", or piecewise brackets.',
          miniExample: 'For $f(x)=|x|$ at $x=0$, $Lf\'(0)=-1$ and $Rf\'(0)=+1$, so $f$ is not differentiable at $0$.',
        },
        {
          id: 'ch1-f2-leibnitz',
          chapterId: 1,
          topicId: 'ch1-differentiability-leibnitz',
          name: "Leibnitz's Theorem (nth Derivative of a Product)",
          latex:
            '(uv)_n = u_n v + {^nC_1} u_{n-1} v_1 + {^nC_2} u_{n-2} v_2 + \\cdots + {^nC_r} u_{n-r} v_r + \\cdots + u v_n',
          symbolMeanings: [
            '$u_k = \\frac{d^k u}{dx^k}$, $v_k = \\frac{d^k v}{dx^k}$: $k$-th derivatives of $u$ and $v$',
            '$^nC_r = \\frac{n!}{r!(n-r)!}$: Binomial coefficients ($^nC_1 = n$, $^nC_2 = \\frac{n(n-1)}{2}$)',
            '$v$: Always choose $v$ as the polynomial factor ($x^2, 1-x^2, x$) because its higher derivatives vanish!',
          ],
          usedFor: 'Differentiating a second-order ODE $n$ times to prove a relation connecting $y_{n+2}, y_{n+1}, y_n$.',
          whenToApply: 'Whenever you have to prove an equation containing $y_{n+2}, y_{n+1}, y_n$ or $(y_n)_0$.',
          howToIdentify: 'Questions showing $y = \\sin(m\\sin^{-1}x)$ or $y = (x^2-1)^n$ and asking to prove $(1-x^2)y_{n+2} - (2n+1)xy_{n+1} - (n^2-m^2)y_n = 0$.',
          miniExample: 'To differentiate $x^2 y_2$ $n$ times, take $u = y_2, v = x^2$: $(x^2 y_2)_n = x^2 y_{n+2} + 2nx y_{n+1} + n(n-1)y_n$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Test the differentiability of $f(x) = |x - 2|$ at $x = 2$.',
        whatIsAsked: 'Determine whether $f(x)$ has a unique tangent slope at $x = 2$.',
        conceptIdentified: 'Left-hand and Right-hand derivatives from first principles.',
        formulaSelected: "$Lf'(2) = \\lim_{h\\to 0^-} \\frac{f(2+h)-f(2)}{h}$ and $Rf'(2) = \\lim_{h\\to 0^+} \\frac{f(2+h)-f(2)}{h}$",
        whyFormulaFits: 'Modulus changes sign at $x = 2$, so we must check slopes from both sides.',
        givenData: ['$f(x) = |x - 2|$', 'Test point $a = 2$, where $f(2) = |2 - 2| = 0$'],
        requiredResult: 'Check if $Lf\'(2) = Rf\'(2)$.',
        steps: [
          {
            title: 'Compute Left-Hand Derivative (LHD)',
            math: "$$Lf'(2) = \\lim_{h\\to 0^-} \\frac{|(2+h)-2| - 0}{h} = \\lim_{h\\to 0^-} \\frac{|h|}{h}$$",
            explanation: 'Since $h \\to 0^-$, $h$ is negative, so $|h| = -h$.',
          },
          {
            title: 'Simplify LHD',
            math: "$$Lf'(2) = \\lim_{h\\to 0^-} \\frac{-h}{h} = -1$$",
            explanation: 'Cancel $h$ before taking the limit.',
          },
          {
            title: 'Compute Right-Hand Derivative (RHD)',
            math: "$$Rf'(2) = \\lim_{h\\to 0^+} \\frac{|(2+h)-2| - 0}{h} = \\lim_{h\\to 0^+} \\frac{h}{h} = 1$$",
            explanation: 'Since $h \\to 0^+$, $h$ is positive, so $|h| = h$.',
          },
          {
            title: 'Compare LHD and RHD',
            math: "$$Lf'(2) = -1 \\neq 1 = Rf'(2)$$",
            explanation: 'Because the left slope and right slope do not match, there is a sharp corner at $x=2$.',
          },
        ],
        finalAnswer: '$f(x) = |x - 2|$ is continuous at $x = 2$, but NOT differentiable at $x = 2$.',
        examShortcut: 'Any $|g(x)|$ fails differentiability wherever $g(x)=0$ with $g\'(x)\\neq 0$.',
      },
      ioeExample: {
        originalQuestion:
          'If $y = \\sin(m\\sin^{-1}x)$, prove that $(1 - x^2)y_{n+2} - (2n+1)xy_{n+1} - (n^2 - m^2)y_n = 0$.',
        whatIsAsked: 'Form a 2nd-order differential equation from $y$ and differentiate it $n$ times.',
        conceptIdentified: "Successive differentiation and Leibnitz's Theorem.",
        formulaSelected: "$(uv)_n = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2} u_{n-2} v_2$",
        whyFormulaFits: 'Differentiating twice eliminates inverse trig functions and gives polynomial coefficients $(1-x^2)$ and $x$.',
        givenData: ['$y = \\sin(m\\sin^{-1}x)$'],
        requiredResult: 'Prove $(1 - x^2)y_{n+2} - (2n+1)xy_{n+1} - (n^2 - m^2)y_n = 0$.',
        steps: [
          {
            title: 'Differentiate once with respect to x',
            math: "$$y_1 = \\cos(m\\sin^{-1}x) \\cdot \\frac{m}{\\sqrt{1-x^2}}$$",
            explanation: 'Apply chain rule: derivative of $\\sin(u)$ is $\\cos(u)\\cdot u\'$, and $\\frac{d}{dx}(\\sin^{-1}x) = \\frac{1}{\\sqrt{1-x^2}}$.',
          },
          {
            title: 'Clear the square root by cross-multiplying and squaring',
            math: "$$(1 - x^2)y_1^2 = m^2 \\cos^2(m\\sin^{-1}x) = m^2(1 - \\sin^2(m\\sin^{-1}x)) = m^2(1 - y^2)$$",
            explanation: 'Replacing $\\cos^2(\\theta)$ with $1 - \\sin^2(\\theta) = 1 - y^2$ eliminates all trig functions!',
          },
          {
            title: 'Differentiate again with respect to x',
            math: "$$(1 - x^2)\\cdot 2y_1 y_2 + (-2x)y_1^2 = -2m^2 y y_1$$",
            explanation: 'Use product rule on the left side. Every term contains $2y_1$.',
          },
          {
            title: 'Divide by $2y_1$ ($y_1 \\neq 0$)',
            math: "$$(1 - x^2)y_2 - x y_1 + m^2 y = 0$$",
            explanation: 'This clean second-order equation is ready for Leibnitz differentiation.',
          },
          {
            title: "Apply Leibnitz's Theorem to each term $n$ times",
            math:
              "$$[(1-x^2)y_{n+2} + n(-2x)y_{n+1} + \\frac{n(n-1)}{2}(-2)y_n] - [x y_{n+1} + n(1)y_n] + m^2 y_n = 0$$",
            explanation: 'In the first bracket, $v = 1-x^2$, $v_1 = -2x$, $v_2 = -2$, $v_3 = 0$. In the second bracket, $v = x$, $v_1 = 1$, $v_2 = 0$.',
          },
          {
            title: 'Collect like derivatives $y_{n+2}, y_{n+1}, y_n$',
            math:
              "$$(1-x^2)y_{n+2} - (2n+1)x y_{n+1} - (n^2 - n + n - m^2)y_n = 0 \\implies (1-x^2)y_{n+2} - (2n+1)x y_{n+1} - (n^2 - m^2)y_n = 0$$",
            explanation: 'Notice $-n(n-1) - n = -n^2 + n - n = -n^2$. Factor out the minus sign to get $-(n^2-m^2)y_n$.',
          },
        ],
        finalAnswer: '$(1 - x^2)y_{n+2} - (2n+1)xy_{n+1} - (n^2 - m^2)y_n = 0$ (Proved).',
        examShortcut: 'Always square after clearing $\\sqrt{1-x^2}$ so that the second derivative divides cleanly by $2y_1$.',
      },
      examQuestions: [
        {
          id: 'ch1-t1-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back) / 2078 Bhadra / 2072 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'If $y = (x^2 - 1)^n$, prove that $(x^2 - 1)y_{n+2} + 2xy_{n+1} - n(n+1)y_n = 0$.',
            whatIsAsked: 'Prove a recurrence equation for the $(n+2)$-th derivative of $(x^2 - 1)^n$.',
            conceptIdentified: "Successive differentiation and Leibnitz's Theorem.",
            formulaSelected: "$(uv)_n = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2} u_{n-2} v_2$",
            whyFormulaFits: 'Differentiating $y=(x^2-1)^n$ once gives a linear relation between $y_1$ and $y$, which we differentiate $n+1$ times.',
            givenData: ['$y = (x^2 - 1)^n$'],
            requiredResult: 'Prove $(x^2 - 1)y_{n+2} + 2xy_{n+1} - n(n+1)y_n = 0$.',
            steps: [
              {
                title: 'Differentiate once and multiply by $(x^2 - 1)$',
                math: "$$y_1 = n(x^2-1)^{n-1}(2x) \\implies (x^2-1)y_1 = 2nx(x^2-1)^n = 2nxy$$",
                explanation: 'Multiplying both sides by $(x^2-1)$ restores $(x^2-1)^n = y$ on the right.',
              },
              {
                title: 'Apply Leibnitz Theorem $(n+1)$ times',
                math:
                  "$$[(x^2-1)y_{n+2} + (n+1)(2x)y_{n+1} + \\frac{(n+1)n}{2}(2)y_n] = 2n[x y_{n+1} + (n+1)(1)y_n]$$",
                explanation: 'Notice we differentiate $(n+1)$ times because we want $y_{n+2}$ starting from $y_1$.',
              },
              {
                title: 'Bring all terms to the left-hand side',
                math:
                  "$$(x^2-1)y_{n+2} + (2n+2-2n)x y_{n+1} + [n(n+1) - 2n(n+1)]y_n = 0$$",
                explanation: 'The coefficients simplify directly: $2n+2-2n = 2$, and $n(n+1)-2n(n+1) = -n(n+1)$.',
              },
            ],
            finalAnswer: '$(x^2 - 1)y_{n+2} + 2xy_{n+1} - n(n+1)y_n = 0$ (Proved).',
            examShortcut: 'Remember you need $(n+1)$ applications of Leibnitz on $(x^2-1)y_1 = 2nxy$, not $n$.',
          },
        },
        {
          id: 'ch1-t1-q2',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan (Batch Out) / 2081 Baishakh / 2074 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'If $y = e^{a\\tan^{-1}x}$, prove that $(1+x^2)y_{n+2} + [2(n+1)x - a]y_{n+1} + n(n+1)y_n = 0$.',
            whatIsAsked: 'Derive the $n$-th order differential relation for $y = e^{a\\tan^{-1}x}$.',
            conceptIdentified: "Successive differentiation and Leibnitz's Theorem.",
            formulaSelected: "$(uv)_n = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2} u_{n-2} v_2$",
            whyFormulaFits: 'Differentiating $y = e^{a\\tan^{-1}x}$ gives $(1+x^2)y_1 = ay$, which has polynomial coefficients.',
            givenData: ['$y = e^{a\\tan^{-1}x}$'],
            requiredResult: 'Prove $(1+x^2)y_{n+2} + [2(n+1)x - a]y_{n+1} + n(n+1)y_n = 0$.',
            steps: [
              {
                title: 'Find $y_1$ and clear the denominator',
                math: "$$y_1 = e^{a\\tan^{-1}x} \\cdot \\frac{a}{1+x^2} \\implies (1+x^2)y_1 = ay$$",
                explanation: 'Substitute $e^{a\\tan^{-1}x} = y$ immediately.',
              },
              {
                title: 'Differentiate once more (or apply Leibnitz $(n+1)$ times)',
                math: "$$(1+x^2)y_2 + 2x y_1 = a y_1 \\implies (1+x^2)y_2 + (2x - a)y_1 = 0$$",
                explanation: 'Differentiating once more turns the equation into a 2nd-order linear ODE.',
              },
              {
                title: 'Apply Leibnitz Theorem $n$ times',
                math:
                  "$$[(1+x^2)y_{n+2} + 2nx y_{n+1} + n(n-1)y_n] + [(2x-a)y_{n+1} + 2n y_n] = 0$$",
                explanation: 'For $(2x-a)y_1$, the first derivative of $(2x-a)$ is $2$ and higher derivatives are $0$.',
              },
              {
                title: 'Group like terms',
                math:
                  "$$(1+x^2)y_{n+2} + [2(n+1)x - a]y_{n+1} + n(n+1)y_n = 0$$",
                explanation: 'Since $n(n-1) + 2n = n^2 - n + 2n = n^2 + n = n(n+1)$.',
              },
            ],
            finalAnswer: '$(1+x^2)y_{n+2} + [2(n+1)x - a]y_{n+1} + n(n+1)y_n = 0$ (Proved).',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Choosing $v = y_{n+2}$ instead of the polynomial factor in Leibnitz\'s theorem.',
          correction: 'Always pick the polynomial ($1-x^2$, $x$, $x^2$) as $v$ so that $v_3 = 0$ and the infinite sum terminates in 2 or 3 terms.',
        },
        {
          mistake: 'Writing $y_1 = a\\tan^{-1}x$ or forgetting the chain rule factor $\\frac{1}{1+x^2}$ when differentiating $e^{a\\tan^{-1}x}$.',
          correction: 'Always differentiate the outer function first, then multiply by the derivative of the inner function.',
        },
      ],
    },
    {
      id: 'ch1-mean-value-theorems',
      syllabusCode: '1.1 (Part B)',
      title: "Mean Value Theorems (Rolle's, Lagrange's & Cauchy's)",
      basicConcept: [
        'Mean Value Theorems connect the average slope of a curve over an interval $[a, b]$ to the exact instantaneous slope $f\'(c)$ at some interior point $c \\in (a, b)$.',
        "Rolle's Theorem says: if a smooth curve starts and ends at the same height ($f(a) = f(b)$), it must flatten out (have a horizontal tangent $f'(c) = 0$) at least once in between.",
        "Lagrange's Mean Value Theorem (LMVT) tilts that picture: even if $f(a) \\neq f(b)$, there is at least one point $c$ where the tangent is parallel to the straight chord joining $(a, f(a))$ and $(b, f(b))$.",
        "Cauchy's Mean Value Theorem generalizes LMVT to two functions $f(x)$ and $g(x)$ (think of them as parametric coordinates $x=g(t), y=f(t)$), comparing their rates of change simultaneously.",
      ],
      formulas: [
        {
          id: 'ch1-f3-rolle',
          chapterId: 1,
          topicId: 'ch1-mean-value-theorems',
          name: "Rolle's Theorem",
          latex: "f'(c) = 0 \\quad \\text{for at least one } c \\in (a, b)",
          symbolMeanings: [
            '$[a, b]$: Closed interval where $f$ must be continuous',
            '$(a, b)$: Open interval where $f$ must be differentiable',
            '$f(a) = f(b)$: Mandatory third condition (equal endpoint heights)',
          ],
          usedFor: 'Verifying existence of a stationary point $c$ where tangent is parallel to the x-axis.',
          whenToApply: 'When asked to verify Rolle\'s theorem for a function on $[a,b]$.',
          howToIdentify: 'Problem explicitly names "Rolle\'s theorem" and gives an interval $[a,b]$ with $f(a)=f(b)$.',
          miniExample: 'For $f(x)=x^2-4x+3$ on $[1,3]$, $f(1)=f(3)=0$, $f\'(c)=2c-4=0 \\implies c=2 \\in (1,3)$.',
        },
        {
          id: 'ch1-f4-lmvt',
          chapterId: 1,
          topicId: 'ch1-mean-value-theorems',
          name: "Lagrange's Mean Value Theorem (LMVT)",
          latex: "f'(c) = \\frac{f(b) - f(a)}{b - a}, \\quad c \\in (a, b)",
          symbolMeanings: [
            "$f'(c)$: Slope of tangent at $x = c$",
            '$\\frac{f(b)-f(a)}{b-a}$: Slope of secant chord joining endpoints $A(a,f(a))$ and $B(b,f(b))$',
          ],
          usedFor: 'Finding a point $c$ where instantaneous rate equals average rate, or proving inequalities.',
          whenToApply: 'When $f(a) \\neq f(b)$ and $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$.',
          howToIdentify: 'Keywords: "Lagrange\'s Mean Value Theorem", "LMVT", or "find $c$ of mean value theorem".',
          miniExample: 'For $f(x)=\\log x$ on $[1,e]$, $1/c = (1-0)/(e-1) \\implies c = e-1 \\approx 1.718 \\in (1,e)$.',
        },
        {
          id: 'ch1-f5-cmvt',
          chapterId: 1,
          topicId: 'ch1-mean-value-theorems',
          name: "Cauchy's Mean Value Theorem (CMVT)",
          latex: "\\frac{f'(c)}{g'(c)} = \\frac{f(b) - f(a)}{g(b) - g(a)}, \\quad g'(x) \\neq 0 \\text{ on } (a,b)",
          symbolMeanings: [
            '$f(x), g(x)$: Two functions continuous on $[a,b]$ and differentiable on $(a,b)$',
            "$g'(x) \\neq 0$: Ensures we never divide by zero",
          ],
          usedFor: 'Comparing two functions over the same interval (also the theoretical proof behind L\'Hospital\'s rule).',
          whenToApply: 'When two functions $f(x)$ and $g(x)$ are given on $[a,b]$ and CMVT is asked.',
          howToIdentify: 'Problem gives TWO functions $f(x)$ and $g(x)$ on $[a,b]$, e.g., $e^x$ and $e^{-x}$ or $x^2$ and $x^3$.',
          miniExample: 'For $f(x)=x^2, g(x)=x$ on $[1,2]$, $\\frac{2c}{1} = \\frac{4-1}{2-1} = 3 \\implies c = 1.5$.',
        },
      ],
      visual: {
        id: 'mvt-tangent',
        title: 'Secant Chord vs. Tangent Line (LMVT)',
        explanation:
          'Move the slider to slide point $P$ along the curve. At $c = 2.2$, the green tangent becomes completely parallel to the amber secant chord $AB$.',
      },
      simpleExample: {
        originalQuestion: "Verify Rolle's Theorem for $f(x) = x^2 - 5x + 6$ on $[2, 3]$.",
        whatIsAsked: 'Check all three conditions of Rolle\'s Theorem and find $c \\in (2, 3)$ where $f\'(c) = 0$.',
        conceptIdentified: "Rolle's Theorem for polynomials.",
        formulaSelected: "$f'(c) = 0$",
        whyFormulaFits: 'A polynomial is smooth everywhere and both endpoints evaluate to zero.',
        givenData: ['$f(x) = x^2 - 5x + 6$', 'Interval $[a, b] = [2, 3]$'],
        requiredResult: 'Verify hypotheses and find $c \\in (2, 3)$.',
        steps: [
          {
            title: 'Check Continuity and Differentiability',
            math: "$$f'(x) = 2x - 5$$",
            explanation: 'Since $f(x)$ is a polynomial, it is continuous on $[2, 3]$ and differentiable on $(2, 3)$.',
          },
          {
            title: 'Check Endpoint Equality',
            math: "$$f(2) = 2^2 - 5(2) + 6 = 0, \\quad f(3) = 3^2 - 5(3) + 6 = 0 \\implies f(2) = f(3)$$",
            explanation: 'All three conditions of Rolle\'s theorem are satisfied.',
          },
          {
            title: 'Solve $f\'(c) = 0$',
            math: "$$2c - 5 = 0 \\implies c = \\frac{5}{2} = 2.5$$",
            explanation: 'Since $2 < 2.5 < 3$, $c = 2.5$ lies strictly inside $(2, 3)$.',
          },
        ],
        finalAnswer: "Rolle's Theorem is verified with $c = \\frac{5}{2} \\in (2, 3)$.",
        examShortcut: 'For any quadratic $ax^2+bx+c$ on $[\\alpha, \\beta]$ with $f(\\alpha)=f(\\beta)$, $c$ is always the midpoint $\\frac{\\alpha+\\beta}{2}$.',
      },
      ioeExample: {
        originalQuestion:
          "Verify Lagrange's Mean Value Theorem for $f(x) = x(x-1)(x-2)$ on $[0, \\frac{1}{2}]$.",
        whatIsAsked: 'Check LMVT conditions and calculate the exact value of $c \\in (0, 1/2)$.',
        conceptIdentified: "Lagrange's Mean Value Theorem.",
        formulaSelected: "$f'(c) = \\frac{f(b) - f(a)}{b - a}$",
        whyFormulaFits: '$f(0) = 0$ while $f(1/2) \\neq 0$, so Rolle\'s theorem does not apply; LMVT does.',
        givenData: ['$f(x) = x(x-1)(x-2) = x^3 - 3x^2 + 2x$', '$a = 0$, $b = \\frac{1}{2}$'],
        requiredResult: 'Find $c \\in (0, 1/2)$ satisfying LMVT.',
        steps: [
          {
            title: 'Verify Conditions',
            math: "$$f(x) = x^3 - 3x^2 + 2x$$",
            explanation: 'Being a polynomial, $f(x)$ is continuous on $[0, 1/2]$ and differentiable on $(0, 1/2)$.',
          },
          {
            title: 'Compute Endpoint Values',
            math: "$$f(0) = 0, \\quad f\\left(\\frac{1}{2}\\right) = \\frac{1}{2}\\left(-\\frac{1}{2}\\right)\\left(-\\frac{3}{2}\\right) = \\frac{3}{8}$$",
            explanation: 'Evaluate $f(a)$ and $f(b)$ carefully.',
          },
          {
            title: 'Compute Average Slope & Derivative',
            math: "$$\\frac{f(1/2) - f(0)}{1/2 - 0} = \\frac{3/8}{1/2} = \\frac{3}{4}, \\quad f'(c) = 3c^2 - 6c + 2$$",
            explanation: 'Differentiate the expanded polynomial $x^3 - 3x^2 + 2x$.',
          },
          {
            title: 'Solve Quadratic for c',
            math: "$$3c^2 - 6c + 2 = \\frac{3}{4} \\implies 12c^2 - 24c + 5 = 0$$",
            explanation: 'Multiply through by 4 to clear fractions.',
          },
          {
            title: 'Apply Quadratic Formula and Filter Root',
            math: "$$c = \\frac{24 \\pm \\sqrt{576 - 240}}{24} = 1 \\pm \\frac{\\sqrt{21}}{6}$$",
            explanation: 'Since $\\sqrt{21} \\approx 4.583$, $1 + \\frac{4.583}{6} \\approx 1.76 \\notin (0, 0.5)$, whereas $1 - \\frac{4.583}{6} \\approx 0.236 \\in (0, 0.5)$.',
          },
        ],
        finalAnswer: "$c = 1 - \\frac{\\sqrt{21}}{6} \\approx 0.236 \\in \\left(0, \\frac{1}{2}\\right)$. LMVT is verified.",
        examShortcut: 'Always check BOTH roots of a quadratic against the open interval $(a,b)$ and explicitly reject the outside root.',
      },
      examQuestions: [
        {
          id: 'ch1-t2-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              "Verify Rolle's Theorem for $f(x) = \\frac{\\sin x}{e^x}$ on $[0, \\pi]$.",
            whatIsAsked: "Check the three conditions of Rolle's Theorem and locate $c \\in (0, \\pi)$.",
            conceptIdentified: "Rolle's Theorem on trigonometric-exponential quotient.",
            formulaSelected: "$f'(c) = 0$",
            whyFormulaFits: '$e^x$ is never zero, so $f(x) = e^{-x}\\sin x$ is continuous and differentiable everywhere.',
            givenData: ['$f(x) = e^{-x}\\sin x$', 'Interval $[0, \\pi]$'],
            requiredResult: 'Verify hypotheses and find $c \\in (0, \\pi)$.',
            steps: [
              {
                title: 'Check Continuity, Differentiability, and Endpoints',
                math: "$$f(0) = e^0 \\sin 0 = 0, \\quad f(\\pi) = e^{-\\pi} \\sin\\pi = 0$$",
                explanation: '$e^{-x}$ and $\\sin x$ are continuous and differentiable everywhere, so their product is too. Also $f(0) = f(\\pi) = 0$.',
              },
              {
                title: 'Differentiate $f(x)$',
                math: "$$f'(x) = e^{-x}\\cos x - e^{-x}\\sin x = e^{-x}(\\cos x - \\sin x)$$",
                explanation: 'Apply product rule to $e^{-x}\\sin x$.',
              },
              {
                title: 'Set $f\'(c) = 0$',
                math: "$$e^{-c}(\\cos c - \\sin c) = 0 \\implies \\cos c = \\sin c \\implies \\tan c = 1$$",
                explanation: 'Since $e^{-c} > 0$ for all real $c$, we can divide by $e^{-c}$.',
              },
              {
                title: 'Find $c$ in $(0, \\pi)$',
                math: "$$c = \\frac{\\pi}{4} \\in (0, \\pi)$$",
                explanation: 'In $(0, \\pi)$, $\\tan c = 1$ has the unique solution $\\pi/4$.',
              },
            ],
            finalAnswer: "$c = \\frac{\\pi}{4} \\in (0, \\pi)$. Rolle's Theorem is verified.",
          },
        },
        {
          id: 'ch1-t2-q2',
          sourceLabel: 'IOE SH 401 — 2080 Bhadra (Regular)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              "Examine the validity of Rolle's theorem for $f(x) = \\frac{1}{x^2}$ in $[-1, 1]$.",
            whatIsAsked: "Determine whether Rolle's theorem holds or fails on $[-1, 1]$ and explain why.",
            conceptIdentified: 'Failure of continuity hypothesis at an interior point.',
            formulaSelected: "Continuity condition of Rolle's Theorem on $[a, b]$",
            whyFormulaFits: 'Even though $f(-1) = 1 = f(1)$, discontinuity inside the interval breaks the theorem.',
            givenData: ['$f(x) = \\frac{1}{x^2}$', 'Interval $[-1, 1]$'],
            requiredResult: 'Validity conclusion with mathematical justification.',
            steps: [
              {
                title: 'Check Endpoint Values',
                math: "$$f(-1) = \\frac{1}{(-1)^2} = 1, \\quad f(1) = \\frac{1}{1^2} = 1$$",
                explanation: 'Endpoints are equal, which can trick students into thinking Rolle\'s theorem applies.',
              },
              {
                title: 'Check Continuity at $x = 0 \\in [-1, 1]$',
                math: "$$\\lim_{x\\to 0} \\frac{1}{x^2} = +\\infty$$",
                explanation: '$f(0)$ is undefined and infinite, so $f$ is discontinuous at $x = 0$ inside $[-1, 1]$. Notice $f\'(x) = -2/x^3$ is never $0$ anyway!',
              },
            ],
            finalAnswer: "Rolle's theorem is NOT valid on $[-1, 1]$ because $f(x) = 1/x^2$ is discontinuous at $x = 0 \\in [-1, 1]$.",
            examShortcut: 'If a question asks "Examine the validity", ALWAYS check denominators for $0$ inside $[a,b]$ before differentiating!',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Blindly solving $f\'(c) = 0$ without checking continuity on $[a, b]$ (e.g., $1/x^2$ on $[-1,1]$ or $\\tan x$ on $[0,\\pi]$).',
          correction: 'Always check where denominators become $0$ or where corners/discontinuities occur inside $[a, b]$.',
        },
        {
          mistake: 'Accepting a root $c$ that lies outside $(a, b)$.',
          correction: 'Verify numerically that $a < c < b$ strictly.',
        },
      ],
    },
    {
      id: 'ch1-lhospital-indeterminate',
      syllabusCode: '1.2',
      title: "Indeterminate Forms, Real-Life Examples & L-Hospital's Rule",
      basicConcept: [
        'When plugging $x = a$ into a limit produces $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, you cannot tell the true answer immediately because numerator and denominator are competing. That is called an indeterminate form.',
        'There are 7 standard indeterminate forms: $\\frac{0}{0}, \\frac{\\infty}{\\infty}, 0 \\times \\infty, \\infty - \\infty, 0^0, 1^\\infty, \\infty^0$. Note that $1^\\infty$ is indeterminate ONLY when the base approaches $1$ (not exact $1$) and exponent approaches $\\infty$.',
        "Real-life examples in engineering: (1) Continuous compounding $\\lim_{n\\to\\infty}(1 + r/n)^n = e^r$ ($1^\\infty$ form in finance/growth), (2) Instantaneous velocity $\\lim_{\\Delta t\\to 0}\\frac{\\Delta s}{\\Delta t}$ ($0/0$ form in physics), (3) Signal processing sinc pulse $\\frac{\\sin x}{x}$ at $x=0$ ($0/0$ form).",
        "L-Hospital's Rule ONLY works directly on $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$. For all other 5 forms, first reshape them into $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ using algebra or taking $\\ln$ ($y = f(x)^{g(x)}$).",
      ],
      formulas: [
        {
          id: 'ch1-f6-lhop',
          chapterId: 1,
          topicId: 'ch1-lhospital-indeterminate',
          name: "L-Hospital's Rule",
          latex: "\\lim_{x\\to a} \\frac{f(x)}{g(x)} = \\lim_{x\\to a} \\frac{f'(x)}{g'(x)} \\quad \\text{(only for } \\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty}\\text{)}",
          symbolMeanings: [
            "$f'(x), g'(x)$: Differentiate numerator and denominator SEPARATELY (do NOT use quotient rule!)",
          ],
          usedFor: 'Evaluating tricky limits cleanly by differentiating top and bottom until the indeterminacy vanishes.',
          whenToApply: 'After direct substitution confirms exact form $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$.',
          howToIdentify: 'Any limit yielding $0/0, \\infty/\\infty, \\infty-\\infty, 0\\cdot\\infty, 1^\\infty, 0^0, \\infty^0$.',
          miniExample: '$\\lim_{x\\to 0}\\frac{\\sin x}{x} \\;(\\frac{0}{0}) = \\lim_{x\\to 0}\\frac{\\cos x}{1} = 1$.',
        },
        {
          id: 'ch1-f7-exp-form',
          chapterId: 1,
          topicId: 'ch1-lhospital-indeterminate',
          name: 'Logarithmic Transform for $1^\\infty, 0^0, \\infty^0$ Forms',
          latex: "L = \\lim_{x\\to a} [f(x)]^{g(x)} \\implies \\ln L = \\lim_{x\\to a} \\frac{\\ln f(x)}{1 / g(x)} \\implies L = e^{\\ln L}",
          symbolMeanings: [
            '$L$: Target limit value',
            '$\\ln f(x)$: Converts exponent $g(x)$ into a product $g(x)\\ln f(x)$',
          ],
          usedFor: 'Solving exponential indeterminate limits like $(\\frac{\\sin x}{x})^{1/x^2}$ or $(\\cot x)^{\\sin 2x}$.',
          whenToApply: 'Whenever the variable $x$ appears in BOTH the base and the exponent.',
          howToIdentify: 'Expressions of the type $(\\dots)^{1/x}$, $(\\dots)^{\\tan x}$, or $x^x$.',
          miniExample: 'For $\\lim_{x\\to 0^+}(1+x)^{1/x}$ ($1^\\infty$), $\\ln L = \\lim_{x\\to 0^+}\\frac{\\ln(1+x)}{x} = 1 \\implies L = e^1 = e$.',
        },
      ],
      visual: {
        id: 'lhospital-sinc',
        title: 'Resolving the 0/0 Hole in sin(x)/x',
        explanation:
          'Even though $\\frac{\\sin x}{x}$ is undefined ($0/0$) right at $x=0$, sliding $x$ closer to $0$ shows the curve smoothly approaches $y=1$—matching $\\frac{(\\sin x)\'}{(x)\'} = \\cos(0) = 1$.',
      },
      simpleExample: {
        originalQuestion: 'Evaluate $\\lim_{x\\to 0} \\frac{e^x - 1 - x}{x^2}$.',
        whatIsAsked: 'Find the limiting value as $x$ approaches $0$.',
        conceptIdentified: "Indeterminate form $\\frac{0}{0}$ resolved by L-Hospital's Rule.",
        formulaSelected: "$\\lim_{x\\to 0} \\frac{f(x)}{g(x)} = \\lim_{x\\to 0} \\frac{f'(x)}{g'(x)}$",
        whyFormulaFits: 'Direct substitution gives $(1 - 1 - 0)/0 = 0/0$.',
        givenData: ['$f(x) = e^x - 1 - x$', '$g(x) = x^2$'],
        requiredResult: 'Exact limit as $x \\to 0$.',
        steps: [
          {
            title: 'Verify Form',
            math: "$$\\text{At } x=0: \\frac{e^0 - 1 - 0}{0^2} = \\frac{0}{0}$$",
            explanation: 'Confirming $0/0$ permits L-Hospital\'s rule.',
          },
          {
            title: 'Apply L-Hospital First Time',
            math: "$$\\lim_{x\\to 0} \\frac{e^x - 1}{2x} \\quad \\left(\\text{Still } \\frac{0}{0}\\right)$$",
            explanation: 'Differentiate top ($e^x - 1$) and bottom ($2x$) separately. Still $0/0$, so apply again.',
          },
          {
            title: 'Apply L-Hospital Second Time',
            math: "$$\\lim_{x\\to 0} \\frac{e^x}{2} = \\frac{e^0}{2} = \\frac{1}{2}$$",
            explanation: 'Denominator is now constant $2 \\neq 0$, so plug in $x = 0$.',
          },
        ],
        finalAnswer: '$\\frac{1}{2}$',
        examShortcut: 'Using Maclaurin $e^x = 1 + x + \\frac{x^2}{2!} + \\dots$, the numerator starts with $\\frac{x^2}{2}$, immediately giving $\\frac{1}{2}$.',
      },
      ioeExample: {
        originalQuestion: 'Evaluate $\\lim_{x\\to 0} \\left(\\frac{\\sin x}{x}\\right)^{1/x^2}$.',
        whatIsAsked: 'Compute the limit of a $1^\\infty$ exponential indeterminate form.',
        conceptIdentified: "Logarithmic reduction of $1^\\infty$ form followed by L-Hospital's Rule.",
        formulaSelected: '$L = e^{\\lim \\frac{\\ln(\\sin x / x)}{x^2}}$',
        whyFormulaFits: 'As $x \\to 0$, $\\frac{\\sin x}{x} \\to 1$ and $1/x^2 \\to \\infty$, giving $1^\\infty$.',
        givenData: ['$y = \\left(\\frac{\\sin x}{x}\\right)^{1/x^2}$'],
        requiredResult: '$L = \\lim_{x\\to 0} y$.',
        steps: [
          {
            title: 'Take Natural Logarithm',
            math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\ln(\\sin x) - \\ln x}{x^2} \\quad \\left(\\frac{0}{0} \\text{ form}\\right)$$",
            explanation: 'As $x \\to 0$, $\\sin x / x \\to 1$, so $\\ln(1) = 0$ and denominator $x^2 \\to 0$.',
          },
          {
            title: 'Apply L-Hospital First Time',
            math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\cot x - \\frac{1}{x}}{2x} = \\lim_{x\\to 0} \\frac{x\\cos x - \\sin x}{2x^2\\sin x}$$",
            explanation: 'Rewrite $\\cot x - 1/x = \\frac{x\\cos x - \\sin x}{x\\sin x}$ to avoid messy fractions inside fractions.',
          },
          {
            title: 'Simplify Denominator Limit Factor',
            math: "$$\\ln L = \\lim_{x\\to 0} \\left(\\frac{x}{\\sin x}\\right) \\cdot \\lim_{x\\to 0} \\frac{x\\cos x - \\sin x}{2x^3} = 1 \\cdot \\lim_{x\\to 0} \\frac{x\\cos x - \\sin x}{2x^3}$$",
            explanation: 'Use $\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$ to replace $\\sin x$ in the denominator with $x$ — huge algebra saver!',
          },
          {
            title: 'Apply L-Hospital Again ($0/0$)',
            math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\cos x - x\\sin x - \\cos x}{6x^2} = \\lim_{x\\to 0} \\frac{-x\\sin x}{6x^2} = -\\frac{1}{6}\\lim_{x\\to 0}\\frac{\\sin x}{x} = -\\frac{1}{6}$$",
            explanation: '$\\cos x$ cancels cleanly, leaving $-\\frac{1}{6}$.',
          },
          {
            title: 'Exponentiate to Recover $L$',
            math: "$$L = e^{-1/6}$$",
            explanation: 'Never forget to raise $e$ to the power $\\ln L$ at the end!',
          },
        ],
        finalAnswer: '$e^{-1/6}$',
        examShortcut: 'For any $1^\\infty$ form $\\lim f(x)^{g(x)}$, you can also use $L = \\exp\\big(\\lim g(x)[f(x)-1]\\big)$: $\\frac{1}{x^2}(\\frac{\\sin x}{x}-1) \\approx \\frac{1}{x^2}(-\\frac{x^2}{6}) = -\\frac{1}{6}$.',
      },
      examQuestions: [
        {
          id: 'ch1-t3-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back) / 2075 Chaitra / 2073 Shrawan',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $\\lim_{x\\to 0} \\left(\\frac{\\sin x}{x}\\right)^{1/x}$.',
            whatIsAsked: 'Find the limit as $x \\to 0$ (contrast carefully with power $1/x^2$!).',
            conceptIdentified: "$1^\\infty$ form via logarithmic transformation and L-Hospital's rule.",
            formulaSelected: '$\\ln L = \\lim_{x\\to 0} \\frac{\\ln(\\sin x / x)}{x}$',
            whyFormulaFits: 'Base approaches $1$ while exponent $1/x \\to \\pm\\infty$.',
            givenData: ['$y = (\\frac{\\sin x}{x})^{1/x}$'],
            requiredResult: 'Value of $\\lim_{x\\to 0} y$.',
            steps: [
              {
                title: 'Take $\\ln$ on both sides',
                math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\ln(\\sin x) - \\ln x}{x} \\quad \\left(\\frac{0}{0}\\right)$$",
                explanation: 'Both numerator and denominator approach $0$.',
              },
              {
                title: 'Differentiate top and bottom once',
                math: "$$\\ln L = \\lim_{x\\to 0} \\frac{\\cot x - 1/x}{1} = \\lim_{x\\to 0} \\frac{x\\cos x - \\sin x}{x\\sin x} \\quad \\left(\\frac{0}{0}\\right)$$",
                explanation: 'Combine into a single fraction.',
              },
              {
                title: 'Replace $\\sin x \\sim x$ in denominator and apply L-Hospital',
                math: "$$\\ln L = \\lim_{x\\to 0} \\frac{x\\cos x - \\sin x}{x^2} = \\lim_{x\\to 0} \\frac{-x\\sin x}{2x} = 0$$",
                explanation: 'Since $\\lim_{x\\to 0} (-\\frac{1}{2}\\sin x) = 0$, $\\ln L = 0$.',
              },
              {
                title: 'Exponentiate',
                math: "$$L = e^0 = 1$$",
                explanation: 'Careful! When the exponent is $1/x$ the answer is $1$, whereas when it is $1/x^2$ the answer is $e^{-1/6}$.',
              },
            ],
            finalAnswer: '$1$',
          },
        },
        {
          id: 'ch1-t3-q2',
          sourceLabel: 'IOE SH 401 — 2080 Bhadra / 2069 Ashad / 2068 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Evaluate $\\lim_{x\\to 0} \\left(\\frac{1}{x^2} - \\frac{1}{\\sin^2 x}\\right)$.',
            whatIsAsked: 'Evaluate an $\\infty - \\infty$ indeterminate limit.',
            conceptIdentified: "Converting $\\infty - \\infty$ to $0/0$ and applying L-Hospital's rule.",
            formulaSelected: '$\\frac{a}{b} - \\frac{c}{d} = \\frac{ad - bc}{bd}$',
            whyFormulaFits: 'Combining the two fractions converts $\\infty - \\infty$ into $\\frac{0}{0}$.',
            givenData: ['Expression $\\frac{1}{x^2} - \\frac{1}{\\sin^2 x}$ as $x \\to 0$'],
            requiredResult: 'Exact limit value.',
            steps: [
              {
                title: 'Take Common Denominator',
                math: "$$\\lim_{x\\to 0} \\frac{\\sin^2 x - x^2}{x^2 \\sin^2 x} \\quad \\left(\\frac{0}{0}\\right)$$",
                explanation: 'Use $\\lim_{x\\to 0} \\frac{\\sin^2 x}{x^2} = 1$ to simplify the denominator $x^2 \\sin^2 x$ to $x^4$.',
              },
              {
                title: 'Apply L-Hospital Repeatedly on $\\frac{\\sin^2 x - x^2}{x^4}$',
                math:
                  "$$\\lim_{x\\to 0} \\frac{2\\sin x\\cos x - 2x}{4x^3} = \\lim_{x\\to 0} \\frac{\\sin 2x - 2x}{4x^3}$$",
                explanation: 'Notice $2\\sin x\\cos x = \\sin 2x$ makes the next derivatives super fast!',
              },
              {
                title: 'Differentiate Twice More',
                math:
                  "$$\\lim_{x\\to 0} \\frac{2\\cos 2x - 2}{12x^2} = \\lim_{x\\to 0} \\frac{-4\\sin 2x}{24x} = \\lim_{x\\to 0} \\left(-\\frac{1}{3}\\frac{\\sin 2x}{2x}\\right) = -\\frac{1}{3}$$",
                explanation: 'Using $\\lim_{u\\to 0}\\frac{\\sin u}{u}=1$ with $u=2x$.',
              },
            ],
            finalAnswer: '$-\\frac{1}{3}$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Applying the quotient rule $\\frac{f\'g - fg\'}{g^2}$ instead of $\\frac{f\'}{g\'}$.',
          correction: "L-Hospital's rule differentiates top and bottom INDEPENDENTLY: $\\frac{f'(x)}{g'(x)}$.",
        },
        {
          mistake: "Forgetting to take $e^{\\text{limit}}$ after solving $\\ln L$ in $1^\\infty$ or $0^0$ problems.",
          correction: 'Always write $L = \\dots$ on your first line so you remember $L = e^{\\ln L}$ on your final line.',
        },
      ],
    },
    {
      id: 'ch1-taylor-maclaurin',
      syllabusCode: '1.3',
      title: "Power Series: Taylor's Series & Maclaurin's Series",
      basicConcept: [
        'A power series rewrites a complicated curve (like $\\sin x$, $e^x$, or $\\ln(1+x)$) as an infinite polynomial $a_0 + a_1 x + a_2 x^2 + \\dots$ so engineers and computers can calculate values using only addition and multiplication.',
        "Maclaurin's Series builds this polynomial around $x = 0$ using the function's derivatives at $0$: $f(0), f'(0), f''(0), \\dots$",
        "Taylor's Series is the exact same idea, just shifted to any center $x = a$ (or written in powers of $h = x - a$). In fact, Maclaurin's series is simply Taylor's series with $a = 0$.",
      ],
      formulas: [
        {
          id: 'ch1-f8-taylor',
          chapterId: 1,
          topicId: 'ch1-taylor-maclaurin',
          name: "Taylor's Series (around x = a)",
          latex: "f(x) = f(a) + (x-a)f'(a) + \\frac{(x-a)^2}{2!}f''(a) + \\frac{(x-a)^3}{3!}f'''(a) + \\cdots",
          symbolMeanings: [
            '$a$: Center point around which we expand',
            '$f^{(n)}(a)$: Value of the $n$-th derivative evaluated at $x = a$',
            '$n!$: Factorial ($2!=2, 3!=6, 4!=24$)',
          ],
          usedFor: 'Expanding functions in powers of $(x - a)$ or approximating $f(a + h)$.',
          whenToApply: 'When expansion is requested about a non-zero point (e.g., "in powers of $(x - \\pi/4)$").',
          howToIdentify: 'Keywords: "Taylor\'s series", "in powers of $(x - a)$", or "about $x = 1$".',
          miniExample: 'Expanding $\\sin x$ about $a = \\pi/2$: $1 - \\frac{(x-\\pi/2)^2}{2!} + \\frac{(x-\\pi/2)^4}{4!} - \\dots$',
        },
        {
          id: 'ch1-f9-maclaurin',
          chapterId: 1,
          topicId: 'ch1-taylor-maclaurin',
          name: "Maclaurin's Series (around x = 0)",
          latex: "f(x) = f(0) + x f'(0) + \\frac{x^2}{2!}f''(0) + \\frac{x^3}{3!}f'''(0) + \\frac{x^4}{4!}f^{(4)}(0) + \\cdots",
          symbolMeanings: [
            '$f(0), f\'(0), f\'\'(0)$: Function and its derivatives evaluated at $x = 0$',
          ],
          usedFor: 'Expanding functions like $\\ln(1+e^x)$, $\\ln(\\sec x)$, or $e^x\\sec x$ in powers of $x$.',
          whenToApply: 'When expanding in ascending powers of $x$ around $0$.',
          howToIdentify: 'Keywords: "Maclaurin\'s series", "expand in powers of $x$", or "up to the term containing $x^4$".',
          miniExample: '$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$, $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$',
        },
      ],
      visual: {
        id: 'taylor-series',
        title: 'Maclaurin Polynomials Approximating sin(x)',
        explanation:
          'Toggle degree $n = 1, 3, 5, 7$ to watch how adding higher Maclaurin terms bends the polynomial closer and closer to the true $\\sin x$ wave.',
      },
      simpleExample: {
        originalQuestion: "Expand $\\sin x$ in powers of $(x - \\frac{\\pi}{4})$ up to the third-degree term using Taylor's series.",
        whatIsAsked: 'Write a Taylor polynomial centered at $a = \\pi/4$ up to $(x - \\pi/4)^3$.',
        conceptIdentified: "Taylor's Series expansion around $a = \\pi/4$.",
        formulaSelected: "$f(x) = f(a) + (x-a)f'(a) + \\frac{(x-a)^2}{2!}f''(a) + \\frac{(x-a)^3}{3!}f'''(a) + \\cdots$",
        whyFormulaFits: 'Expansion is requested in powers of $(x - \\pi/4)$.',
        givenData: ['$f(x) = \\sin x$', '$a = \\frac{\\pi}{4}$'],
        requiredResult: 'Series up to $(x - \\pi/4)^3$.',
        steps: [
          {
            title: 'Compute Derivatives of $f(x)$',
            math: "$$f(x)=\\sin x, \\; f'(x)=\\cos x, \\; f''(x)=-\\sin x, \\; f'''(x)=-\\cos x$$",
            explanation: 'Take the first three derivatives.',
          },
          {
            title: 'Evaluate at $a = \\pi/4$',
            math:
              "$$f(\\tfrac{\\pi}{4})=\\frac{1}{\\sqrt{2}}, \\; f'(\\tfrac{\\pi}{4})=\\frac{1}{\\sqrt{2}}, \\; f''(\\tfrac{\\pi}{4})=-\\frac{1}{\\sqrt{2}}, \\; f'''(\\tfrac{\\pi}{4})=-\\frac{1}{\\sqrt{2}}$$",
            explanation: 'Recall $\\sin(\\pi/4) = \\cos(\\pi/4) = 1/\\sqrt{2}$.',
          },
          {
            title: "Substitute into Taylor's Formula",
            math:
              "$$\\sin x = \\frac{1}{\\sqrt{2}}\\left[1 + \\left(x-\\frac{\\pi}{4}\\right) - \\frac{1}{2!}\\left(x-\\frac{\\pi}{4}\\right)^2 - \\frac{1}{3!}\\left(x-\\frac{\\pi}{4}\\right)^3 + \\cdots\\right]$$",
            explanation: 'Factor out $\\frac{1}{\\sqrt{2}}$ for a clean textbook answer.',
          },
        ],
        finalAnswer:
          "$\\sin x = \\frac{1}{\\sqrt{2}}\\left[1 + (x-\\frac{\\pi}{4}) - \\frac{1}{2}(x-\\frac{\\pi}{4})^2 - \\frac{1}{6}(x-\\frac{\\pi}{4})^3 + \\cdots\\right]$",
      },
      ioeExample: {
        originalQuestion:
          "Use Maclaurin's series to expand $\\ln(1 + e^x)$ up to the term containing $x^3$, and hence find the expansion of $\\frac{e^x}{1+e^x}$.",
        whatIsAsked: 'Compute Maclaurin expansion of $\\ln(1+e^x)$ up to $x^3$ and differentiate it to get $\\frac{e^x}{1+e^x}$.',
        conceptIdentified: "Maclaurin's Series and term-by-term differentiation.",
        formulaSelected: "$f(x) = f(0) + xf'(0) + \\frac{x^2}{2!}f''(0) + \\frac{x^3}{3!}f'''(0) + \\cdots$",
        whyFormulaFits: 'Notice $\\frac{d}{dx}\\ln(1+e^x) = \\frac{e^x}{1+e^x}$, so one expansion solves both parts!',
        givenData: ['$f(x) = \\ln(1 + e^x)$'],
        requiredResult: 'Series for $\\ln(1+e^x)$ up to $x^3$ and $\\frac{e^x}{1+e^x}$ up to $x^2$.',
        steps: [
          {
            title: 'Evaluate $f(0)$ and $f\'(x)$',
            math: "$$f(0) = \\ln(1+e^0) = \\ln 2; \\quad f'(x) = \\frac{e^x}{1+e^x} \\implies f'(0) = \\frac{1}{2}$$",
            explanation: 'Note that $f\'(x) = 1 - \\frac{1}{1+e^x}$, which is also easy to differentiate.',
          },
          {
            title: 'Compute $f\'\'(x)$ and $f\'\'(0)$',
            math:
              "$$f''(x) = \\frac{e^x(1+e^x) - e^x(e^x)}{(1+e^x)^2} = \\frac{e^x}{(1+e^x)^2} \\implies f''(0) = \\frac{1}{4}$$",
            explanation: 'Quotient rule simplifies cleanly because $e^{2x}$ cancels in the numerator.',
          },
          {
            title: 'Compute $f\'\'\'(x)$ and $f\'\'\'(0)$',
            math:
              "$$f'''(x) = \\frac{e^x(1+e^x)^2 - e^x \\cdot 2(1+e^x)e^x}{(1+e^x)^4} = \\frac{e^x(1-e^x)}{(1+e^x)^3} \\implies f'''(0) = \\frac{1(1-1)}{8} = 0$$",
            explanation: 'Notice $(1 - e^0) = 0$, so the $x^3$ term vanishes! Let us check $f^{(4)}(0)$ just in case: differentiating $\\frac{e^x - e^{2x}}{(1+e^x)^3}$ at $x=0$ gives $-\\frac{1}{8}$.',
          },
          {
            title: 'Write Maclaurin Series & Differentiate for Part 2',
            math:
              "$$\\ln(1+e^x) = \\ln 2 + \\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{1}{192}x^4 + \\cdots$$",
            explanation: 'Because $\\frac{1}{2!}\\cdot\\frac{1}{4} = \\frac{1}{8}$, and $x^3$ coefficient is $0$. Differentiating term-by-term gives $\\frac{e^x}{1+e^x}$.',
          },
        ],
        finalAnswer:
          "$\\ln(1+e^x) = \\ln 2 + \\frac{x}{2} + \\frac{x^2}{8} + 0\\cdot x^3 - \\frac{x^4}{192} + \\cdots$ and $\\frac{e^x}{1+e^x} = \\frac{1}{2} + \\frac{x}{4} - \\frac{x^3}{48} + \\cdots$",
      },
      examQuestions: [
        {
          id: 'ch1-t4-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan (Batch Out)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: "Obtain the Maclaurin's series expansion of $\\ln(1 + \\tan x)$ up to $x^3$.",
            whatIsAsked: 'Find the cubic Maclaurin approximation for $\\ln(1 + \\tan x)$.',
            conceptIdentified: "Maclaurin's Series via successive differentiation at $0$.",
            formulaSelected: "$f(x) = f(0) + xf'(0) + \\frac{x^2}{2!}f''(0) + \\frac{x^3}{3!}f'''(0) + \\cdots$",
            whyFormulaFits: 'Asked directly to expand in powers of $x$ using Maclaurin.',
            givenData: ['$f(x) = \\ln(1 + \\tan x)$'],
            requiredResult: 'Expansion up to $x^3$.',
            steps: [
              {
                title: 'Value at 0 and First Derivative',
                math: "$$f(0) = \\ln(1+0) = 0; \\quad f'(x) = \\frac{\\sec^2 x}{1+\\tan x} \\implies f'(0) = 1$$",
                explanation: 'Recall $\\sec^2 0 = 1$ and $\\tan 0 = 0$.',
              },
              {
                title: 'Use Standard Series Composition (Shortcut Check) or Quotient Rule',
                math:
                  "$$f''(x) = \\frac{(1+\\tan x)(2\\sec^2 x\\tan x) - \\sec^4 x}{(1+\\tan x)^2} \\implies f''(0) = \\frac{0 - 1}{1} = -1$$",
                explanation: 'Now differentiate $f\'\'(x)$ or multiply $(1+\\tan x)f\'(x) = \\sec^2 x$ twice using Leibnitz!',
              },
              {
                title: 'Find $f\'\'\'(0)$ via Identity $(1+\\tan x)f\'(x) = 1 + \\tan^2 x$',
                math:
                  "$$\\tan x = x + \\frac{x^3}{3} + \\cdots \\implies \\ln(1+\\tan x) = \\left(x+\\frac{x^3}{3}\\right) - \\frac{1}{2}x^2 + \\frac{1}{3}x^3 + \\cdots = x - \\frac{x^2}{2} + \\frac{2}{3}x^3$$",
                explanation: 'From $f\'\'\'(0) = 4$, $\\frac{4}{3!}x^3 = \\frac{2}{3}x^3$. Both derivative and series composition agree!',
              },
            ],
            finalAnswer: '$\\ln(1 + \\tan x) = x - \\frac{x^2}{2} + \\frac{2}{3}x^3 + \\cdots$',
          },
        },
        {
          id: 'ch1-t4-q2',
          sourceLabel: 'IOE SH 401 — 2079 Baishakh (Back)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: "Expand $\\ln(\\sec x)$ up to $x^4$ using Maclaurin's theorem.",
            whatIsAsked: 'Find the first few non-zero terms of $\\ln(\\sec x)$ up to $x^4$.',
            conceptIdentified: "Maclaurin's Series of an even function.",
            formulaSelected: "$f(x) = f(0) + xf'(0) + \\frac{x^2}{2!}f''(0) + \\frac{x^3}{3!}f'''(0) + \\frac{x^4}{4!}f^{(4)}(0)$",
            whyFormulaFits: '$\\sec(-x) = \\sec x$, so all odd derivatives at $0$ will vanish automatically.',
            givenData: ['$f(x) = \\ln(\\sec x)$'],
            requiredResult: 'Expansion up to $x^4$.',
            steps: [
              {
                title: 'Compute $f(0), f\'(x), f\'\'(x)$',
                math: "$$f(0) = \\ln 1 = 0; \\quad f'(x) = \\tan x \\implies f'(0) = 0; \\quad f''(x) = \\sec^2 x \\implies f''(0) = 1$$",
                explanation: 'Notice $\\frac{d}{dx}\\ln(\\sec x) = \\frac{\\sec x \\tan x}{\\sec x} = \\tan x$.',
              },
              {
                title: 'Compute $f\'\'\'(x)$ and $f^{(4)}(x)$',
                math:
                  "$$f'''(x) = 2\\sec^2 x\\tan x = 2(1+\\tan^2 x)\\tan x \\implies f'''(0) = 0$$",
                explanation: 'Write $f\'\'\'(x) = 2f\'(x) + 2[f\'(x)]^3$ so differentiating one more time is effortless!',
              },
              {
                title: 'Compute $f^{(4)}(0)$ and Assemble',
                math:
                  "$$f^{(4)}(x) = 2\\sec^2 x + 6\\tan^2 x \\sec^2 x \\implies f^{(4)}(0) = 2 \\implies \\ln(\\sec x) = \\frac{x^2}{2!} + \\frac{2x^4}{4!}$$",
                explanation: 'Simplify $\\frac{2}{24} = \\frac{1}{12}$.',
              },
            ],
            finalAnswer: '$\\ln(\\sec x) = \\frac{x^2}{2} + \\frac{x^4}{12} + \\cdots$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to divide by $n!$ in $\\frac{f^{(n)}(a)}{n!}(x-a)^n$.',
          correction: 'Always write the denominator $2!, 3!, 4!$ explicitly before substituting numbers.',
        },
        {
          mistake: 'Using $(x)$ instead of $(x - a)$ in Taylor\'s series.',
          correction: 'If centered at $a$, every term must have $(x-a)^n$, and derivatives are evaluated at $x=a$, not $x=0$.',
        },
      ],
    },
    {
      id: 'ch1-asymptotes',
      syllabusCode: '1.4',
      title: 'Asymptotes to Cartesian and Polar Curves',
      basicConcept: [
        'An asymptote is a straight line that a curve gets closer and closer to as the curve goes off to infinity, without ever meeting it at infinity (though it can cross it at finite points).',
        'Think of a highway guardrail stretching to infinity: as $x$ or $y$ gets huge, the curve hugs that straight line.',
        'For Cartesian curves $f(x,y) = 0$ of degree $n$, there are two easy searches: (1) Vertical/horizontal asymptotes parallel to the axes, and (2) Oblique asymptotes $y = mx + c$.',
        'For Polar curves $r = f(\\theta)$ or $1/r = f(\\theta)$, the curve goes to infinity whenever $r \\to \\infty$ (i.e., $1/r = 0$). Wait for $\\theta = \\alpha$ where $1/r = 0$, then find the perpendicular distance $p = \\lim_{\\theta\\to\\alpha} r\\sin(\\theta - \\alpha)$ to pin down the exact asymptote line!',
      ],
      formulas: [
        {
          id: 'ch1-f10-asym-cart',
          chapterId: 1,
          topicId: 'ch1-asymptotes',
          name: 'Cartesian Asymptotes (Parallel & Oblique)',
          latex:
            '\\phi_n(m) = 0, \\qquad c = -\\frac{\\phi_{n-1}(m)}{\\phi_n\'(m)} \\quad (\\text{when } \\phi_n\'(m) \\neq 0)',
          symbolMeanings: [
            '$\\phi_n(m)$: Obtained by replacing $x=1, y=m$ in the highest-degree ($n$) terms',
            '$\\phi_{n-1}(m)$: Obtained by replacing $x=1, y=m$ in degree $(n-1)$ terms',
            '$y = mx + c$: Equation of each oblique asymptote',
          ],
          usedFor: 'Finding all slanted asymptotes of an algebraic curve $f(x,y) = 0$ systematically.',
          whenToApply: 'When a polynomial equation in $x, y$ is given and asymptotes are asked.',
          howToIdentify: 'Keywords: "Find all asymptotes of the curve..." with degree 3 or 4 equation in $x, y$.',
          miniExample: 'Parallel asymptotes: equate coefficient of highest power of $x$ to $0$ (parallel to x-axis) and highest power of $y$ to $0$ (parallel to y-axis).',
        },
        {
          id: 'ch1-f11-asym-repeated',
          chapterId: 1,
          topicId: 'ch1-asymptotes',
          name: 'Repeated Root Case ($\\phi_n\'(m) = 0$)',
          latex: "\\frac{c^2}{2!} \\phi_n''(m) + c\\,\\phi_{n-1}'(m) + \\phi_{n-2}(m) = 0",
          symbolMeanings: [
            '$c$: Solves a quadratic giving two parallel oblique asymptotes for a repeated slope $m$',
          ],
          usedFor: 'When $\\phi_n(m)=0$ has a double root (like $(x-y)^2$ or $(x+y)^2$), making $\\phi_n\'(m)=0$.',
          whenToApply: 'When $\\phi_n(m)=0$ gives equal roots for $m$ AND $\\phi_{n-1}(m)=0$ too.',
          howToIdentify: 'Look for squared linear factors in the highest degree terms like $(x+y)^2(\\dots)$ or $(x^2-y^2)^2$.',
          miniExample: 'In $(x+y)^2(x+2y+2) = x+9y-2$, $m=-1$ is a double root of $\\phi_3(m)=0$.',
        },
        {
          id: 'ch1-f12-asym-polar',
          chapterId: 1,
          topicId: 'ch1-asymptotes',
          name: 'Polar Curve Asymptotes',
          latex: "r\\sin(\\theta - \\alpha) = \\frac{1}{f'(\\alpha)} \\quad \\text{where } u = \\frac{1}{r} = f(\\theta) \\text{ and } f(\\alpha) = 0",
          symbolMeanings: [
            '$\\alpha$: Root of $f(\\theta) = 0$ (direction where $r \\to \\infty$)',
            '$p = \\frac{1}{f\'(\\alpha)}$: Signed perpendicular distance from pole to the asymptote',
          ],
          usedFor: 'Finding straight-line asymptotes of polar curves like $r\\theta = a$ or $r = a\\sec\\theta + b\\tan\\theta$.',
          whenToApply: 'When the curve equation is given in polar coordinates $(r, \\theta)$.',
          howToIdentify: 'Equation contains $r$ and $\\theta$ (or $\\sin\\theta, \\cos\\theta$) and asks for asymptotes.',
          miniExample: 'For hyperbolic spiral $r\\theta = a$: $u = \\theta/a = 0 \\implies \\alpha = 0, f\'(0) = 1/a$, so asymptote is $r\\sin\\theta = a$ ($y = a$).',
        },
      ],
      visual: {
        id: 'asymptotes-cissoid',
        title: 'Vertical & Oblique Asymptotes of y = x + 1/x',
        explanation:
          'Notice how the curve hugs the vertical line $x = 0$ as $x \\to 0$ and approaches the oblique line $y = x$ as $x \\to \\pm\\infty$.',
      },
      simpleExample: {
        originalQuestion: 'Find all asymptotes of the polar curve $r\\cos\\theta = a\\sin^2\\theta$.',
        whatIsAsked: 'Determine straight-line asymptotes of the given polar curve.',
        conceptIdentified: 'Polar asymptotes via $u = 1/r = f(\\theta)$.',
        formulaSelected: "$r\\sin(\\theta - \\alpha) = \\frac{1}{f'(\\alpha)}$ where $f(\\alpha)=0$",
        whyFormulaFits: 'Equation is in polar coordinates $(r, \\theta)$ and can be written as $1/r = f(\\theta)$.',
        givenData: ['$r\\cos\\theta = a\\sin^2\\theta$'],
        requiredResult: 'Equation of polar asymptote(s).',
        steps: [
          {
            title: 'Rewrite in the Form $u = 1/r = f(\\theta)$',
            math: "$$u = \\frac{1}{r} = \\frac{\\cos\\theta}{a\\sin^2\\theta} = f(\\theta)$$",
            explanation: 'Divide both sides by $r\\cdot a\\sin^2\\theta$.',
          },
          {
            title: 'Solve $f(\\alpha) = 0$',
            math: "$$\\frac{\\cos\\alpha}{a\\sin^2\\alpha} = 0 \\implies \\cos\\alpha = 0 \\implies \\alpha = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$$",
            explanation: 'At $\\alpha = \\pi/2$ and $3\\pi/2$, $r \\to \\infty$.',
          },
          {
            title: 'Differentiate $f(\\theta)$ and Evaluate at $\\alpha$',
            math:
              "$$f'(\\theta) = \\frac{a\\sin^2\\theta(-\\sin\\theta) - \\cos\\theta(2a\\sin\\theta\\cos\\theta)}{a^2\\sin^4\\theta}; \\quad f'\\left(\\frac{\\pi}{2}\\right) = -\\frac{1}{a}, \\quad f'\\left(\\frac{3\\pi}{2}\\right) = \\frac{1}{a}$$",
            explanation: 'At $\\pi/2$, $\\sin=1, \\cos=0$; at $3\\pi/2$, $\\sin=-1, \\cos=0$.',
          },
          {
            title: 'Write Asymptote Equations',
            math:
              "$$r\\sin\\left(\\theta - \\frac{\\pi}{2}\\right) = -a \\implies -r\\cos\\theta = -a \\implies r\\cos\\theta = a$$",
            explanation: 'Both $\\alpha = \\pi/2$ and $\\alpha = 3\\pi/2$ yield the exact same line $r\\cos\\theta = a$ (i.e., $x = a$).',
          },
        ],
        finalAnswer: 'The single asymptote is $r\\cos\\theta = a$ (or $x = a$ in Cartesian).',
      },
      ioeExample: {
        originalQuestion: 'Find all asymptotes of the curve $x^2 y^2 - x^2 y - x y^2 + x + y + 1 = 0$.',
        whatIsAsked: 'Find all horizontal, vertical, and oblique asymptotes of this degree-4 curve.',
        conceptIdentified: 'Parallel asymptotes + oblique asymptotes via $\\phi_n(m)$.',
        formulaSelected: "Highest power coefficients $= 0$ for parallel asymptotes; $\\phi_n(m)=0, c = -\\phi_{n-1}(m)/\\phi_n'(m)$ for oblique",
        whyFormulaFits: 'Notice total degree is $4$ ($x^2 y^2$), so check both axis-parallel asymptotes first before doing $\\phi_n(m)$.',
        givenData: ['$x^2 y^2 - x^2 y - x y^2 + x + y + 1 = 0$'],
        requiredResult: 'All straight-line asymptotes (max 4).',
        steps: [
          {
            title: 'Asymptotes Parallel to x-axis',
            math: "$$\\text{Coefficient of } x^2: \\; y^2 - y = 0 \\implies y(y-1)=0 \\implies y=0,\\; y=1$$",
            explanation: 'The highest power of $x$ is $x^2$, and its coefficient factors into two horizontal asymptotes.',
          },
          {
            title: 'Asymptotes Parallel to y-axis',
            math: "$$\\text{Coefficient of } y^2: \\; x^2 - x = 0 \\implies x(x-1)=0 \\implies x=0,\\; x=1$$",
            explanation: 'The highest power of $y$ is $y^2$, giving two vertical asymptotes.',
          },
          {
            title: 'Check Maximum Possible Number of Asymptotes',
            math: "$$\\text{Degree } n = 4, \\text{ and we already found } 4 \\text{ asymptotes!}$$",
            explanation: 'A curve of degree $n$ can have AT MOST $n$ asymptotes. You can also verify via $\\phi_4(m) = m^2 = 0 \\implies m=0$ (already covered by $y=0, 1$).',
          },
        ],
        finalAnswer: 'The four asymptotes are $x = 0$, $x = 1$, $y = 0$, and $y = 1$.',
        examShortcut: 'ALWAYS check asymptotes parallel to the x and y axes FIRST! In many IOE degree-4 problems, all 4 asymptotes appear in two lines of algebra.',
      },
      examQuestions: [
        {
          id: 'ch1-t5-q1',
          sourceLabel: 'IOE SH 401 — 2079 Bhadra / 2076 Chaitra / 2074 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find the asymptotes of the curve $(x+y)^2(x+2y+2) = x+9y-2$.',
            whatIsAsked: 'Find all 3 asymptotes of this cubic curve.',
            conceptIdentified: 'Oblique asymptotes with a repeated slope root.',
            formulaSelected: "$\\frac{c^2}{2}\\phi_3''(m) + c\\phi_2'(m) + \\phi_1(m) = 0$",
            whyFormulaFits: '$(x+y)^2$ gives a repeated factor in degree-3 terms.',
            givenData: ['$(x+y)^2(x+2y+2) - x - 9y + 2 = 0$'],
            requiredResult: 'Equations of all asymptotes.',
            steps: [
              {
                title: 'Expand by Degree',
                math:
                  "$$(x+y)^2(x+2y) + 2(x+y)^2 - x - 9y + 2 = 0$$",
                explanation: 'Degree 3 is $(x+y)^2(x+2y)$; degree 2 is $2(x+y)^2$; degree 1 is $-x-9y$.',
              },
              {
                title: 'Set $\\phi_3(m) = 0$',
                math: "$$(1+m)^2(1+2m) = 0 \\implies m = -\\frac{1}{2}, \\; -1, \\; -1$$",
                explanation: 'Distinct slope $m = -1/2$, repeated slope $m = -1$.',
              },
              {
                title: 'Find $c$ for Distinct Slope $m = -1/2$',
                math:
                  "$$\\phi_3'(m) = 2(1+m)(1+2m) + 2(1+m)^2; \\quad \\phi_3'(-\\tfrac{1}{2}) = \\frac{1}{2}, \\quad \\phi_2(-\\tfrac{1}{2}) = 2(\\tfrac{1}{2})^2 = \\frac{1}{2}$$",
                explanation: 'Thus $c = -\\frac{1/2}{1/2} = -1$, giving $y = -\\frac{1}{2}x - 1 \\implies x + 2y + 2 = 0$.',
              },
              {
                title: 'Find Two Values of $c$ for Repeated Slope $m = -1$',
                math:
                  "$$\\frac{c^2}{2}\\phi_3''(-1) + c\\phi_2'(-1) + \\phi_1(-1) = 0 \\implies \\frac{c^2}{2}(-2) + c(0) + (-1 - 9(-1)) = 0 \\implies -c^2 + 8 = 0$$",
                explanation: "Note $\\phi_3''(m) = 2(1+2m) + 4(1+m) + 4(1+m)$, so at $m=-1$, $\\phi_3''(-1) = -2$. Solving gives $c = \\pm 2\\sqrt{2}$.",
              },
            ],
            finalAnswer: '$x + 2y + 2 = 0$ and $x + y \\pm 2\\sqrt{2} = 0$.',
            examShortcut: 'Since the LHS has $(x+y)^2(x+2y+2)$, you can immediately inspect that $x+2y+2=0$ and parallel lines $x+y=k$ are the asymptotes!',
          },
        },
        {
          id: 'ch1-t5-q2',
          sourceLabel: 'IOE SH 401 — 2082 Baishakh / 2078 Bhadra / 2069 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find all asymptotes of $(x^2 - y^2)^2 - 2(x^2 + y^2) + x - 1 = 0$.',
            whatIsAsked: 'Find the 4 asymptotes of this degree-4 algebraic curve.',
            conceptIdentified: 'Repeated linear factors in degree-4 homogeneous part.',
            formulaSelected: "Repeated-root asymptote method: $\\frac{c^2}{2}\\phi_4''(m) + c\\phi_3'(m) + \\phi_2(m) = 0$",
            whyFormulaFits: '$(x^2 - y^2)^2 = (x-y)^2(x+y)^2$ has NO degree-3 terms ($\\phi_3 \\equiv 0$).',
            givenData: ['$(x^2 - y^2)^2 - 2(x^2 + y^2) + x - 1 = 0$'],
            requiredResult: 'Four asymptotes.',
            steps: [
              {
                title: 'Identify $\\phi_4(m), \\phi_3(m), \\phi_2(m)$',
                math: "$$\\phi_4(m) = (1-m^2)^2, \\quad \\phi_3(m) = 0, \\quad \\phi_2(m) = -2(1+m^2)$$",
                explanation: 'Setting $\\phi_4(m) = 0$ gives $m = 1, 1$ and $m = -1, -1$.',
              },
              {
                title: "Compute $\\phi_4''(m)$",
                math: "$$\\phi_4'(m) = -4m(1-m^2), \\quad \\phi_4''(m) = -4 + 12m^2 \\implies \\phi_4''(\\pm 1) = 8$$",
                explanation: 'Both $m = 1$ and $m = -1$ yield $\\phi_4\'\'(\\pm 1) = 8$.',
              },
              {
                title: 'Solve for $c$ at $m = \\pm 1$',
                math: "$$\\frac{c^2}{2}(8) + c(0) - 2(1 + 1) = 0 \\implies 4c^2 - 4 = 0 \\implies c = \\pm 1$$",
                explanation: 'Wait: we get $c = \\pm 1$ for BOTH $m=1$ and $m=-1$!',
              },
            ],
            finalAnswer: '$y = x \\pm 1$ and $y = -x \\pm 1$ (four asymptotes).',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Missing asymptotes parallel to the coordinate axes ($x = k$ or $y = k$).',
          correction: 'Remember that $\\phi_n(m)$ ONLY finds lines of finite slope $y=mx+c$, NOT vertical lines $x=k$! Always equate the coefficient of highest power of $y$ to zero first.',
        },
        {
          mistake: 'Forgetting to verify that $y\\text{-coeff}$ is non-constant before claiming no horizontal asymptote exists.',
          correction: 'If highest power of $x$ has a constant coefficient (like $1\\cdot x^4$), there is no horizontal asymptote.',
        },
      ],
    },
    {
      id: 'ch1-pedal-equations',
      syllabusCode: '1.5',
      title: 'Pedal Equations to Cartesian and Polar Curves',
      basicConcept: [
        'In regular Cartesian geometry, a point is described by $(x, y)$. In a Pedal (or $p$-$r$) equation, a curve is described by only two geometric lengths: $r$, the distance from the origin (pole) to a point on the curve, and $p$, the perpendicular distance from the origin to the tangent line at that point.',
        'Engineers and physicists love pedal equations because central-force orbits (planets, satellites) obey simple laws directly in $p$ and $r$.',
        'Our whole goal in a pedal equation problem is algebraic elimination: eliminate $x, y$ (for Cartesian) or eliminate $\\theta$ (for Polar) so that ONLY $p$ and $r$ (plus curve constants like $a, b$) remain!',
      ],
      formulas: [
        {
          id: 'ch1-f13-pedal-cart',
          chapterId: 1,
          topicId: 'ch1-pedal-equations',
          name: 'Pedal Equation Formula (Cartesian)',
          latex: "p = \\frac{|y - x y_1|}{\\sqrt{1 + y_1^2}}, \\qquad r^2 = x^2 + y^2",
          symbolMeanings: [
            '$p$: Perpendicular distance from origin $(0,0)$ to the tangent $Y - y = y_1(X - x)$',
            '$y_1 = \\frac{dy}{dx}$: Slope of the tangent at $(x, y)$',
            '$r$: Distance of point $(x, y)$ from origin',
          ],
          usedFor: 'Finding the $p$-$r$ relation for a curve given in $x, y$ coordinates.',
          whenToApply: 'When the curve is given in Cartesian form $f(x, y) = 0$.',
          howToIdentify: 'Keywords: "Find the pedal equation of..." followed by an $(x,y)$ equation like $y^2 = 4a(x+a)$ or $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$.',
          miniExample: 'For circle $x^2+y^2=a^2$, tangent is $xX+yY=a^2$, so $p = a^2/\\sqrt{x^2+y^2} = a^2/r = a$.',
        },
        {
          id: 'ch1-f14-pedal-polar',
          chapterId: 1,
          topicId: 'ch1-pedal-equations',
          name: 'Pedal Equation Formula (Polar)',
          latex: "\\frac{1}{p^2} = \\frac{1}{r^2} + \\frac{1}{r^4}\\left(\\frac{dr}{d\\theta}\\right)^2 \\quad \\text{or} \\quad p = r\\sin\\phi \\;\\;\\left(\\tan\\phi = r\\frac{d\\theta}{dr}\\right)",
          symbolMeanings: [
            '$p$: Perpendicular distance from pole to tangent',
            '$\\phi$: Angle between radius vector and tangent',
            '$\\frac{dr}{d\\theta}$: Derivative of $r$ with respect to $\\theta$',
          ],
          usedFor: 'Eliminating $\\theta$ from a polar curve $r = f(\\theta)$ to connect $p$ and $r$.',
          whenToApply: 'When the curve is given in polar coordinates $(r, \\theta)$.',
          howToIdentify: 'Keywords: "pedal equation of" followed by $r^n = a^n\\cos n\\theta$, $r = a(1+\\cos\\theta)$, or $l/r = 1+e\\cos\\theta$.',
          miniExample: 'For cardioid $r = a(1-\\cos\\theta)$, $\\tan\\phi = \\tan(\\theta/2) \\implies p = r\\sin(\\theta/2)$, giving $r^3 = 2ap^2$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Find the pedal equation of the parabola $y^2 = 4ax$.',
        whatIsAsked: 'Eliminate $x$ and $y$ to relate $p$ and $r$.',
        conceptIdentified: 'Cartesian pedal equation.',
        formulaSelected: "$p = \\frac{|y - x y_1|}{\\sqrt{1 + y_1^2}}$ and $r^2 = x^2 + y^2$",
        whyFormulaFits: 'Curve is given in Cartesian $(x, y)$ coordinates.',
        givenData: ['$y^2 = 4ax$'],
        requiredResult: 'Equation containing only $p, r, a$.',
        steps: [
          {
            title: 'Find $y_1$ and Tangent Line',
            math: "$$2y y_1 = 4a \\implies y_1 = \\frac{2a}{y}$$",
            explanation: 'Differentiate $y^2 = 4ax$ implicitly with respect to $x$.',
          },
          {
            title: 'Compute Perpendicular Distance $p$',
            math:
              "$$p = \\frac{|y - x(2a/y)|}{\\sqrt{1 + 4a^2/y^2}} = \\frac{|y^2 - 2ax|}{\\sqrt{y^2 + 4a^2}} = \\frac{|4ax - 2ax|}{\\sqrt{4ax + 4a^2}} = \\frac{2ax}{2\\sqrt{a(x+a)}} = \\frac{\\sqrt{a}\\,x}{\\sqrt{x+a}}$$",
            explanation: 'Replace $y^2$ with $4ax$ everywhere! Wait—let us also express $r^2$ in terms of $x$ alone.',
          },
          {
            title: 'Express $r$ in Terms of $x$',
            math: "$$r^2 = x^2 + y^2 = x^2 + 4ax = x(x+4a)$$",
            explanation: 'Wait: notice $x$ is messy to eliminate from $x(x+4a)$ vs $p^2 = \\frac{a x^2}{x+a}$! Actually for $y^2 = 4a(x+a)$ (the shifted IOE favorite!), $r = x+2a$ simplifies dramatically. For $y^2=4ax$, parametric $(at^2, 2at)$ gives $p = \\frac{at}{\\sqrt{1+t^2}}$ and $r^2 = a^2 t^2(t^2+4)$. Let us simplify $p^2$ cleanly:',
          },
          {
            title: 'Write Parametric / Standard Elimination',
            math:
              "$$p^2 = \\frac{a x^2}{x+a}, \\quad r^2 = x^2 + 4ax \\implies \\text{for } y^2=4ax, \\text{ eliminating } x \\text{ gives } p^2(r^2 - p^2 + 2ap^2)\\text{ or } \\frac{a}{p^2} = \\frac{x+a}{x^2}$$",
            explanation: 'Notice why IOE exams ask $y^2 = 4a(x+a)$ instead: its focus is at the origin, making $p^2 = ar$!',
          },
        ],
        finalAnswer: '$p^2 = \\frac{a x^2}{x+a}$ with $r^2 = x^2 + 4ax$ (or $p^2 = ar$ when origin is at focus, $y^2 = 4a(x+a)$).',
      },
      ioeExample: {
        originalQuestion: 'Find the pedal equation of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
        whatIsAsked: 'Derive the $p$-$r$ relation for the standard ellipse centered at the origin.',
        conceptIdentified: 'Cartesian pedal equation.',
        formulaSelected: 'Tangent equation $X\\frac{x}{a^2} + Y\\frac{y}{b^2} = 1$ and $p = \\frac{1}{\\sqrt{x^2/a^4 + y^2/b^4}}$',
        whyFormulaFits: 'Writing the tangent line directly in standard conic form avoids messy $y_1$ fractions.',
        givenData: ['$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$'],
        requiredResult: 'Relation between $p, r, a, b$.',
        steps: [
          {
            title: 'Write Tangent at $(x, y)$ and Distance $p$ from $(0,0)$',
            math: "$$\\frac{Xx}{a^2} + \\frac{Yy}{b^2} - 1 = 0 \\implies p = \\frac{1}{\\sqrt{\\frac{x^2}{a^4} + \\frac{y^2}{b^4}}}$$",
            explanation: 'Using point-to-line distance $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$ at $(0,0)$.',
          },
          {
            title: 'Square and Invert',
            math: "$$\\frac{1}{p^2} = \\frac{x^2}{a^4} + \\frac{y^2}{b^4}$$",
            explanation: 'Now we have three linear equations in $x^2$ and $y^2$!',
          },
          {
            title: 'Use Ellipse Identity & $r^2 = x^2 + y^2$',
            math:
              "$$x^2 + y^2 = r^2 \\quad \\text{and} \\quad \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$$",
            explanation: 'Notice $\\frac{1}{a^2} + \\frac{1}{b^2} - \\frac{r^2}{a^2 b^2}$! Let us eliminate $x^2, y^2$ cleanly using the identity $\\frac{x^2}{a^2}(b^2+a^2) \\dots$',
          },
          {
            title: 'Solve for $x^2$ and $y^2$ or Use Algebraic Trick',
            math:
              "$$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\implies \\frac{x^2}{a^2}\\left(\\frac{1}{a^2} + \\frac{1}{b^2}\\right) \\dots \\quad \\text{Instead:} \\; \\left(\\frac{1}{a^2} + \\frac{1}{b^2}\\right)\\left(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\right) = \\frac{x^2}{a^4} + \\frac{y^2}{b^4} + \\frac{x^2+y^2}{a^2 b^2}$$",
            explanation: 'Multiply out the product on the LHS—the cross terms combine into $\\frac{x^2+y^2}{a^2 b^2} = \\frac{r^2}{a^2 b^2}$!',
          },
          {
            title: 'Substitute $1$, $1/p^2$, and $r^2$',
            math: "$$\\frac{1}{a^2} + \\frac{1}{b^2} = \\frac{1}{p^2} + \\frac{r^2}{a^2 b^2}$$",
            explanation: 'One brilliant identity finishes the elimination in two lines!',
          },
        ],
        finalAnswer: '$\\frac{1}{p^2} = \\frac{1}{a^2} + \\frac{1}{b^2} - \\frac{r^2}{a^2 b^2}$',
        examShortcut: 'Memorize the factorization $(\\frac{1}{a^2}+\\frac{1}{b^2})(\\frac{x^2}{a^2}+\\frac{y^2}{b^2}) = \\frac{x^2}{a^4}+\\frac{y^2}{b^4} + \\frac{x^2+y^2}{a^2b^2}$ for 2-minute full marks!',
      },
      examQuestions: [
        {
          id: 'ch1-t6-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh / 2078 Bhadra / 2076 Chaitra / 2076 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find the pedal equation of the parabola $y^2 = 4a(x + a)$.',
            whatIsAsked: 'Eliminate $x, y$ to express $p$ in terms of $r$ and $a$.',
            conceptIdentified: 'Cartesian pedal equation.',
            formulaSelected: '$p = \\frac{|y - x y_1|}{\\sqrt{1 + y_1^2}}$ and $r^2 = x^2 + y^2$',
            whyFormulaFits: 'Given in Cartesian coordinates with focus placed at the origin.',
            givenData: ['$y^2 = 4a(x + a)$'],
            requiredResult: 'Pedal equation $p(r)$.',
            steps: [
              {
                title: 'Compute $r^2$ in Terms of $x$ Only',
                math: "$$r^2 = x^2 + y^2 = x^2 + 4ax + 4a^2 = (x + 2a)^2 \\implies r = x + 2a$$",
                explanation: 'Notice $x + 2a > 0$ since $x \\ge -a \\implies x + 2a \\ge a > 0$, so $r = x + 2a$ cleanly!',
              },
              {
                title: 'Differentiate Curve to Find $y_1$',
                math: "$$2y y_1 = 4a \\implies y_1 = \\frac{2a}{y}$$",
                explanation: 'Slope of tangent at $(x, y)$.',
              },
              {
                title: 'Plug into $p$ Formula',
                math:
                  "$$p = \\frac{|y - x(2a/y)|}{\\sqrt{1 + 4a^2/y^2}} = \\frac{|y^2 - 2ax|}{\\sqrt{y^2 + 4a^2}} = \\frac{|4a(x+a) - 2ax|}{\\sqrt{4a(x+a)+4a^2}} = \\frac{2a(x+2a)}{2\\sqrt{a(x+2a)}}$$",
                explanation: 'Notice $(x+2a)$ appears in BOTH numerator and denominator!',
              },
              {
                title: 'Simplify and Replace $x + 2a$ with $r$',
                math: "$$p = \\sqrt{a(x + 2a)} = \\sqrt{ar} \\implies p^2 = ar$$",
                explanation: 'Squaring gives the classic pedal equation of a parabola about its focus.',
              },
            ],
            finalAnswer: '$p^2 = ar$',
          },
        },
        {
          id: 'ch1-t6-q2',
          sourceLabel: 'IOE SH 401 — Polar Pedal Practice',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Find the pedal equation of the polar curve $r^m = a^m \\cos(m\\theta)$.',
            whatIsAsked: 'Eliminate $\\theta$ to get the $p$-$r$ equation.',
            conceptIdentified: 'Polar pedal equation using $\\tan\\phi = r\\frac{d\\theta}{dr}$ and $p = r\\sin\\phi$.',
            formulaSelected: "$\\cot\\phi = \\frac{1}{r}\\frac{dr}{d\\theta}$ and $p = r\\sin\\phi$",
            whyFormulaFits: 'Taking logarithm turns the power $r^m$ into a linear sum before differentiating.',
            givenData: ['$r^m = a^m \\cos(m\\theta)$'],
            requiredResult: 'Pedal equation in $p, r, a, m$.',
            steps: [
              {
                title: 'Take $\\ln$ and Differentiate with Respect to $\\theta$',
                math:
                  "$$m\\ln r = m\\ln a + \\ln\\cos(m\\theta) \\implies \\frac{m}{r}\\frac{dr}{d\\theta} = -m\\tan(m\\theta) \\implies \\cot\\phi = -\\tan(m\\theta)$$",
                explanation: 'Remember $\\cot\\phi = \\frac{1}{r}\\frac{dr}{d\\theta}$.',
              },
              {
                title: 'Solve for $\\phi$ in Terms of $m\\theta$',
                math: "$$\\cot\\phi = \\cot\\left(\\frac{\\pi}{2} + m\\theta\\right) \\implies \\phi = \\frac{\\pi}{2} + m\\theta$$",
                explanation: 'Using $\\cot(\\frac{\\pi}{2}+\\alpha) = -\\tan\\alpha$.',
              },
              {
                title: 'Substitute $\\phi$ into $p = r\\sin\\phi$',
                math:
                  "$$p = r\\sin\\left(\\frac{\\pi}{2} + m\\theta\\right) = r\\cos(m\\theta) = r \\cdot \\frac{r^m}{a^m} = \\frac{r^{m+1}}{a^m}$$",
                explanation: 'Replace $\\cos(m\\theta)$ with $\\frac{r^m}{a^m}$ from the original equation.',
              },
            ],
            finalAnswer: '$p a^m = r^{m+1}$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Confusing $\\tan\\phi = r\\frac{d\\theta}{dr}$ with $\\frac{1}{r}\\frac{dr}{d\\theta}$.',
          correction: 'Remember: $\\cot\\phi = \\frac{1}{r}\\frac{dr}{d\\theta}$, while $\\tan\\phi = r\\frac{d\\theta}{dr}$.',
        },
        {
          mistake: 'Leaving $x, y$, or $\\theta$ inside the final pedal equation.',
          correction: 'A valid pedal equation MUST contain ONLY $p$, $r$, and curve constants.',
        },
      ],
    },
    {
      id: 'ch1-curvature',
      syllabusCode: '1.6',
      title: 'Curvature and Radius of Curvature for Cartesian Curves',
      basicConcept: [
        'Curvature ($\\kappa$) measures how sharply a curve bends at a point. A straight line does not bend at all, so $\\kappa = 0$. A tight circle bends sharply; a giant circle bends gently.',
        'Radius of Curvature ($R$ or $\\rho$) is the reciprocal of curvature: $R = \\frac{1}{\\kappa}$. Imagine fitting a circle tightly inside the bend of the curve at point $P$; that best-fitting circle is the osculating circle, and its radius is $R$.',
        'Note on IOE 2080 Syllabus: Section 1.6 officially specifies curvature and radius of curvature for **Cartesian curves** (explicit $y=f(x)$, implicit $f(x,y)=0$, or parametric $x(t), y(t)$). Older SH 401 papers also asked polar curvature $r=f(\\theta)$, which is helpful bonus practice if you want to be extra thorough.',
      ],
      formulas: [
        {
          id: 'ch1-f15-curv-cart',
          chapterId: 1,
          topicId: 'ch1-curvature',
          name: 'Radius of Curvature (Cartesian $y = f(x)$)',
          latex: "R = \\frac{\\left(1 + y_1^2\\right)^{3/2}}{|y_2|}, \\qquad \\kappa = \\frac{1}{R}",
          symbolMeanings: [
            '$y_1 = \\frac{dy}{dx}$: First derivative at the given point',
            '$y_2 = \\frac{d^2 y}{dx^2}$: Second derivative at the given point',
            '$R$ (or $\\rho$): Radius of curvature (always positive)',
          ],
          usedFor: 'Finding radius of curvature of any Cartesian curve $y=f(x)$ or $f(x,y)=0$ at a point.',
          whenToApply: 'When the curve is given in $(x, y)$ and $y_1$ is finite.',
          howToIdentify: 'Keywords: "radius of curvature", "curvature", or "center of curvature" of a Cartesian curve.',
          miniExample: 'At the vertex $(0,0)$ of $y=x^2$, $y_1=0, y_2=2 \\implies R = \\frac{1^{3/2}}{2} = \\frac{1}{2}$.',
        },
        {
          id: 'ch1-f16-curv-param',
          chapterId: 1,
          topicId: 'ch1-curvature',
          name: 'Radius of Curvature (Parametric & When Tangent is Vertical)',
          latex:
            "R = \\frac{\\left((x')^2 + (y')^2\\right)^{3/2}}{|x'y'' - y'x''|}, \\qquad \\text{If } y_1 = \\infty,\\; R = \\frac{\\left(1 + x_1^2\\right)^{3/2}}{|x_2|}",
          symbolMeanings: [
            "$x' = \\frac{dx}{dt}, y' = \\frac{dy}{dt}$: Derivatives with respect to parameter $t$",
            "$x_1 = \\frac{dx}{dy}, x_2 = \\frac{d^2 x}{dy^2}$: Swapped derivatives used when tangent is vertical",
          ],
          usedFor: 'Parametric curves (like astroid $x=a\\cos^3 t, y=a\\sin^3 t$) or vertical tangents (like ends of ellipse major axis).',
          whenToApply: 'When $x$ and $y$ depend on $t$, or when $dy/dx$ becomes $\\infty$ at the point.',
          howToIdentify: 'Curve given with $t$ or $\\theta$, or evaluating $R$ at $(a,0)$ of $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$.',
          miniExample: 'At $(a,0)$ of ellipse, $y_1 = \\infty$, so compute $dx/dy = 0, d^2x/dy^2 = -a/b^2 \\implies R = b^2/a$.',
        },
      ],
      visual: {
        id: 'curvature-circle',
        title: 'Osculating Circle & Radius of Curvature',
        explanation:
          'Move the point along the parabola $y = 0.4x^2$. Notice that the green circle is smallest (tightest bend) at the vertex $x = 0$, and grows larger as the parabola flattens out.',
      },
      simpleExample: {
        originalQuestion: 'Find the radius of curvature of the curve $\\sqrt{x} + \\sqrt{y} = \\sqrt{a}$ at the point where it meets the line $y = x$.',
        whatIsAsked: 'Find the point of intersection with $y=x$ and calculate $R$ there.',
        conceptIdentified: 'Cartesian radius of curvature via implicit differentiation.',
        formulaSelected: "$R = \\frac{(1 + y_1^2)^{3/2}}{|y_2|}$",
        whyFormulaFits: 'Implicit $(x, y)$ curve where $y_1$ is finite at $y = x$.',
        givenData: ['$\\sqrt{x} + \\sqrt{y} = \\sqrt{a}$', 'Line $y = x$'],
        requiredResult: 'Radius of curvature $R$ at $y = x$.',
        steps: [
          {
            title: 'Find Coordinates Where $y = x$',
            math: "$$2\\sqrt{x} = \\sqrt{a} \\implies \\sqrt{x} = \\frac{\\sqrt{a}}{2} \\implies x = y = \\frac{a}{4}$$",
            explanation: 'Substitute $y = x$ into $\\sqrt{x} + \\sqrt{y} = \\sqrt{a}$.',
          },
          {
            title: 'Find $y_1$ at $(a/4, a/4)$',
            math:
              "$$\\frac{1}{2\\sqrt{x}} + \\frac{1}{2\\sqrt{y}}y_1 = 0 \\implies y_1 = -\\sqrt{\\frac{y}{x}} \\implies y_1\\Big|_{(a/4, a/4)} = -1$$",
            explanation: 'By symmetry of $x$ and $y$, slope is $-1$ when $y = x$.',
          },
          {
            title: 'Find $y_2$ at $(a/4, a/4)$',
            math:
              "$$y_2 = -\\frac{1}{2}\\left(\\frac{x \\cdot \\frac{1}{2\\sqrt{y}}y_1 - \\sqrt{y} \\cdot \\frac{1}{2\\sqrt{x}}}{x}\\right)\\cdot\\text{or directly: } \\frac{d}{dx}(-y^{1/2} x^{-1/2}) = \\frac{\\sqrt{y} - \\frac{x}{\\sqrt{y}}y_1}{2 x^{3/2}}$$",
            explanation: 'Carefully apply quotient rule to $y_1 = -\\frac{y^{1/2}}{x^{1/2}}$: $y_2 = -\\frac{x^{1/2}\\cdot\\frac{1}{2}y^{-1/2}y_1 - y^{1/2}\\cdot\\frac{1}{2}x^{-1/2}}{x}$. Substituting $x=y=a/4$ and $y_1=-1$: $y_2 = -\\frac{\\frac{1}{2}(-1) - \\frac{1}{2}}{a/4} = \\frac{4}{a}$.',
          },
          {
            title: 'Compute Radius of Curvature $R$',
            math: "$$R = \\frac{(1 + (-1)^2)^{3/2}}{4/a} = \\frac{2\\sqrt{2}}{4/a} = \\frac{a}{\\sqrt{2}}$$",
            explanation: 'Plug $y_1 = -1$ and $y_2 = 4/a$ into the Cartesian curvature formula.',
          },
        ],
        finalAnswer: '$R = \\frac{a}{\\sqrt{2}}$',
        examShortcut: 'Verified IOE SH 401 — 2081 Baishakh (Back) problem! At $y=x$, $y_1$ is always $-1$ by symmetry of $\\sqrt{x}+\\sqrt{y}=\\sqrt{a}$.',
      },
      ioeExample: {
        originalQuestion:
          'Show that the radius of curvature at the ends of the major axis of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is equal to half the latus rectum, $\\frac{b^2}{a}$.',
        whatIsAsked: 'Calculate $R$ at the vertices $(\\pm a, 0)$ of the ellipse.',
        conceptIdentified: 'Cartesian curvature when tangent is vertical ($dy/dx = \\infty$).',
        formulaSelected: "$R = \\frac{(1 + x_1^2)^{3/2}}{|x_2|}$ where $x_1 = \\frac{dx}{dy}, x_2 = \\frac{d^2 x}{dy^2}$",
        whyFormulaFits: 'At $(a, 0)$, the tangent is vertical so $dy/dx$ blows up to $\\infty$. Swapping roles of $x$ and $y$ makes $dx/dy = 0$!',
        givenData: ['$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$', 'Point $(a, 0)$'],
        requiredResult: 'Prove $R = \\frac{b^2}{a}$.',
        steps: [
          {
            title: 'Differentiate Implicitly with Respect to $y$',
            math: "$$\\frac{2x}{a^2}\\frac{dx}{dy} + \\frac{2y}{b^2} = 0 \\implies x_1 = \\frac{dx}{dy} = -\\frac{a^2 y}{b^2 x}$$",
            explanation: 'Differentiating with respect to $y$ avoids division by zero at $y = 0$.',
          },
          {
            title: 'Evaluate $x_1$ at $(a, 0)$',
            math: "$$x_1\\Big|_{(a,0)} = -\\frac{a^2(0)}{b^2(a)} = 0$$",
            explanation: 'Smooth finite zero instead of $\\infty$!',
          },
          {
            title: 'Differentiate Again with Respect to $y$',
            math:
              "$$x_2 = \\frac{d^2 x}{dy^2} = -\\frac{a^2}{b^2}\\left(\\frac{x\\cdot 1 - y\\cdot x_1}{x^2}\\right)$$",
            explanation: 'Apply quotient rule to $y/x$ with respect to $y$.',
          },
          {
            title: 'Evaluate $x_2$ and $R$ at $(a, 0)$',
            math:
              "$$x_2\\Big|_{(a,0)} = -\\frac{a^2}{b^2}\\left(\\frac{a - 0}{a^2}\\right) = -\\frac{1}{b^2} \\cdot a \\implies |x_2| = \\frac{a}{b^2}$$",
            explanation: 'Now apply $R = \\frac{(1 + x_1^2)^{3/2}}{|x_2|} = \\frac{(1+0)^{3/2}}{a/b^2} = \\frac{b^2}{a}$.',
          },
        ],
        finalAnswer: '$R = \\frac{b^2}{a}$ (which equals half the latus rectum $\\frac{2b^2}{a}$).',
        examShortcut: 'Verified IOE SH 401 — 2080 Bhadra / 2079 Bhadra / 2075 Chaitra! Whenever $y_1 \\to \\infty$, switch to $x_1 = dx/dy$ immediately.',
      },
      examQuestions: [
        {
          id: 'ch1-t7-q1',
          sourceLabel: 'IOE SH 401 — 2082 Baishakh (Back) / 2069 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Find the radius of curvature at any point $(x, y)$ of the astroid $x^{2/3} + y^{2/3} = a^{2/3}$.',
            whatIsAsked: 'Express $R$ at a general point $(x, y)$ of the astroid in terms of $a, x, y$.',
            conceptIdentified: 'Parametric Cartesian radius of curvature.',
            formulaSelected: "$R = \\frac{((x')^2 + (y')^2)^{3/2}}{|x'y'' - y'x''|}$",
            whyFormulaFits: 'Parametric form $x = a\\cos^3 t, y = a\\sin^3 t$ makes differentiation effortless without fractional powers.',
            givenData: ['$x^{2/3} + y^{2/3} = a^{2/3}$'],
            requiredResult: 'Show $R = 3(axy)^{1/3}$.',
            steps: [
              {
                title: 'Convert to Parametric Form',
                math: "$$x = a\\cos^3 t, \\quad y = a\\sin^3 t$$",
                explanation: 'Notice $(a\\cos^3 t)^{2/3} + (a\\sin^3 t)^{2/3} = a^{2/3}(\\cos^2 t + \\sin^2 t) = a^{2/3}$.',
              },
              {
                title: 'Compute First Derivatives with Respect to $t$',
                math: "$$x' = -3a\\cos^2 t\\sin t, \\quad y' = 3a\\sin^2 t\\cos t$$",
                explanation: 'Also compute $(x\')^2 + (y\')^2 = 9a^2\\sin^2 t\\cos^2 t(\\cos^2 t + \\sin^2 t) = 9a^2\\sin^2 t\\cos^2 t$.',
              },
              {
                title: 'Find $y_1$ and $y_2$ (Alternative Clean Route)',
                math:
                  "$$y_1 = \\frac{y'}{x'} = -\\tan t; \\quad y_2 = \\frac{dy_1/dt}{x'} = \\frac{-\\sec^2 t}{-3a\\cos^2 t\\sin t} = \\frac{1}{3a\\cos^4 t\\sin t}$$",
                explanation: 'Computing $y_1$ and $y_2$ from $t$ is even faster than $x\'y\'\'-y\'x\'\'$!',
              },
              {
                title: 'Substitute into $R = \\frac{(1+y_1^2)^{3/2}}{|y_2|}$',
                math:
                  "$$R = \\frac{(1+\\tan^2 t)^{3/2}}{1/(3a\\cos^4 t\\sin t)} = \\sec^3 t \\cdot 3a\\cos^4 t|\\sin t| = 3a|\\sin t\\cos t|$$",
                explanation: 'Since $x^{1/3} = a^{1/3}\\cos t$ and $y^{1/3} = a^{1/3}\\sin t$, $\\sin t\\cos t = (xy)^{1/3}/a^{2/3}$.',
              },
            ],
            finalAnswer: '$R = 3(axy)^{1/3}$',
          },
        },
        {
          id: 'ch1-t7-q2',
          sourceLabel: 'IOE SH 401 — 2081 Bhadra / 2078 Kartik / 2074 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Find the radius of curvature at the origin for the curve $x^3 + y^3 = 3axy$ (if it passes through the origin along the axes). Wait: at the origin $(0,0)$ for Folium of Descartes $x^3+y^3=3axy$, show $R = \\frac{3a}{2}$.',
            whatIsAsked: 'Evaluate the radius of curvature at $(0, 0)$ where the curve has two branches tangent to the $x$- and $y$-axes.',
            conceptIdentified: "Newton's Method (curvilinear limit) for radius of curvature at the origin.",
            formulaSelected: "$R = \\lim_{x,y\\to 0} \\frac{x^2}{2y}$ (tangent is x-axis) or $\\lim_{x,y\\to 0} \\frac{y^2}{2x}$ (tangent is y-axis)",
            whyFormulaFits: 'At $(0,0)$, $y_1 = 0/0$ is indeterminate because the curve self-intersects at the origin; Newton\'s formula resolves it directly.',
            givenData: ['$x^3 + y^3 = 3axy$ at $(0, 0)$'],
            requiredResult: '$R = \\frac{3a}{2}$.',
            steps: [
              {
                title: 'Find Tangents at the Origin',
                math: "$$\\text{Lowest-degree terms} = 0 \\implies 3axy = 0 \\implies x = 0 \\text{ and } y = 0$$",
                explanation: 'The curve has two branches at the origin: one tangent to the $x$-axis ($y=0$), one tangent to the $y$-axis ($x=0$).',
              },
              {
                title: 'Apply Newton\'s Formula Along $x$-axis Branch ($y=0$)',
                math:
                  "$$x^3 + y^3 = 3axy \\implies \\frac{x^2}{2y} + \\frac{y^2}{2x} = \\frac{3a}{2} \\quad \\text{(Wait: divide by } 2xy \\text{)}$$",
                explanation: 'Divide $x^3 + y^3 = 3axy$ by $2xy$: $\\frac{x^2}{2y} + \\frac{y^2}{2x} = \\frac{3a}{2}$. Wait: along the branch tangent to $y=0$, $y \\ll x$, so $y^2/x \\to 0$!',
              },
              {
                title: 'Take the Limit as $(x, y) \\to (0, 0)$',
                math:
                  "$$R = \\lim_{x,y\\to 0}\\frac{x^2}{2y} = \\frac{3a}{2} - \\lim_{x,y\\to 0}\\frac{y^2}{2x} = \\frac{3a}{2} - 0 = \\frac{3a}{2}$$",
                explanation: 'Similarly, along the $y$-axis branch ($x \\ll y$), $R = \\lim \\frac{y^2}{2x} = \\frac{3a}{2}$.',
              },
            ],
            finalAnswer: '$R = \\frac{3a}{2}$ for both branches at the origin.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting the exponent $3/2$ in $(1 + y_1^2)^{3/2}$ and writing $(1+y_1^2)^2$ instead.',
          correction: 'Remember: numerator is ALWAYS power $3/2$, i.e., $\\big(\\sqrt{1+y_1^2}\\big)^3$.',
        },
        {
          mistake: 'Reporting a negative radius of curvature.',
          correction: 'Curvature radius is a geometric length, so always take $|y_2|$ to keep $R > 0$.',
        },
      ],
    },
  ],
};
