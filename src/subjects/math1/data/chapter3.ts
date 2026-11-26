import {ChapterData} from '../types/textbook';

export const CHAPTER_3: ChapterData = {
  id: 3,
  number: 3,
  title: 'Ordinary Differential Equations and its Applications',
  hours: 10,
  summary:
    'Order & degree, variable separation, homogeneous equations, linear & Bernoulli ODEs, electric circuit modelling, first-order higher-degree & Clairaut equations, 2nd-order linear ODEs with constant coefficients, Cauchy-Euler equations, mass-spring modelling, and physical engineering applications.',
  syllabusSubtopics: [
    {
      code: '3.1',
      title:
        'Review of order, degree, solution of first order first degree DEs by variable separation and homogeneous equations',
    },
    {
      code: '3.2',
      title:
        "Linear differential equation and equations reducible to linear (Bernoulli's equation), modeling electric circuit",
    },
    {code: '3.3', title: "First order and higher degree differential equations; Clairaut's form"},
    {
      code: '3.4',
      title:
        "Linear second order DEs with constant coefficients and variable coefficients reducible to constant (Cauchy's equations), modeling mass spring system",
    },
    {code: '3.5', title: 'Application in physical sciences and engineering'},
  ],
  topics: [
    {
      id: 'ch3-order-degree-homogeneous',
      syllabusCode: '3.1',
      title: 'Order, Degree, Variable Separation & Homogeneous Equations',
      basicConcept: [
        'A differential equation relates an unknown function $y(x)$ to its derivatives $y\', y\'\', \\dots$. Its **order** is the highest derivative present ($y\'\'$ means order 2). Its **degree** is the power of that highest derivative AFTER clearing any fractional powers or radicals from derivatives.',
        '**Variable Separation** is the easiest method: push all $y$ terms with $dy$ on one side and all $x$ terms with $dx$ on the other side, then integrate both sides.',
        '**Homogeneous Equations** have the form $\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$, where every term in numerator and denominator has the exact same total degree in $x$ and $y$. Substitute $y = vx$ (so $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$) and it magically turns into variable separation!',
      ],
      formulas: [
        {
          id: 'ch3-f1-sep',
          chapterId: 3,
          topicId: 'ch3-order-degree-homogeneous',
          name: 'Variable Separation Method',
          latex: "g(y)\\,dy = f(x)\\,dx \\implies \\int g(y)\\,dy = \\int f(x)\\,dx + C",
          symbolMeanings: [
            '$g(y), f(x)$: Pure functions of $y$ alone and $x$ alone',
            '$C$: Arbitrary integration constant',
          ],
          usedFor: 'Solving first-order ODEs where $x$ and $y$ factor cleanly apart.',
          whenToApply: 'When $\\frac{dy}{dx}$ can be factored as $f(x)\\cdot h(y)$ or trigonometric substitution separates $x$ and $y$.',
          howToIdentify: 'Terms like $\\sec^2 x\\tan y\\,dx + \\sec^2 y\\tan x\\,dy = 0$ or $\\frac{dy}{dx} = e^{x-y} + x^2 e^{-y}$.',
          miniExample: '$\\frac{dy}{dx} = \\frac{x}{y} \\implies y\\,dy = x\\,dx \\implies y^2 - x^2 = C$.',
        },
        {
          id: 'ch3-f2-homog',
          chapterId: 3,
          topicId: 'ch3-order-degree-homogeneous',
          name: 'Homogeneous Substitution ($y = vx$)',
          latex: "y = v x \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}, \\qquad \\int \\frac{dv}{\\phi(v) - v} = \\int \\frac{dx}{x} + C",
          symbolMeanings: [
            '$v = y/x$: Dimensionless ratio variable',
            '$\\phi(v)$: Result of replacing $y/x$ by $v$ in $\\frac{dy}{dx}$',
          ],
          usedFor: 'Reducing any equation where every term in $M\\,dx + N\\,dy = 0$ has identical degree.',
          whenToApply: 'When replacing $x \\to tx$ and $y \\to ty$ leaves $\\frac{dy}{dx}$ unchanged.',
          howToIdentify: 'Look for $(x^2+y^2)dx - xy\\,dy = 0$ or $x\\sin(y/x)\\frac{dy}{dx} = y\\sin(y/x) + x$.',
          miniExample: 'For $\\frac{dy}{dx} = \\frac{x+y}{x-y}$, $y=vx \\implies x\\frac{dv}{dx} = \\frac{1+v}{1-v} - v = \\frac{1+v^2}{1-v}$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Find the order and degree of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2 y}{dx^2}$, and solve $\\frac{dy}{dx} = \\frac{y}{x} + \\tan\\left(\\frac{y}{x}\\right)$.',
        whatIsAsked: 'Part A: State order and degree after clearing radicals. Part B: Solve the homogeneous ODE.',
        conceptIdentified: 'Order/Degree + Homogeneous differential equation.',
        formulaSelected: "$y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$",
        whyFormulaFits: 'Part A has fractional power $3/2$ (square both sides first); Part B depends solely on $y/x$.',
        givenData: ['Part A: $[1 + (y\')^2]^{3/2} = k y\'\'$', 'Part B: $\\frac{dy}{dx} = \\frac{y}{x} + \\tan(\\frac{y}{x})$'],
        requiredResult: 'Order, degree, and general solution of Part B.',
        steps: [
          {
            title: 'Part A: Clear Fractional Power',
            math: "$$\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = k^2 \\left(\\frac{d^2 y}{dx^2}\\right)^2$$",
            explanation: 'Highest derivative is $\\frac{d^2 y}{dx^2}$ (order 2), raised to power 2 (degree 2).',
          },
          {
            title: 'Part B: Substitute $y = vx$',
            math: "$$v + x\\frac{dv}{dx} = v + \\tan v \\implies x\\frac{dv}{dx} = \\tan v$$",
            explanation: '$v$ cancels cleanly on both sides!',
          },
          {
            title: 'Separate Variables and Integrate',
            math: "$$\\cot v\\,dv = \\frac{dx}{x} \\implies \\ln|\\sin v| = \\ln|x| + \\ln C \\implies \\sin\\left(\\frac{y}{x}\\right) = Cx$$",
            explanation: 'Using $\\int\\cot v\\,dv = \\ln|\\sin v|$ and writing constant as $\\ln C$.',
          },
        ],
        finalAnswer: 'Part A: Order $= 2$, Degree $= 2$. Part B: $\\sin\\left(\\frac{y}{x}\\right) = Cx$.',
      },
      ioeExample: {
        originalQuestion: 'Solve $(x\\cos(y/x) + y\\sin(y/x))y\\,dx = (y\\sin(y/x) - x\\cos(y/x))x\\,dy$.',
        whatIsAsked: 'Find the general solution of this homogeneous equation containing $y/x$.',
        conceptIdentified: 'Homogeneous ODE with trig ratios of $y/x$.',
        formulaSelected: "$y = vx, \\; \\frac{dy}{dx} = v + x\\frac{dv}{dx}$",
        whyFormulaFits: 'Every term has $x$ and $y$ of total degree $2$ outside the trig functions of $y/x$.',
        givenData: ['$(x\\cos(y/x) + y\\sin(y/x))y\\,dx = (y\\sin(y/x) - x\\cos(y/x))x\\,dy$'],
        requiredResult: 'Implicit general solution.',
        steps: [
          {
            title: 'Isolate $\\frac{dy}{dx}$ and Substitute $y = vx$',
            math:
              "$$v + x\\frac{dv}{dx} = \\frac{(x\\cos v + vx\\sin v)vx}{(vx\\sin v - x\\cos v)x} = \\frac{v(\\cos v + v\\sin v)}{v\\sin v - \\cos v}$$",
            explanation: 'Factor out $x^2$ from both numerator and denominator.',
          },
          {
            title: 'Subtract $v$ and Combine Over Common Denominator',
            math:
              "$$x\\frac{dv}{dx} = \\frac{v\\cos v + v^2\\sin v - v^2\\sin v + v\\cos v}{v\\sin v - \\cos v} = \\frac{2v\\cos v}{v\\sin v - \\cos v}$$",
            explanation: 'The $v^2\\sin v$ terms cancel cleanly!',
          },
          {
            title: 'Separate Variables',
            math:
              "$$\\frac{v\\sin v - \\cos v}{v\\cos v}\\,dv = \\frac{2\\,dx}{x} \\implies \\left(\\tan v - \\frac{1}{v}\\right)dv = \\frac{2\\,dx}{x}$$",
            explanation: 'Split the fraction into two elementary integrals!',
          },
          {
            title: 'Integrate Both Sides',
            math:
              "$$-\\ln|\\cos v| - \\ln|v| = 2\\ln|x| + \\ln C \\implies \\ln(v x^2 \\cos v) = -\\ln C \\implies xy\\cos\\left(\\frac{y}{x}\\right) = K$$",
            explanation: 'Substitute $v = y/x$ back, so $(y/x)x^2 = xy$.',
          },
        ],
        finalAnswer: '$xy\\cos\\left(\\frac{y}{x}\\right) = K$',
      },
      examQuestions: [
        {
          id: 'ch3-t1-q1',
          sourceLabel: 'Syllabus-Based & Classic IOE Homogeneous Pattern',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion: 'Solve $(x^2 - y^2)\\,dx + 2xy\\,dy = 0$.',
            whatIsAsked: 'Find the family of curves satisfying this homogeneous differential equation.',
            conceptIdentified: 'Homogeneous equation of degree 2.',
            formulaSelected: '$y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$',
            whyFormulaFits: '$x^2, y^2, xy$ are all degree 2.',
            givenData: ['$(x^2 - y^2)dx + 2xy\\,dy = 0$'],
            requiredResult: 'General solution.',
            steps: [
              {
                title: 'Rewrite as $\\frac{dy}{dx}$ and Substitute $y = vx$',
                math:
                  "$$\\frac{dy}{dx} = \\frac{y^2 - x^2}{2xy} \\implies v + x\\frac{dv}{dx} = \\frac{v^2 - 1}{2v}$$",
                explanation: 'Divide numerator and denominator by $x^2$.',
              },
              {
                title: 'Separate Variables',
                math:
                  "$$x\\frac{dv}{dx} = \\frac{v^2 - 1 - 2v^2}{2v} = -\\frac{v^2 + 1}{2v} \\implies \\frac{2v}{v^2 + 1}\\,dv = -\\frac{dx}{x}$$",
                explanation: 'Notice numerator $2v$ is the exact derivative of $v^2 + 1$!',
              },
              {
                title: 'Integrate and Substitute $v = y/x$',
                math:
                  "$$\\ln(v^2 + 1) = -\\ln|x| + \\ln C \\implies x\\left(\\frac{y^2}{x^2} + 1\\right) = C \\implies x^2 + y^2 = Cx$$",
                explanation: 'The solution is a family of circles tangent to the y-axis at the origin.',
              },
            ],
            finalAnswer: '$x^2 + y^2 = Cx$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Determining degree while derivatives still sit inside $\\sqrt{\\cdot}$ or $\\sin(y\')$.',
          correction: 'Rationalize fractional powers first; if a derivative is trapped inside $\\sin(y\')$ or $e^{y\'\'}$, degree is undefined.',
        },
      ],
    },
    {
      id: 'ch3-linear-bernoulli-circuits',
      syllabusCode: '3.2',
      title: "Linear ODEs, Bernoulli's Equation & Electric Circuit Modelling",
      basicConcept: [
        'A first-order **Linear ODE** has the clean standard shape $\\frac{dy}{dx} + P(x)y = Q(x)$ (or swapped in $x$: $\\frac{dx}{dy} + P(y)x = Q(y)$!). We solve it by multiplying through by an **Integrating Factor** $\\text{I.F.} = e^{\\int P\\,dx}$, which collapses the left side into a single product derivative $\\frac{d}{dx}(y\\cdot\\text{I.F.})$.',
        "**Bernoulli's Equation** looks almost linear except for a $y^n$ power on the right: $\\frac{dy}{dx} + P(x)y = Q(x)y^n$. Divide by $y^n$ and substitute $v = y^{1-n}$—it immediately turns into a standard linear ODE in $v$!",
        'In **Electric Circuit Modelling**, Kirchhoff\'s Voltage Law gives $L\\frac{di}{dt} + Ri = E(t)$ for an RL circuit (linear in $i$!) or $R\\frac{dq}{dt} + \\frac{1}{C}q = E(t)$ for an RC circuit.',
      ],
      formulas: [
        {
          id: 'ch3-f3-linear',
          chapterId: 3,
          topicId: 'ch3-linear-bernoulli-circuits',
          name: 'First-Order Linear ODE & Integrating Factor',
          latex:
            "\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{I.F.} = e^{\\int P(x)\\,dx}, \\qquad y\\cdot(\\text{I.F.}) = \\int Q(x)\\cdot(\\text{I.F.})\\,dx + C",
          symbolMeanings: [
            '$P(x), Q(x)$: Functions of $x$ alone (coefficient of $\\frac{dy}{dx}$ MUST be $1$ first!)',
            '$\\text{I.F.}$: Integrating Factor ($e^{\\ln u} = u$ simplifies often!)',
          ],
          usedFor: 'Solving first-order linear ODEs and RL/RC circuit differential equations.',
          whenToApply: 'When $y$ and $y\'$ appear only to the 1st power and are not multiplied together.',
          howToIdentify: 'Even if written as $(1+y^2)dx = (\\tan^{-1}y - x)dy$, check linearity in $x$ ($\\frac{dx}{dy} + P(y)x = Q(y)$)!',
          miniExample: 'For $\\frac{dy}{dx} + \\frac{y}{x} = x^2$, $\\text{I.F.} = e^{\\ln x} = x \\implies xy = \\int x^3 dx = \\frac{x^4}{4}+C$.',
        },
        {
          id: 'ch3-f4-bernoulli',
          chapterId: 3,
          topicId: 'ch3-linear-bernoulli-circuits',
          name: "Bernoulli's Equation & Reduction to Linear",
          latex:
            "\\frac{dy}{dx} + P(x)y = Q(x)y^n \\xrightarrow{\\div y^n,\\; v=y^{1-n}} \\frac{dv}{dx} + (1-n)P(x)v = (1-n)Q(x)",
          symbolMeanings: [
            '$n$: Power of $y$ on RHS ($n \\neq 0, 1$)',
            '$v = y^{1-n}$: Substitution that linearizes the equation',
          ],
          usedFor: 'Solving nonlinear equations like $\\frac{dy}{dx} + \\frac{\\sin 2y}{x} = x^3\\cos^2 y$ (divide by $\\cos^2 y$, let $v = \\tan y$).',
          whenToApply: 'When you see $y\' + P(x)y = Q(x)y^n$ or $f\'(y)y\' + P(x)f(y) = Q(x)$.',
          howToIdentify: 'Look for $\\cos^2 y$ + $\\sin 2y$, or $y\\ln y$, or $y^2, y^3$ on one side.',
          miniExample: 'In $\\frac{dy}{dx} + \\frac{y}{x} = y^2 x$, divide by $y^2$ and set $v = y^{-1}$.',
        },
        {
          id: 'ch3-f5-rl-rc',
          chapterId: 3,
          topicId: 'ch3-linear-bernoulli-circuits',
          name: 'RL & RC Series Circuit Models (KVL)',
          latex:
            "L\\frac{di}{dt} + R i = E(t) \\quad (\\text{RL circuit}), \\qquad R\\frac{dq}{dt} + \\frac{1}{C}q = E(t) \\quad (\\text{RC circuit},\\; i=\\frac{dq}{dt})",
          symbolMeanings: [
            '$L$: Inductance (Henries, H); $R$: Resistance (Ohms, $\\Omega$); $C$: Capacitance (Farads, F)',
            '$E(t)$: Applied EMF / Voltage (Volts, V); $i(t)$: Current (Amperes, A)',
          ],
          usedFor: 'Finding transient and steady-state current $i(t)$ or capacitor charge $q(t)$.',
          whenToApply: 'Any engineering word problem describing an RL or RC circuit with switch closed at $t=0$.',
          howToIdentify: 'Keywords: "inductance $L$", "resistance $R$", "EMF $E$", "initial current $i(0)=0$".',
          miniExample: 'Constant $E$ with $i(0)=0$ in RL circuit gives $i(t) = \\frac{E}{R}(1 - e^{-Rt/L})$.',
        },
      ],
      visual: {
        id: 'ode-rl-circuit',
        title: 'RL Circuit Current Growth i(t) = (E/R)(1 - e^{-Rt/L})',
        explanation:
          'Adjust resistance $R$ with fixed $L = 0.5\\text{ H}, E = 20\\text{ V}$. Larger $R$ lowers the steady-state limit $E/R$ and reduces the time constant $\\tau = L/R$ (reaches steady state faster).',
      },
      simpleExample: {
        originalQuestion: 'Solve $(1 + y^2)\\,dx = (\\tan^{-1}y - x)\\,dy$.',
        whatIsAsked: 'Find the general solution of this first-order equation.',
        conceptIdentified: 'Linear ODE in $x$ as a function of $y$ (note: NOT linear in $y$!).',
        formulaSelected: "$\\frac{dx}{dy} + P(y)x = Q(y), \\quad \\text{I.F.} = e^{\\int P(y)dy}$",
        whyFormulaFits: '$x$ appears only linearly, whereas $y$ is trapped inside $\\tan^{-1}y$ and $y^2$.',
        givenData: ['$(1 + y^2)\\,dx = (\\tan^{-1}y - x)\\,dy$'],
        requiredResult: 'Explicit formula for $x$ in terms of $y$.',
        steps: [
          {
            title: 'Rearrange into Linear Form in $x$',
            math: "$$\\frac{dx}{dy} + \\frac{1}{1 + y^2}x = \\frac{\\tan^{-1}y}{1 + y^2}$$",
            explanation: 'Divide by $(1+y^2)dy$ and move $\\frac{x}{1+y^2}$ to the LHS.',
          },
          {
            title: 'Compute Integrating Factor',
            math: "$$\\text{I.F.} = e^{\\int \\frac{dy}{1+y^2}} = e^{\\tan^{-1}y}$$",
            explanation: 'Here $P(y) = \\frac{1}{1+y^2}$.',
          },
          {
            title: 'Multiply and Integrate',
            math:
              "$$x\\,e^{\\tan^{-1}y} = \\int \\tan^{-1}y \\cdot e^{\\tan^{-1}y} \\frac{dy}{1+y^2}$$",
            explanation: 'Let $t = \\tan^{-1}y \\implies dt = \\frac{dy}{1+y^2}$. Then $\\int t e^t dt = (t - 1)e^t + C$.',
          },
          {
            title: 'Back-Substitute $t = \\tan^{-1}y$',
            math: "$$x\\,e^{\\tan^{-1}y} = (\\tan^{-1}y - 1)e^{\\tan^{-1}y} + C \\implies x = \\tan^{-1}y - 1 + C e^{-\\tan^{-1}y}$$",
            explanation: 'Divide through by $e^{\\tan^{-1}y}$.',
          },
        ],
        finalAnswer: '$x = \\tan^{-1}y - 1 + C e^{-\\tan^{-1}y}$',
        examShortcut: 'Verified IOE SH 401 — 2081 Baishakh / 2074 Ashwin / 2070 Ashad / 2070 Chaitra! Whenever $y$ appears inside $\\tan^{-1}y$ or $\\ln y$ while $x$ is linear, switch to $\\frac{dx}{dy}$!',
      },
      ioeExample: {
        originalQuestion:
          'A series circuit has resistance $R = 100\\,\\Omega$, inductance $L = 0.5\\text{ H}$, and constant EMF $E = 20\\text{ V}$. Find the current $i(t)$ if $i(0) = 0$, and find $i$ at $t = 0.01\\text{ s}$ and steady-state current.',
        whatIsAsked: 'Set up KVL linear ODE, solve IVP for $i(t)$, and evaluate at $t=0.01\\text{ s}$ and $t\\to\\infty$.',
        conceptIdentified: 'Electric circuit modelling via 1st-order Linear ODE.',
        formulaSelected: "$L\\frac{di}{dt} + R i = E$",
        whyFormulaFits: 'KVL equates voltage drop across inductor ($L\\frac{di}{dt}$) + resistor ($Ri$) to applied EMF $E$.',
        givenData: ['$R = 100\\,\\Omega$', '$L = 0.5\\text{ H}$', '$E = 20\\text{ V}$', '$i(0) = 0$'],
        requiredResult: '$i(t)$, $i(0.01)$, and steady-state current.',
        steps: [
          {
            title: 'Write Standard Linear ODE',
            math: "$$0.5\\frac{di}{dt} + 100 i = 20 \\implies \\frac{di}{dt} + 200 i = 40$$",
            explanation: 'Divide by $L = 0.5$ so coefficient of $\\frac{di}{dt}$ is $1$.',
          },
          {
            title: 'Find Integrating Factor and Integrate',
            math:
              "$$\\text{I.F.} = e^{\\int 200\\,dt} = e^{200 t} \\implies i\\,e^{200t} = \\int 40 e^{200t}dt = \\frac{40}{200}e^{200t} + C = 0.2\\,e^{200t} + C$$",
            explanation: 'Divide by $e^{200t}$ to get $i(t) = 0.2 + C e^{-200t}$.',
          },
          {
            title: 'Apply Initial Condition $i(0) = 0$',
            math: "$$0 = 0.2 + C e^0 \\implies C = -0.2 \\implies i(t) = 0.2(1 - e^{-200t})$$",
            explanation: 'Initial value $i(0)=0$ pins down $C = -0.2$.',
          },
          {
            title: 'Evaluate at $t = 0.01\\text{ s}$ and Steady State ($t \\to \\infty$)',
            math:
              "$$i(0.01) = 0.2(1 - e^{-2}) \\approx 0.2(1 - 0.1353) = 0.1729\\text{ A}; \\quad \\lim_{t\\to\\infty} i(t) = 0.2\\text{ A}$$",
            explanation: 'Notice steady-state current is $E/R = 20/100 = 0.2\\text{ A}$ (Ohm\'s Law!).',
          },
        ],
        finalAnswer: '$i(t) = 0.2(1 - e^{-200t})\\text{ A}$; $i(0.01) \\approx 0.173\\text{ A}$; steady-state $= 0.2\\text{ A}$.',
        examShortcut: 'Verified IOE SH 401 — 2080 Baishakh / 2074 Ashwin / 2073 Shrawan / 2070 Chaitra!',
      },
      examQuestions: [
        {
          id: 'ch3-t2-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back) / 2075 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Solve $\\frac{dy}{dx} + \\frac{\\sin 2y}{x} = x^3 \\cos^2 y$.',
            whatIsAsked: 'Solve this equation reducible to linear form (Bernoulli-type).',
            conceptIdentified: 'Equation reducible to linear ODE via $\\sec^2 y$ / $\\tan y$ substitution.',
            formulaSelected: '$v = \\tan y \\implies \\frac{dv}{dx} = \\sec^2 y \\frac{dy}{dx}$',
            whyFormulaFits: 'Dividing by $\\cos^2 y$ turns $\\sin 2y = 2\\sin y\\cos y$ into $2\\tan y$, and $\\frac{1}{\\cos^2 y}\\frac{dy}{dx}$ into $\\frac{d(\\tan y)}{dx}$.',
            givenData: ['$\\frac{dy}{dx} + \\frac{2\\sin y\\cos y}{x} = x^3\\cos^2 y$'],
            requiredResult: 'General solution.',
            steps: [
              {
                title: 'Divide Both Sides by $\\cos^2 y$',
                math: "$$\\sec^2 y\\frac{dy}{dx} + \\frac{2}{x}\\tan y = x^3$$",
                explanation: 'Notice $\\frac{\\sin 2y}{\\cos^2 y} = \\frac{2\\sin y\\cos y}{\\cos^2 y} = 2\\tan y$.',
              },
              {
                title: 'Substitute $v = \\tan y$',
                math: "$$\\frac{dv}{dx} + \\frac{2}{x}v = x^3$$",
                explanation: 'Now it is purely linear in $v$ with $P(x) = 2/x$ and $Q(x) = x^3$!',
              },
              {
                title: 'Find I.F. and Integrate',
                math:
                  "$$\\text{I.F.} = e^{\\int \\frac{2}{x}dx} = e^{2\\ln x} = x^2 \\implies v\\,x^2 = \\int x^3\\cdot x^2 dx = \\frac{x^6}{6} + C$$",
                explanation: 'Replace $v$ with $\\tan y$.',
              },
            ],
            finalAnswer: '$x^2\\tan y = \\frac{x^6}{6} + C$',
          },
        },
        {
          id: 'ch3-t2-q2',
          sourceLabel: 'IOE SH 401 — 2082 Baishakh / 2072 Kartik / 2069 Chaitra',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Solve $x\\frac{dy}{dx} + y\\ln y = x y e^x$.',
            whatIsAsked: 'Solve this equation reducible to linear form.',
            conceptIdentified: 'Linearization using $v = \\ln y$.',
            formulaSelected: '$v = \\ln y \\implies \\frac{dv}{dx} = \\frac{1}{y}\\frac{dy}{dx}$',
            whyFormulaFits: 'Dividing by $xy$ puts $\\frac{1}{y}\\frac{dy}{dx}$ alongside $\\frac{1}{x}\\ln y$.',
            givenData: ['$x\\frac{dy}{dx} + y\\ln y = x y e^x$'],
            requiredResult: 'General solution.',
            steps: [
              {
                title: 'Divide by $xy$ and Substitute $v = \\ln y$',
                math: "$$\\frac{1}{y}\\frac{dy}{dx} + \\frac{1}{x}\\ln y = e^x \\implies \\frac{dv}{dx} + \\frac{1}{x}v = e^x$$",
                explanation: 'Clean linear ODE in $v$!',
              },
              {
                title: 'Compute I.F. and Solve',
                math:
                  "$$\\text{I.F.} = e^{\\ln x} = x \\implies v x = \\int x e^x dx = (x - 1)e^x + C$$",
                explanation: 'Integrate $\\int x e^x dx$ by parts.',
              },
            ],
            finalAnswer: '$x\\ln y = (x - 1)e^x + C$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Computing $\\text{I.F.} = e^{\\int P\\,dx}$ before dividing out the coefficient of $\\frac{dy}{dx}$.',
          correction: 'ALWAYS normalize $\\frac{dy}{dx}$ to have coefficient $1$ first! E.g. $x\\frac{dy}{dx} + 2y = \\dots \\implies \\frac{dy}{dx} + \\frac{2}{x}y = \\dots$.',
        },
      ],
    },
    {
      id: 'ch3-higher-degree-clairaut',
      syllabusCode: '3.3',
      title: "First-Order Higher-Degree ODEs & Clairaut's Form",
      basicConcept: [
        'Here, the highest derivative is STILL only first order ($p = \\frac{dy}{dx}$), but $p$ appears squared, cubed, or inside functions like $p^2 - 5p + 6 = 0$.',
        'There are three standard ways to solve them: (1) **Solvable for $p$**: factor into $(p - f_1)(p - f_2) = 0$ and solve each factor; (2) **Solvable for $y$**: write $y = g(x, p)$ and differentiate w.r.t. $x$; (3) **Solvable for $x$**: write $x = h(y, p)$ and differentiate w.r.t. $y$.',
        "**Clairaut's Equation** is the VIP special case: $y = px + f(p)$. Because differentiating $y = px + f(p)$ w.r.t. $x$ yields $[x + f'(p)]\\frac{dp}{dx} = 0$, you get TWO things: (a) Setting $\\frac{dp}{dx} = 0$ gives the **general solution** instantly just by replacing $p$ with $C$: $y = Cx + f(C)$; (b) Setting $x + f'(p) = 0$ and eliminating $p$ gives the **singular solution** (envelope)! In IOE exams, tricky equations like $y = yp^2 + 2px$ turn into Clairaut's form after substituting $y^2 = v$!",
      ],
      formulas: [
        {
          id: 'ch3-f6-clairaut',
          chapterId: 3,
          topicId: 'ch3-higher-degree-clairaut',
          name: "Clairaut's Equation (General & Singular Solution)",
          latex:
            "y = p x + f(p) \\;\\left(p = \\frac{dy}{dx}\\right) \\implies \\begin{cases} \\text{General: } y = C x + f(C) \\\\ \\text{Singular: eliminate } p \\text{ from } y = px + f(p) \\text{ and } x + f'(p) = 0 \\end{cases}",
          symbolMeanings: [
            '$p = \\frac{dy}{dx}$: First-derivative shorthand',
            '$C$: Arbitrary constant for the family of straight lines',
          ],
          usedFor: 'Instant general solution and envelope (singular solution) of Clairaut ODEs.',
          whenToApply: 'When an equation directly has $y = px + f(p)$ or reduces to $V = PU + f(P)$ via substitution like $y^2 = V$.',
          howToIdentify: 'Look for $y = px + \\dots$, or $y = yp^2 + 2px$, or $(y-px)(p-1)=p$, or $y+px = x^4 p^2$.',
          miniExample: 'For $y = px + a/p$: General is $y = Cx + a/C$; $x - a/p^2 = 0 \\implies p = \\sqrt{a/x} \\implies$ Singular $y^2 = 4ax$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Find the general and singular solutions of $y = px + \\frac{a}{p}$.',
        whatIsAsked: 'Solve Clairaut\'s equation and eliminate $p$ for the singular envelope.',
        conceptIdentified: "Clairaut's Equation.",
        formulaSelected: "$y = px + f(p)$",
        whyFormulaFits: 'Already in exact Clairaut form with $f(p) = a/p$.',
        givenData: ['$y = px + \\frac{a}{p}$'],
        requiredResult: 'General solution and singular solution.',
        steps: [
          {
            title: 'Differentiate Both Sides w.r.t. $x$ ($p = dy/dx$)',
            math: "$$p = p + x\\frac{dp}{dx} - \\frac{a}{p^2}\\frac{dp}{dx} \\implies \\left(x - \\frac{a}{p^2}\\right)\\frac{dp}{dx} = 0$$",
            explanation: 'Two factors must be set to $0$ separately.',
          },
          {
            title: 'General Solution from $\\frac{dp}{dx} = 0$',
            math: "$$\\frac{dp}{dx} = 0 \\implies p = C \\implies y = Cx + \\frac{a}{C}$$",
            explanation: 'Family of tangent lines to a parabola.',
          },
          {
            title: 'Singular Solution from $x - \\frac{a}{p^2} = 0$',
            math:
              "$$p^2 = \\frac{a}{x} \\implies y = p x + \\frac{a}{p} = p\\left(x + \\frac{a}{p^2}\\right) = p(2x) \\implies y^2 = 4 p^2 x^2 = 4ax$$",
            explanation: 'Eliminating $p$ gives the parabola $y^2 = 4ax$ (which has NO $C$!).',
          },
        ],
        finalAnswer: 'General: $y = Cx + \\frac{a}{C}$; Singular: $y^2 = 4ax$.',
        examShortcut: 'Verified IOE SH 401 — 2081 Bhadra (Back)!',
      },
      ioeExample: {
        originalQuestion: 'Solve $y = y p^2 + 2px$ (reduce to Clairaut form).',
        whatIsAsked: 'Reduce this higher-degree ODE to Clairaut\'s form using a substitution and find general + singular solutions.',
        conceptIdentified: "Equation reducible to Clairaut's form via $y^2 = v$.",
        formulaSelected: 'Let $y^2 = v \\implies 2y p = \\frac{dv}{dx} = P$',
        whyFormulaFits: 'Multiplying by $y$ gives $y^2 = y^2 p^2 + 2x(yp)$, where $(yp)$ appears everywhere!',
        givenData: ['$y = y p^2 + 2px$'],
        requiredResult: 'General solution (and singular check).',
        steps: [
          {
            title: 'Solve for $x$ or Multiply by $y$',
            math: "$$2px = y - y p^2 \\implies y^2 = (yp)^2 + 2x(yp)$$",
            explanation: 'Notice both $y^2$ and $yp$ appear cleanly!',
          },
          {
            title: 'Substitute $v = y^2$ (so $P = \\frac{dv}{dx} = 2yp \\implies yp = \\frac{P}{2}$)',
            math:
              "$$v = \\left(\\frac{P}{2}\\right)^2 + 2x\\left(\\frac{P}{2}\\right) \\implies v = x P + \\frac{P^2}{4}$$",
            explanation: 'Exact Clairaut\'s equation in $(x, v)$ with $P = \\frac{dv}{dx}$!',
          },
          {
            title: 'Write General Solution and Replace $v = y^2$',
            math: "$$v = C x + \\frac{C^2}{4} \\implies y^2 = Cx + \\frac{C^2}{4} \\quad (\\text{or } 4y^2 = 4Cx + C^2)$$",
            explanation: 'Differentiating $v = xP + P^2/4$ also gives $x + P/2 = 0 \\implies P = -2x \\implies v = -x^2$, i.e. $x^2 + y^2 = 0$ (origin only).',
          },
        ],
        finalAnswer: 'General solution: $y^2 = Cx + \\frac{C^2}{4}$ (or $y^2 = 2cx + c^2$ if $C = 2c$).',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh / 2080 Baishakh / 2079 Bhadra / 2074 Chaitra / 2071 Chaitra / 2070 Ashad! Asked 6+ times!',
      },
      examQuestions: [
        {
          id: 'ch3-t3-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan (Batch Out)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Solve $y + px = x^4 p^2$.',
            whatIsAsked: 'Solve this first-order higher-degree ODE by reducing to Clairaut form or solvable-for-$y$.',
            conceptIdentified: 'Substitution $u = 1/x$ reducing to Clairaut form.',
            formulaSelected: '$x = \\frac{1}{u}$ (or differentiate $y = -px + x^4 p^2$ w.r.t. $x$ directly!)',
            whyFormulaFits: 'Differentiating $y = -px + x^4 p^2$ directly w.r.t. $x$ factors out $(p - 2x^3 p)$!',
            givenData: ['$y = -px + x^4 p^2$'],
            requiredResult: 'General solution.',
            steps: [
              {
                title: 'Differentiate $y = -px + x^4 p^2$ w.r.t. $x$',
                math:
                  "$$p = -p - x\\frac{dp}{dx} + 4x^3 p^2 + 2x^4 p\\frac{dp}{dx} \\implies 2p - 4x^3 p^2 + x(1 - 2x^3 p)\\frac{dp}{dx} = 0$$",
                explanation: 'Group the derivative-free terms and the $\\frac{dp}{dx}$ terms carefully.',
              },
              {
                title: 'Factor Out $(1 - 2x^3 p)$',
                math: "$$(1 - 2x^3 p)\\left(2p + x\\frac{dp}{dx}\\right) = 0$$",
                explanation: 'Notice $2p(1 - 2x^3 p) + x(1 - 2x^3 p)\\frac{dp}{dx} = 0$ factors cleanly!',
              },
              {
                title: 'Solve $2p + x\\frac{dp}{dx} = 0$ for General Solution',
                math:
                  "$$\\frac{dp}{p} + \\frac{2\\,dx}{x} = 0 \\implies \\ln(p x^2) = \\ln C \\implies p = \\frac{C}{x^2}$$",
                explanation: 'Discard the singular factor $1 - 2x^3 p = 0$ unless asked (or note $p = 1/(2x^3) \\implies y = -1/(4x^2)$).',
              },
              {
                title: 'Plug $p = C/x^2$ Back into Original Equation',
                math: "$$y = -\\left(\\frac{C}{x^2}\\right)x + x^4\\left(\\frac{C^2}{x^4}\\right) \\implies y = C^2 - \\frac{C}{x} \\quad (\\text{or } xy = C^2 x - C)$$",
                explanation: 'Notice we never had to integrate again—just substitute $p$ back into $y + px = x^4 p^2$!',
              },
            ],
            finalAnswer: '$y = C^2 - \\frac{C}{x}$ (and singular solution $4x^2 y + 1 = 0$).',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to eliminate $p$ between $y = px + f(p)$ and $x + f\'(p) = 0$ when writing the singular solution.',
          correction: 'A singular solution must contain ONLY $x$ and $y$ (no $p$, no $C$).',
        },
      ],
    },
    {
      id: 'ch3-second-order-cauchy-spring',
      syllabusCode: '3.4',
      title: "Second-Order Linear ODEs, Cauchy's Equation & Mass-Spring Modelling",
      basicConcept: [
        'A second-order linear ODE with constant coefficients looks like $(D^2 + aD + b)y = R(x)$, where $D = \\frac{d}{dx}$. Its general solution has two parts: $y = y_c + y_p$ (Complementary Function + Particular Integral).',
        'To find $y_c$, solve the Auxiliary Equation $m^2 + am + b = 0$: real distinct roots give $c_1 e^{m_1 x} + c_2 e^{m_2 x}$; equal roots give $(c_1 + c_2 x)e^{mx}$; complex roots $\\alpha \\pm i\\beta$ give $e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)$.',
        "**Cauchy-Euler Equation** has matching powers of $x$ with derivatives: $x^2 y'' + a x y' + b y = R(x)$. Just substitute $x = e^z$ (so $z = \\ln x$)! Then $xD = \\theta$ and $x^2 D^2 = \\theta(\\theta - 1)$ where $\\theta = \\frac{d}{dz}$, instantly converting it into constant coefficients!",
        '**Mass-Spring System** ($m\\ddot{x} + c\\dot{x} + kx = F(t)$) uses the exact same math: $c=0$ gives simple harmonic motion, small $c$ gives underdamped oscillations, and large $c$ gives overdamped decay.',
      ],
      formulas: [
        {
          id: 'ch3-f7-pi-rules',
          chapterId: 3,
          topicId: 'ch3-second-order-cauchy-spring',
          name: 'Particular Integral ($y_p$) Shortcut Rules ($D$-Operator)',
          latex:
            "\\frac{1}{f(D)}e^{ax} = \\frac{e^{ax}}{f(a)}, \\quad \\frac{1}{f(D^2)}\\sin(ax) = \\frac{\\sin(ax)}{f(-a^2)}, \\quad \\frac{1}{f(D)}e^{ax}V(x) = e^{ax}\\frac{1}{f(D+a)}V(x)",
          symbolMeanings: [
            '$D = \\frac{d}{dx}$: Differential operator',
            'Failure case ($f(a)=0$): Multiply by $x$ and differentiate denominator: $\\frac{x}{f\'(a)}e^{ax}$',
          ],
          usedFor: 'Computing $y_p$ rapidly without long Variation of Parameters integrals.',
          whenToApply: 'When RHS $R(x)$ is $e^{ax}$, $\\sin(ax), \\cos(ax)$, polynomial $x^k$, or $e^{ax}V(x)$.',
          howToIdentify: 'Any $(D^2 + aD + b)y = R(x)$ where $R(x)$ is exponential/trig/polynomial.',
          miniExample: '$\\frac{1}{D^2+4}\\cos(2x)$ fails ($-4+4=0$), so use $x\\frac{1}{2D}\\cos(2x) = \\frac{x}{4}\\sin(2x)$.',
        },
        {
          id: 'ch3-f8-cauchy',
          chapterId: 3,
          topicId: 'ch3-second-order-cauchy-spring',
          name: "Cauchy-Euler Reduction ($x = e^z$)",
          latex:
            "x = e^z \\;(z = \\ln x), \\quad \\theta = \\frac{d}{dz} \\implies x D = \\theta, \\quad x^2 D^2 = \\theta(\\theta - 1)",
          symbolMeanings: [
            '$x^2 y\'\' = x^2 D^2 y = \\theta(\\theta - 1)y$',
            '$x y\' = x D y = \\theta y$',
          ],
          usedFor: 'Turning variable-coefficient Cauchy equations into constant-coefficient ODEs in $z$.',
          whenToApply: 'Whenever $y\'\'$ is multiplied by $x^2$, $y\'$ by $x$, and $y$ by a constant (or $(ax+b)^2 y\'\'$, etc.).',
          howToIdentify: 'Look for $x^2 y\'\' + a x y\' + b y = R(x)$.',
          miniExample: '$x^2 y\'\' - xy\' + y = 0 \\implies [\\theta(\\theta-1) - \\theta + 1]y = (\\theta-1)^2 y = 0 \\implies y = (c_1 + c_2\\ln x)x$.',
        },
        {
          id: 'ch3-f9-spring',
          chapterId: 3,
          topicId: 'ch3-second-order-cauchy-spring',
          name: 'Mass-Spring Mechanical Vibration Model',
          latex: "m\\frac{d^2 x}{dt^2} + c\\frac{dx}{dt} + k x = F(t)",
          symbolMeanings: [
            '$m$: Mass (kg); $c$: Damping coefficient (N·s/m); $k$: Spring stiffness (N/m, $k = mg/\\Delta l$)',
            '$x(t)$: Displacement from equilibrium',
          ],
          usedFor: 'Predicting oscillatory vs non-oscillatory motion of mechanical systems.',
          whenToApply: 'Engineering word problems with spring constant $k$, mass $m$, damper $c$.',
          howToIdentify: 'Keywords: "spring stretched by", "mass $m$", "damping force proportional to velocity".',
          miniExample: 'Undamped free vibration ($c=0, F=0$): $\\ddot{x} + \\omega_0^2 x = 0 \\implies x(t) = A\\cos\\omega_0 t + B\\sin\\omega_0 t$.',
        },
      ],
      visual: {
        id: 'ode-mass-spring',
        title: 'Damped Mass-Spring Response Across Damping Ratio ζ',
        explanation:
          'Slide $\\zeta = \\frac{c}{2\\sqrt{mk}}$ from $0.05$ to $1.6$. Below $\\zeta = 1$, the mass oscillates with decaying amplitude (underdamped). At $\\zeta = 1$, it returns fastest without oscillating (critically damped). Above $1$, it returns sluggishly (overdamped).',
      },
      simpleExample: {
        originalQuestion: 'Solve $(D^2 - 2D + 5)y = e^{2x}\\sin x$.',
        whatIsAsked: 'Find both $y_c$ and $y_p$ for this 2nd-order constant-coefficient ODE.',
        conceptIdentified: '2nd-order linear ODE with complex roots and $e^{ax}V(x)$ shift rule.',
        formulaSelected: "$y = y_c + y_p$, and $\\frac{1}{f(D)}e^{ax}V(x) = e^{ax}\\frac{1}{f(D+a)}V(x)$",
        whyFormulaFits: 'Constant coefficients and RHS is a product of $e^{2x}$ and $\\sin x$.',
        givenData: ['$(D^2 - 2D + 5)y = e^{2x}\\sin x$'],
        requiredResult: 'General solution $y(x)$.',
        steps: [
          {
            title: 'Solve Auxiliary Equation for $y_c$',
            math:
              "$$m^2 - 2m + 5 = 0 \\implies m = \\frac{2 \\pm \\sqrt{4 - 20}}{2} = 1 \\pm 2i \\implies y_c = e^x(c_1\\cos 2x + c_2\\sin 2x)$$",
            explanation: 'Complex conjugate roots $\\alpha \\pm i\\beta$ with $\\alpha=1, \\beta=2$.',
          },
          {
            title: 'Apply Shift Rule for $y_p$',
            math:
              "$$y_p = \\frac{1}{D^2 - 2D + 5}e^{2x}\\sin x = e^{2x}\\frac{1}{(D+2)^2 - 2(D+2) + 5}\\sin x = e^{2x}\\frac{1}{D^2 + 2D + 5}\\sin x$$",
            explanation: 'Pull $e^{2x}$ to the left and replace every $D$ by $(D + 2)$.',
          },
          {
            title: 'Replace $D^2$ with $-1^2 = -1$ and Rationalize Denominator',
            math:
              "$$y_p = e^{2x}\\frac{1}{-1 + 2D + 5}\\sin x = e^{2x}\\frac{1}{2(D + 2)}\\sin x = \\frac{e^{2x}}{2}\\frac{D - 2}{D^2 - 4}\\sin x$$",
            explanation: 'Multiply top and bottom by conjugate $(D - 2)$ so $D^2$ appears again.',
          },
          {
            title: 'Substitute $D^2 = -1$ and Apply $(D - 2)$ to $\\sin x$',
            math:
              "$$y_p = \\frac{e^{2x}}{2}\\frac{D - 2}{-1 - 4}\\sin x = -\\frac{e^{2x}}{10}(\\cos x - 2\\sin x) = \\frac{e^{2x}}{10}(2\\sin x - \\cos x)$$",
            explanation: 'Recall $D(\\sin x) = \\cos x$.',
          },
        ],
        finalAnswer: '$y = e^x(c_1\\cos 2x + c_2\\sin 2x) + \\frac{e^{2x}}{10}(2\\sin x - \\cos x)$',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh / 2076 Chaitra / 2076 Ashwin / 2070 Ashad!',
      },
      ioeExample: {
        originalQuestion: 'Solve Cauchy\'s equation $(x^2 D^2 + x D + 1)y = \\sin(\\ln x^2)$.',
        whatIsAsked: 'Transform the Cauchy-Euler equation to constant coefficients via $x = e^z$ and solve.',
        conceptIdentified: 'Cauchy-Euler 2nd-order linear ODE.',
        formulaSelected: "$x = e^z, \\; xD = \\theta, \\; x^2 D^2 = \\theta(\\theta - 1)$",
        whyFormulaFits: 'Powers of $x$ match the order of each derivative ($x^2 D^2, x D$).',
        givenData: ['$(x^2 D^2 + x D + 1)y = \\sin(2\\ln x)$'],
        requiredResult: 'General solution $y(x)$.',
        steps: [
          {
            title: 'Transform Using $x = e^z$ ($z = \\ln x$)',
            math:
              "$$[\\theta(\\theta - 1) + \\theta + 1]y = \\sin(2z) \\implies (\\theta^2 + 1)y = \\sin(2z)$$",
            explanation: 'Notice $\\ln(x^2) = 2\\ln x = 2z$, and $-\\theta + \\theta$ cancels cleanly!',
          },
          {
            title: 'Find Complementary Function $y_c$',
            math: "$$m^2 + 1 = 0 \\implies m = \\pm i \\implies y_c = c_1\\cos z + c_2\\sin z$$",
            explanation: 'Pure imaginary roots $\\alpha = 0, \\beta = 1$.',
          },
          {
            title: 'Find Particular Integral $y_p$',
            math:
              "$$y_p = \\frac{1}{\\theta^2 + 1}\\sin(2z) = \\frac{\\sin(2z)}{-(2)^2 + 1} = -\\frac{1}{3}\\sin(2z)$$",
            explanation: 'Replace $\\theta^2$ with $-a^2 = -4$.',
          },
          {
            title: 'Back-Substitute $z = \\ln x$',
            math: "$$y = c_1\\cos(\\ln x) + c_2\\sin(\\ln x) - \\frac{1}{3}\\sin(2\\ln x)$$",
            explanation: 'Notice $\\sin(2\\ln x) = \\sin(\\ln x^2)$.',
          },
        ],
        finalAnswer: '$y = c_1\\cos(\\ln x) + c_2\\sin(\\ln x) - \\frac{1}{3}\\sin(\\ln x^2)$',
        examShortcut: 'Verified IOE SH 401 — 2082 Shrawan / 2076 Ashwin / 2075 Ashwin / 2071 Chaitra!',
      },
      examQuestions: [
        {
          id: 'ch3-t4-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back) / 2071 Shawan / 2067 Ashadh',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion: 'Solve $x^2 y\'\' - x y\' + y = \\ln x$.',
            whatIsAsked: 'Solve this Cauchy-Euler ODE with equal roots in the auxiliary equation.',
            conceptIdentified: 'Cauchy-Euler equation + polynomial $y_p$ in $z$.',
            formulaSelected: '$x=e^z \\implies x^2 D^2 = \\theta(\\theta-1), xD = \\theta$',
            whyFormulaFits: 'Matches $x^2 y\'\' + a x y\' + b y = R(x)$.',
            givenData: ['$x^2 y\'\' - x y\' + y = \\ln x$'],
            requiredResult: 'General solution $y(x)$.',
            steps: [
              {
                title: 'Substitute $x = e^z$ ($z = \\ln x$)',
                math: "$$[\\theta(\\theta - 1) - \\theta + 1]y = z \\implies (\\theta^2 - 2\\theta + 1)y = z \\implies (\\theta - 1)^2 y = z$$",
                explanation: 'Repeated root $m = 1, 1$!',
              },
              {
                title: 'Find $y_c$',
                math: "$$y_c = (c_1 + c_2 z)e^z = (c_1 + c_2\\ln x)x$$",
                explanation: 'Use $(c_1 + c_2 z)e^{mz}$ for repeated root $m=1$.',
              },
              {
                title: 'Find $y_p$ via Binomial Expansion of $(1 - \\theta)^{-2}$',
                math:
                  "$$y_p = \\frac{1}{(1 - \\theta)^2}z = (1 + 2\\theta + 3\\theta^2 + \\cdots)z = z + 2(1) + 0 = z + 2$$",
                explanation: 'Since $\\theta(z) = \\frac{dz}{dz} = 1$ and $\\theta^2(z) = 0$.',
              },
              {
                title: 'Combine and Restore $x$',
                math: "$$y = (c_1 + c_2\\ln x)x + \\ln x + 2$$",
                explanation: 'Replace $e^z = x$ and $z = \\ln x$.',
              },
            ],
            finalAnswer: '$y = (c_1 + c_2\\ln x)x + \\ln x + 2$',
          },
        },
        {
          id: 'ch3-t4-q2',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Section 3.4: Mass-Spring System)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'A mass of $2\\text{ kg}$ stretches a vertical spring by $0.2\\text{ m}$ ($g = 10\\text{ m/s}^2$). A damper exerts a resistance force numerically equal to $8$ times the instantaneous velocity. If the mass is pulled $0.1\\text{ m}$ below equilibrium and released from rest, find $x(t)$.',
            whatIsAsked: 'Model the physical spring-damper system as a 2nd-order IVP and solve for displacement $x(t)$.',
            conceptIdentified: 'Damped mass-spring system (2nd-order linear ODE).',
            formulaSelected: '$m\\ddot{x} + c\\dot{x} + kx = 0$, with $k = \\frac{mg}{\\Delta l}$',
            whyFormulaFits: 'Unforced damped vibration with given $m, c, \\Delta l$, and initial position/velocity.',
            givenData: ['$m = 2\\text{ kg}$', '$\\Delta l = 0.2\\text{ m}, g = 10 \\implies k = \\frac{2\\times 10}{0.2} = 100\\text{ N/m}$', '$c = 8\\text{ N}\\cdot\\text{s/m}$', '$x(0) = 0.1, x\'(0) = 0$'],
            requiredResult: 'Displacement $x(t)$.',
            steps: [
              {
                title: 'Write Equation of Motion',
                math: "$$2x'' + 8x' + 100x = 0 \\implies x'' + 4x' + 50x = 0$$",
                explanation: 'Divide through by $m = 2$.',
              },
              {
                title: 'Solve Auxiliary Equation',
                math:
                  "$$r^2 + 4r + 50 = 0 \\implies r = \\frac{-4 \\pm \\sqrt{16 - 200}}{2} = -2 \\pm \\sqrt{-46} = -2 \\pm i\\sqrt{46}$$",
                explanation: 'Underdamped system ($b^2 - 4ac < 0$). General solution: $x(t) = e^{-2t}(c_1\\cos\\sqrt{46}t + c_2\\sin\\sqrt{46}t)$.',
              },
              {
                title: 'Apply Initial Conditions $x(0) = 0.1$ and $x\'(0) = 0$',
                math:
                  "$$x(0) = c_1 = 0.1; \\quad x'(0) = -2c_1 + \\sqrt{46}c_2 = 0 \\implies c_2 = \\frac{0.2}{\\sqrt{46}}$$",
                explanation: 'Differentiate $x(t)$ at $t=0$: $x\'(0) = \\alpha c_1 + \\beta c_2$.',
              },
            ],
            finalAnswer: '$x(t) = e^{-2t}\\left(0.1\\cos(\\sqrt{46}t) + \\frac{0.2}{\\sqrt{46}}\\sin(\\sqrt{46}t)\\right)\\text{ m}$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to write $\\theta(\\theta - 1)$ for $x^2 D^2$ and writing $\\theta^2$ instead.',
          correction: 'Remember: $x^2 D^2 = \\theta(\\theta - 1)$, $x^3 D^3 = \\theta(\\theta-1)(\\theta-2)$, NOT $\\theta^2$!',
        },
      ],
    },
    {
      id: 'ch3-physical-applications',
      syllabusCode: '3.5',
      title: 'Applications in Physical Sciences & Engineering',
      basicConcept: [
        'Many real-world phenomena change at a rate proportional to how much is currently there—population growth, radioactive decay, bacteria multiplication, and temperature cooling.',
        "In **Newton's Law of Cooling**, an object cools faster when it is much hotter than the room! The rate of temperature change $\\frac{dT}{dt}$ is proportional to the temperature difference $(T - T_s)$, where $T_s$ is the surrounding ambient temperature.",
        'In **Exponential Growth / Decay**, $\\frac{dN}{dt} = kN \\implies N(t) = N_0 e^{kt}$. You always get two pieces of data in IOE problems: one at $t=0$ (gives $N_0$), and one at $t = t_1$ (gives $k$ or $e^{k t_1}$).',
      ],
      formulas: [
        {
          id: 'ch3-f10-cooling',
          chapterId: 3,
          topicId: 'ch3-physical-applications',
          name: "Newton's Law of Cooling",
          latex: "\\frac{dT}{dt} = -k(T - T_s) \\implies T(t) = T_s + (T_0 - T_s)e^{-kt}",
          symbolMeanings: [
            '$T(t)$: Body temperature at time $t$',
            '$T_s$: Constant surrounding (ambient) temperature',
            '$T_0$: Initial temperature at $t = 0$; $k > 0$: cooling constant',
          ],
          usedFor: 'Finding temperature after time $t$ or time required to cool down to a target temperature.',
          whenToApply: 'Whenever rate of cooling/heating is proportional to excess temperature above surroundings.',
          howToIdentify: 'Keywords: "room temperature", "cools from $100^\\circ$ to $80^\\circ$ in $10$ minutes", "Newton\'s law of cooling".',
          miniExample: 'If $T_s = 30^\\circ$, $T_0 = 100^\\circ$, $T(t) = 30 + 70 e^{-kt}$.',
        },
        {
          id: 'ch3-f11-growth',
          chapterId: 3,
          topicId: 'ch3-physical-applications',
          name: 'Exponential Growth & Radioactive Decay',
          latex: "\\frac{dN}{dt} = k N \\implies N(t) = N_0 e^{kt}",
          symbolMeanings: [
            '$N(t)$: Quantity (bacteria, mass, voltage) at time $t$',
            '$k$: Positive for growth, negative for decay',
          ],
          usedFor: 'Half-life decay, bacteria culture doubling, and mixture/growth problems.',
          whenToApply: 'When rate of increase or decrease is proportional to the present amount.',
          howToIdentify: 'Keywords: "rate proportional to number present", "doubles in", "half-life", "decays".',
          miniExample: 'If $N$ doubles in 2 hours, $e^{2k}=2 \\implies$ in 6 hours $N(6) = N_0 (e^{2k})^3 = 8 N_0$.',
        },
      ],
      simpleExample: {
        originalQuestion: 'If the number of bacteria in a culture grows at a rate proportional to the number present, and it doubles in $2$ hours, in how many hours will it triple?',
        whatIsAsked: 'Find the time $t$ at which $N(t) = 3 N_0$.',
        conceptIdentified: 'First-order separable ODE for exponential growth.',
        formulaSelected: "$\\frac{dN}{dt} = kN \\implies N(t) = N_0 e^{kt}$",
        whyFormulaFits: 'Rate of growth is directly proportional to current population $N$.',
        givenData: ['$N(0) = N_0$', '$N(2) = 2 N_0$'],
        requiredResult: 'Time $t$ when $N(t) = 3 N_0$.',
        steps: [
          {
            title: 'Solve the Differential Equation',
            math: "$$\\frac{dN}{N} = k\\,dt \\implies \\ln N = kt + C \\implies N(t) = N_0 e^{kt}$$",
            explanation: 'Using $N(0) = N_0$ sets $e^C = N_0$.',
          },
          {
            title: 'Find $k$ from Doubling Time ($t = 2$)',
            math: "$$2 N_0 = N_0 e^{2k} \\implies e^{2k} = 2 \\implies k = \\frac{\\ln 2}{2}$$",
            explanation: 'Cancel $N_0$—we never even need the numeric starting count!',
          },
          {
            title: 'Solve for Time to Triple ($N = 3 N_0$)',
            math: "$$3 N_0 = N_0 e^{kt} \\implies t = \\frac{\\ln 3}{k} = \\frac{2\\ln 3}{\\ln 2} \\approx 3.17\\text{ hours}$$",
            explanation: 'Keep exact form $\\frac{2\\ln 3}{\\ln 2}$ and decimal approximation $3.17$ hours.',
          },
        ],
        finalAnswer: '$t = \\frac{2\\ln 3}{\\ln 2} \\approx 3.17\\text{ hours}$',
      },
      ioeExample: {
        originalQuestion:
          'A body originally at $100^\\circ\\text{C}$ cools down to $80^\\circ\\text{C}$ in $10$ minutes in air maintained at $30^\\circ\\text{C}$. How long will it take to cool to $40^\\circ\\text{C}$?',
        whatIsAsked: 'Solve Newton\'s law of cooling with two temperature checkpoints to find the third time.',
        conceptIdentified: "Newton's Law of Cooling (Separable ODE).",
        formulaSelected: "$\\frac{dT}{dt} = -k(T - T_s)$",
        whyFormulaFits: 'Cooling in constant ambient temperature $T_s = 30^\\circ\\text{C}$.',
        givenData: ['$T_s = 30^\\circ\\text{C}$', '$T(0) = 100^\\circ\\text{C}$', '$T(10) = 80^\\circ\\text{C}$'],
        requiredResult: 'Time $t$ when $T(t) = 40^\\circ\\text{C}$.',
        steps: [
          {
            title: 'Separate Variables and Integrate',
            math: "$$\\frac{dT}{T - 30} = -k\\,dt \\implies \\ln(T - 30) = -kt + C \\implies T - 30 = A e^{-kt}$$",
            explanation: 'Since $T > 30$, $T - 30$ is positive so no absolute value is needed.',
          },
          {
            title: 'Use $T(0) = 100$ to Find $A$',
            math: "$$100 - 30 = A e^0 \\implies A = 70 \\implies T - 30 = 70 e^{-kt}$$",
            explanation: 'Excess temperature at $t=0$ is $70^\\circ\\text{C}$.',
          },
          {
            title: 'Use $T(10) = 80$ to Find $e^{-10k}$',
            math: "$$80 - 30 = 70 e^{-10k} \\implies e^{-10k} = \\frac{50}{70} = \\frac{5}{7} \\implies k = \\frac{1}{10}\\ln\\left(\\frac{7}{5}\\right)$$",
            explanation: 'Note $k \\approx 0.033647\\text{ min}^{-1}$.',
          },
          {
            title: 'Solve for $t$ When $T = 40^\\circ\\text{C}$',
            math:
              "$$40 - 30 = 70 e^{-kt} \\implies e^{-kt} = \\frac{1}{7} \\implies kt = \\ln 7 \\implies t = \\frac{10\\ln 7}{\\ln(7/5)} \\approx 57.83\\text{ minutes}$$",
            explanation: 'Divide $\\ln 7 \\approx 1.9459$ by $0.033647$.',
          },
        ],
        finalAnswer: '$t = \\frac{10\\ln 7}{\\ln(7/5)} \\approx 57.83\\text{ minutes}$',
        examShortcut: 'Verified IOE SH 401 — 2070 Ashad / 2068 Shrawan / 2067 Ashwin! Notice $\\frac{T(t)-T_s}{T_0-T_s} = \\left(\\frac{T(t_1)-T_s}{T_0-T_s}\\right)^{t/t_1}$ lets you double-check in 5 seconds: $(1/7) = (5/7)^{t/10}$.',
      },
      examQuestions: [
        {
          id: 'ch3-t5-q1',
          sourceLabel: 'IOE SH 401 — 2078 Bhadra / 2078 Kartik / 2076 Chaitra (Growth/Decay Pattern)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'A radioactive substance disintegrates at a rate proportional to the amount present. If $50\\%$ of it decays in $100$ years, how long will it take for $75\\%$ to decay (i.e., $25\\%$ to remain)?',
            whatIsAsked: 'Find the time required for $75\\%$ disintegration.',
            conceptIdentified: 'First-order radioactive decay ODE.',
            formulaSelected: '$\\frac{dM}{dt} = -kM \\implies M(t) = M_0 e^{-kt}$',
            whyFormulaFits: 'Rate of decay is proportional to remaining mass $M$.',
            givenData: ['$M(100) = 0.5 M_0$ (half-life = $100$ yrs)'],
            requiredResult: 'Time $t$ when $M(t) = 0.25 M_0$.',
            steps: [
              {
                title: 'Solve Decay ODE',
                math: "$$\\frac{dM}{M} = -k\\,dt \\implies M(t) = M_0 e^{-kt}$$",
                explanation: 'Initial mass $M_0$ at $t=0$.',
              },
              {
                title: 'Use $M(100) = 0.5 M_0$',
                math: "$$0.5 M_0 = M_0 e^{-100k} \\implies e^{-100k} = \\frac{1}{2}$$",
                explanation: 'Half-life is $100$ years.',
              },
              {
                title: 'Find $t$ for $M(t) = 0.25 M_0$',
                math:
                  "$$0.25 M_0 = M_0 e^{-kt} \\implies \\left(e^{-100k}\\right)^{t/100} = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2 \\implies \\frac{t}{100} = 2 \\implies t = 200\\text{ years}$$",
                explanation: 'Exact two half-lives ($100\\% \\to 50\\% \\to 25\\%$).',
              },
            ],
            finalAnswer: '$200\\text{ years}$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Writing $\\frac{dT}{dt} = -kT$ instead of $-k(T - T_s)$ in Newton\'s Law of Cooling.',
          correction: 'Always subtract the ambient temperature $T_s$ before separating variables!',
        },
      ],
    },
  ],
};
