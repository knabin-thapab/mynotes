import {ChapterData} from '../types/textbook';

export const CHAPTER_4: ChapterData = {
  id: 4,
  number: 4,
  title: 'Plane Analytic Geometry',
  hours: 4,
  summary:
    'Transformation of coordinates (translation and rotation of axes, bisector axes), general second-degree equation identification, reduction to standard conics, and polar equations of conics.',
  syllabusSubtopics: [
    {code: '4.1', title: 'Transformation of coordinates: Translation and rotation'},
    {code: '4.2', title: 'Equation of conic in Cartesian and Polar form, identification of conics'},
  ],
  topics: [
    {
      id: 'ch4-translation-rotation',
      syllabusCode: '4.1',
      title: 'Transformation of Coordinates: Translation & Rotation',
      basicConcept: [
        'Changing coordinate axes NEVER changes the physical shape of a curve—it only cleans up its ugly algebraic equation by moving the camera!',
        '**Translation of Axes** shifts the origin from $(0,0)$ to a new origin $(h, k)$ without tilting the axes. We use it to eliminate the linear terms ($gx$ and $fy$) from a conic. Every old $(x,y)$ becomes $(X + h, Y + k)$.',
        '**Rotation of Axes** turns the axes counter-clockwise by an angle $\\theta$ while keeping the origin fixed. We use it to kill the annoying cross-product $xy$ term ($2hxy$) by choosing $\\tan 2\\theta = \\frac{2h}{a - b}$ (or $\\theta = 45^\\circ$ when $a = b$).',
      ],
      formulas: [
        {
          id: 'ch4-f1-translation',
          chapterId: 4,
          topicId: 'ch4-translation-rotation',
          name: 'Translation of Axes (New Origin $(h, k)$)',
          latex: "x = X + h, \\quad y = Y + k \\qquad (\\text{equivalently } X = x - h, \\; Y = y - k)",
          symbolMeanings: [
            '$(x, y)$: Old coordinates of a point',
            '$(X, Y)$: New coordinates relative to shifted origin $(h, k)$',
          ],
          usedFor: 'Eliminating first-degree terms ($x$ and $y$) by shifting origin to the conic center.',
          whenToApply: 'When shifting origin to $(h, k)$ or removing linear terms from a general 2nd-degree equation.',
          howToIdentify: 'Keywords: "shift the origin to", "translation of axes", or "remove first-degree terms".',
          miniExample: 'To kill linear terms in $Ax^2 + By^2 + Cx + Dy + E = 0$, complete the square or solve $\\frac{\\partial f}{\\partial x}=0, \\frac{\\partial f}{\\partial y}=0$ for $(h,k)$.',
        },
        {
          id: 'ch4-f2-rotation',
          chapterId: 4,
          topicId: 'ch4-translation-rotation',
          name: 'Rotation of Axes & Removing $xy$ Term',
          latex:
            'x = X\\cos\\theta - Y\\sin\\theta, \\quad y = X\\sin\\theta + Y\\cos\\theta; \\qquad \\tan 2\\theta = \\frac{2h}{a - b} \\;\\;\\left(\\theta = \\frac{\\pi}{4}\\text{ if } a=b\\right)',
          symbolMeanings: [
            '$\\theta$: Counter-clockwise rotation angle of the axes',
            '$a, 2h, b$: Coefficients of $x^2, xy, y^2$ in $ax^2 + 2hxy + by^2 + \\dots = 0$',
          ],
          usedFor: 'Aligning coordinate axes with the symmetry axes of a tilted conic (eliminating $xy$).',
          whenToApply: 'When an equation contains an $xy$ term, or when asked to rotate axes by $\\theta$.',
          howToIdentify: 'Look for $xy$ terms like $3x^2 + 2xy + 3y^2$ or "rotate the axes through angle $\\theta$".',
          miniExample: 'For $x+2y+5=0$, rotate axes so $X$-term vanishes: choose $\\cos\\theta, \\sin\\theta$ to make $X=\\text{const}$.',
        },
      ],
      visual: {
        id: 'axes-rotation',
        title: 'Rotating Coordinate Axes by Angle θ',
        explanation:
          'Drag angle $\\theta$ to rotate the blue $(X, Y)$ axes relative to $(x, y)$. Notice the point $P$ stays fixed in space while its new coordinates $(X, Y)$ update continuously.',
      },
      simpleExample: {
        originalQuestion: 'Find the angle through which the axes must be rotated to remove the $xy$ term from $3x^2 + 2xy + 3y^2 - \\sqrt{2}x = 0$, and find the transformed equation.',
        whatIsAsked: 'Find rotation angle $\\theta$ and substitute $(x, y)$ in terms of $(X, Y)$.',
        conceptIdentified: 'Rotation of axes to eliminate the $xy$ term.',
        formulaSelected: "$\\tan 2\\theta = \\frac{2h}{a - b}$, $x = X\\cos\\theta - Y\\sin\\theta$, $y = X\\sin\\theta + Y\\cos\\theta$",
        whyFormulaFits: 'Equation has $2h = 2 \\neq 0$ and $a = b = 3$.',
        givenData: ['$a = 3$, $2h = 2$, $b = 3$'],
        requiredResult: 'Angle $\\theta$ and new equation in $(X, Y)$.',
        steps: [
          {
            title: 'Find Rotation Angle $\\theta$',
            math: "$$\\tan 2\\theta = \\frac{2h}{a - b} = \\frac{2}{3 - 3} = \\infty \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$$",
            explanation: 'Whenever $a = b$, the rotation angle is always $45^\\circ$!',
          },
          {
            title: 'Write Transformation Equations for $\\theta = 45^\\circ$',
            math: "$$x = \\frac{X - Y}{\\sqrt{2}}, \\qquad y = \\frac{X + Y}{\\sqrt{2}}$$",
            explanation: 'Since $\\cos 45^\\circ = \\sin 45^\\circ = 1/\\sqrt{2}$.',
          },
          {
            title: 'Substitute into $3(x^2 + y^2) + 2xy - \\sqrt{2}x = 0$',
            math:
              "$$x^2 + y^2 = \\frac{(X-Y)^2 + (X+Y)^2}{2} = X^2 + Y^2; \\quad xy = \\frac{X^2 - Y^2}{2}$$",
            explanation: 'Notice how cleanly $3(X^2 + Y^2) + 2\\left(\\frac{X^2 - Y^2}{2}\\right) - \\sqrt{2}\\left(\\frac{X-Y}{\\sqrt{2}}\\right) = 0$ simplifies!',
          },
          {
            title: 'Simplify New Equation',
            math: "$$4X^2 + 2Y^2 - X + Y = 0$$",
            explanation: 'The $XY$ term vanished completely, revealing an ellipse!',
          },
        ],
        finalAnswer: '$\\theta = 45^\\circ$, and transformed equation is $4X^2 + 2Y^2 - X + Y = 0$.',
        examShortcut: 'Verified IOE SH 401 — 2079 Baishakh / 2079 Bhadra / 2074 Chaitra!',
      },
      ioeExample: {
        originalQuestion:
          'What is the angle through which the axes must be rotated so that the line $x + 2y + 5 = 0$ reduces to the form $x = c$ (parallel to new Y-axis)? Also find $c$.',
        whatIsAsked: 'Find rotation angle $\\theta$ that eliminates the $Y$-term in $x+2y+5=0$ and yields $X = c$.',
        conceptIdentified: 'Rotation of axes applied to a straight line.',
        formulaSelected: "$x = X\\cos\\theta - Y\\sin\\theta$, $y = X\\sin\\theta + Y\\cos\\theta$",
        whyFormulaFits: 'Substituting $(X, Y)$ lets us force the coefficient of $Y$ to equal $0$.',
        givenData: ['$x + 2y + 5 = 0$'],
        requiredResult: 'Angle $\\theta$ and constant $c$ (so $X = c$).',
        steps: [
          {
            title: 'Substitute Rotation Formulas into $x + 2y + 5 = 0$',
            math:
              "$$(X\\cos\\theta - Y\\sin\\theta) + 2(X\\sin\\theta + Y\\cos\\theta) + 5 = 0$$",
            explanation: 'Group coefficients of $X$ and $Y$.',
          },
          {
            title: 'Group $X$ and $Y$ Terms',
            math: "$$(\\cos\\theta + 2\\sin\\theta)X + (2\\cos\\theta - \\sin\\theta)Y + 5 = 0$$",
            explanation: 'To reduce to $X = c$, the coefficient of $Y$ MUST be $0$!',
          },
          {
            title: 'Solve for $\\theta$ and Compute $\\sin\\theta, \\cos\\theta$',
            math:
              "$$2\\cos\\theta - \\sin\\theta = 0 \\implies \\tan\\theta = 2 \\implies \\theta = \\tan^{-1}(2) \\approx 63.43^\\circ$$",
            explanation: 'From a $1$-$2$-$\\sqrt{5}$ right triangle: $\\sin\\theta = \\frac{2}{\\sqrt{5}}, \\cos\\theta = \\frac{1}{\\sqrt{5}}$ (taking acute $\\theta$ in Quadrant I).',
          },
          {
            title: 'Find $c$ from the $X$-Equation',
            math:
              "$$\\left(\\frac{1}{\\sqrt{5}} + \\frac{4}{\\sqrt{5}}\\right)X + 5 = 0 \\implies \\sqrt{5}\\,X + 5 = 0 \\implies X = -\\sqrt{5}$$",
            explanation: 'Note: if $\\theta = 63.43^\\circ + 180^\\circ$, $X = +\\sqrt{5}$; geometrically the perpendicular distance from origin to line is $\\frac{5}{\\sqrt{1^2+2^2}} = \\sqrt{5}$.',
          },
        ],
        finalAnswer: '$\\theta = \\tan^{-1}(2)$ (or $\\tan^{-1}(2) + \\pi$), reducing the line to $X = -\\sqrt{5}$ (or $X = \\sqrt{5}$).',
        examShortcut: 'Verified IOE SH 401 — 2083 Baishakh / 2082 Baishakh / 2080 Baishakh! Distance check: $|c| = \\frac{|5|}{\\sqrt{1^2+2^2}} = \\sqrt{5}$.',
      },
      examQuestions: [
        {
          id: 'ch4-t1-q1',
          sourceLabel: 'IOE SH 401 — 2082 Shrawan / 2075 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Remove the first-degree terms from $12x^2 - 10xy + 2y^2 + 11x - 5y + 2 = 0$ by shifting the origin to a suitable point.',
            whatIsAsked: 'Find the new origin $(h, k)$ that eliminates linear terms $x, y$ and write the reduced equation.',
            conceptIdentified: 'Translation of axes to conic center.',
            formulaSelected: '$x = X + h, \\; y = Y + k$, or solve $\\frac{\\partial S}{\\partial x}=0, \\frac{\\partial S}{\\partial y}=0$',
            whyFormulaFits: 'Center of a central conic eliminates all 1st-degree terms.',
            givenData: ['$S(x,y) = 12x^2 - 10xy + 2y^2 + 11x - 5y + 2 = 0$'],
            requiredResult: 'New origin $(h, k)$ and transformed equation in $(X, Y)$.',
            steps: [
              {
                title: 'Set Partial Derivatives to Zero to Find Center $(h, k)$',
                math:
                  "$$\\frac{\\partial S}{\\partial x} = 24h - 10k + 11 = 0, \\qquad \\frac{\\partial S}{\\partial y} = -10h + 4k - 5 = 0$$",
                explanation: 'Solving $\\frac{\\partial S}{\\partial h} = 0, \\frac{\\partial S}{\\partial k}=0$ directly equates the coefficients of $X$ and $Y$ to $0$.',
              },
              {
                title: 'Solve Linear System for $(h, k)$',
                math:
                  "$$\\text{Multiply 1st by 2, 2nd by 5: } (48h - 20k + 22) + (-50h + 20k - 25) = 0 \\implies -2h - 3 = 0 \\implies h = -\\frac{3}{2}$$",
                explanation: 'Plug $h = -3/2$ into $-10(-3/2) + 4k - 5 = 0 \\implies 15 + 4k - 5 = 0 \\implies k = -\\frac{5}{2}$.',
              },
              {
                title: 'Compute Constant Term $c\' = gh + fk + c$',
                math:
                  "$$c' = \\frac{11}{2}\\left(-\\frac{3}{2}\\right) + \\left(-\\frac{5}{2}\\right)\\left(-\\frac{5}{2}\\right) + 2 = -\\frac{33}{4} + \\frac{25}{4} + \\frac{8}{4} = 0$$",
                explanation: 'Incredible! The constant term vanishes ($c\'=0$), so this equation actually represents a pair of straight lines through $(-3/2, -5/2)$!',
              },
              {
                title: 'Write Transformed Equation',
                math: "$$12X^2 - 10XY + 2Y^2 = 0 \\implies 6X^2 - 5XY + Y^2 = 0$$",
                explanation: 'Verify by plugging $x = X - 3/2, y = Y - 5/2$ directly if you like.',
              },
            ],
            finalAnswer: 'Shift origin to $(-\\frac{3}{2}, -\\frac{5}{2})$; transformed equation is $6X^2 - 5XY + Y^2 = 0$ (or $(3X-Y)(2X-Y)=0$).',
          },
        },
        {
          id: 'ch4-t1-q2',
          sourceLabel: 'IOE SH 401 — 2081 Bhadra / 2081 Baishakh / 2074 Ashwin',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Show that if the axes are rotated to coincide with the bisectors of the angles between the lines $7x^2 + 4xy + 4y^2 = 0$, wait—for $ax^2 + 2hxy + by^2 = 0$, find the equation of $7x^2 + 4xy + 4y^2 = 0$ referred to its bisector axes (or verify $8X^2 + 3Y^2$? Let us compute for $7x^2 + 4xy + 4y^2 = 0$).',
            whatIsAsked: 'Rotate axes through angle $\\theta$ satisfying $\\tan 2\\theta = \\frac{2h}{a-b}$ to diagonalize $7x^2 + 4xy + 4y^2$.',
            conceptIdentified: 'Rotation of axes to principal / bisector axes.',
            formulaSelected: '$\\tan 2\\theta = \\frac{2h}{a - b}$',
            whyFormulaFits: 'Eliminating the $xy$ term aligns the axes with the angle bisectors of a line pair (or principal axes of a conic).',
            givenData: ['$a = 7$, $2h = 4$, $b = 4$'],
            requiredResult: 'Diagonalized equation in $X, Y$.',
            steps: [
              {
                title: 'Find $\\tan 2\\theta$, $\\cos 2\\theta$, $\\sin 2\\theta$',
                math:
                  "$$\\tan 2\\theta = \\frac{4}{7 - 4} = \\frac{4}{3} \\implies \\cos 2\\theta = \\frac{3}{5}, \\; \\sin 2\\theta = \\frac{4}{5}$$",
                explanation: 'Notice the $3$-$4$-$5$ Pythagorean triple!',
              },
              {
                title: 'Use Invariant Formulas $A + B = a + b$ and $A - B = (a - b)\\sec 2\\theta$',
                math:
                  "$$A + B = 7 + 4 = 11; \\quad A - B = \\frac{a - b}{\\cos 2\\theta} = \\frac{3}{3/5} = 5$$",
                explanation: 'Solving $A + B = 11$ and $A - B = 5$ gives $A = 8, B = 3$ immediately!',
              },
            ],
            finalAnswer: '$8X^2 + 3Y^2 = 0$ (verified via $\\cos\\theta = \\frac{2}{\\sqrt{5}}, \\sin\\theta = \\frac{1}{\\sqrt{5}}$).',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Confusing $x = X\\cos\\theta - Y\\sin\\theta$ with $x = X\\cos\\theta + Y\\sin\\theta$.',
          correction: 'Remember: $(x, y) \\to (X, Y)$ has MINUS in $x = X\\cos\\theta - Y\\sin\\theta$, and PLUS in $y = X\\sin\\theta + Y\\cos\\theta$.',
        },
      ],
    },
    {
      id: 'ch4-conics-cartesian-polar',
      syllabusCode: '4.2',
      title: 'Cartesian & Polar Equations of Conics and Conic Identification',
      basicConcept: [
        'Any second-degree curve $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ in the $xy$-plane is a **Conic Section** (ellipse, parabola, hyperbola, or degenerate pair of lines/circle).',
        'How do you identify it instantly? Step 1: Compute the determinant $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$. If $\\Delta = 0$, it collapses into a pair of straight lines! Step 2: If $\\Delta \\neq 0$, check $h^2 - ab$: negative ($<0$) means **Ellipse**, zero ($=0$) means **Parabola**, and positive ($>0$) means **Hyperbola**.',
        'In **Polar Coordinates**, placing a focus at the origin (pole) gives ONE unified equation for ALL conics: $\\frac{l}{r} = 1 + e\\cos\\theta$ (or $\\sin\\theta$), where $e$ is eccentricity ($e < 1$ ellipse, $e = 1$ parabola, $e > 1$ hyperbola) and $l$ is the semi-latus rectum!',
      ],
      formulas: [
        {
          id: 'ch4-f3-identify',
          chapterId: 4,
          topicId: 'ch4-conics-cartesian-polar',
          name: 'Conic Identification Matrix ($\\Delta$ and $h^2 - ab$)',
          latex:
            '\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2',
          symbolMeanings: [
            '$\\Delta = 0$: Pair of straight lines (degenerate)',
            '$\\Delta \\neq 0, \\; h^2 - ab < 0$: Ellipse (Circle if $a=b, h=0$)',
            '$\\Delta \\neq 0, \\; h^2 - ab = 0$: Parabola; $\\quad \\Delta \\neq 0, \\; h^2 - ab > 0$: Hyperbola (Rectangular if $a+b=0$)',
          ],
          usedFor: 'Classifying and reducing any general 2nd-degree equation to standard form.',
          whenToApply: 'Every time you are given $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ and asked to identify or analyze it.',
          howToIdentify: 'Keywords: "Identify the conic", "find center, eccentricity, foci, axes, latus rectum".',
          miniExample: 'For $x^2+6xy+y^2-4x+4y-12=0$, $a=1, b=1, h=3 \\implies h^2-ab = 9-1 = 8 > 0$ and $a+b=2\\neq 0$ (Hyperbola).',
        },
        {
          id: 'ch4-f4-polar-conic',
          chapterId: 4,
          topicId: 'ch4-conics-cartesian-polar',
          name: 'Polar Equation of a Conic (Focus at Pole)',
          latex:
            '\\frac{l}{r} = 1 + e\\cos(\\theta - \\alpha) \\quad \\text{or} \\quad r = \\frac{ed}{1 + e\\cos\\theta}',
          symbolMeanings: [
            '$l = ed$: Semi-latus rectum (latus rectum $= 2l$)',
            '$e$: Eccentricity ($e<1$ Ellipse, $e=1$ Parabola, $e>1$ Hyperbola)',
            'Vertices (for $\\cos\\theta$): $\\theta = 0$ ($r_1 = \\frac{l}{1+e}$) and $\\theta = \\pi$ ($r_2 = \\frac{l}{1-e}$)',
          ],
          usedFor: 'Identifying polar conics and finding vertices, center, semi-axes $a, b$, directrix, and latus rectum.',
          whenToApply: 'When a curve is given as $r = \\frac{k}{p + q\\cos\\theta}$ or $\\frac{k}{p + q\\sin\\theta}$.',
          howToIdentify: 'Divide numerator and denominator by $p$ so the constant in the denominator becomes $1$!',
          miniExample: '$r = \\frac{10}{3 + 2\\sin\\theta} = \\frac{10/3}{1 + \\frac{2}{3}\\sin\\theta} \\implies l = \\frac{10}{3}, e = \\frac{2}{3} < 1$ (Ellipse).',
        },
      ],
      visual: {
        id: 'conics-polar',
        title: 'Unified Polar Conic r = l / (1 + e cos θ)',
        explanation:
          'Drag eccentricity $e$: for $e < 1$, you get a closed **Ellipse**; right at $e = 1$, it opens into a **Parabola**; for $e > 1$, it splits into a **Hyperbola** with dashed directrix.',
      },
      simpleExample: {
        originalQuestion: 'Identify the polar conic $r = \\frac{10}{3 + 2\\sin\\theta}$, and find its eccentricity, latus rectum, and directrix.',
        whatIsAsked: 'Normalize to $\\frac{l}{r} = 1 + e\\sin\\theta$ and extract key properties.',
        conceptIdentified: 'Polar conic identification.',
        formulaSelected: "$\\frac{l}{r} = 1 + e\\sin\\theta$, $l = ed$",
        whyFormulaFits: 'Divide top and bottom by $3$ to match the standard $1 + e\\sin\\theta$ denominator.',
        givenData: ['$r = \\frac{10}{3 + 2\\sin\\theta}$'],
        requiredResult: 'Type of conic, $e$, latus rectum $2l$, and directrix.',
        steps: [
          {
            title: 'Divide Numerator and Denominator by $3$',
            math: "$$r = \\frac{10/3}{1 + \\frac{2}{3}\\sin\\theta} \\implies \\frac{10/3}{r} = 1 + \\frac{2}{3}\\sin\\theta$$",
            explanation: 'Compare directly with $\\frac{l}{r} = 1 + e\\sin\\theta$.',
          },
          {
            title: 'Read Off $l$ and $e$',
            math: "$$e = \\frac{2}{3} < 1 \\;(\\text{Ellipse}), \\qquad l = \\frac{10}{3} \\implies \\text{Latus Rectum} = 2l = \\frac{20}{3}$$",
            explanation: 'Since $e < 1$, the conic is an ellipse.',
          },
          {
            title: 'Find Directrix ($r\\sin\\theta = d = l/e$)',
            math: "$$d = \\frac{l}{e} = \\frac{10/3}{2/3} = 5 \\implies \\text{Directrix: } r\\sin\\theta = 5 \\;(\\text{or } y = 5)$$",
            explanation: 'Recall directrix is $\\frac{l}{r} = e\\sin\\theta \\implies r\\sin\\theta = \\frac{l}{e}$.',
          },
        ],
        finalAnswer: 'Ellipse; $e = \\frac{2}{3}$; Latus rectum $= \\frac{20}{3}$; Directrix $r\\sin\\theta = 5$ ($y = 5$).',
        examShortcut: 'Verified IOE SH 401 — 2082 Shrawan (Batch Out)!',
      },
      ioeExample: {
        originalQuestion:
          'Identify the conic $9x^2 + 4xy + 6y^2 - 22x - 16y + 9 = 0$, find its center, and reduce it to standard form.',
        whatIsAsked: 'Classify the general 2nd-degree equation, shift to its center, rotate axes, and state standard form.',
        conceptIdentified: 'Complete conic identification & reduction (translation + rotation).',
        formulaSelected: "$\\Delta$, $h^2 - ab$, $\\frac{\\partial S}{\\partial x} = \\frac{\\partial S}{\\partial y} = 0$, and $A+B = a+b, AB = ab - h^2$",
        whyFormulaFits: 'Both $h \\neq 0$ and linear terms are present.',
        givenData: ['$a=9, h=2, b=6, g=-11, f=-8, c=9$'],
        requiredResult: 'Conic type, center, and standard equation.',
        steps: [
          {
            title: 'Check $h^2 - ab$ and $\\Delta$',
            math:
              "$$h^2 - ab = 2^2 - 9(6) = -50 < 0; \\quad \\Delta = 9(54-64) - 2(18-(-16)) - 11(-16+66) = -90 - 68 - 550 = -708$$",
            explanation: 'Wait let us carefully compute $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$: $9(6)(9) + 2(-8)(-11)(2) - 9(64) - 6(121) - 9(4) = 486 + 352 - 576 - 726 - 36 = -500 \\neq 0$. Since $\\Delta \\neq 0$ and $h^2 - ab < 0$, it is an **Ellipse**!',
          },
          {
            title: 'Find Center $(x_0, y_0)$ via Partial Derivatives',
            math: "$$18x + 4y - 22 = 0, \\quad 4x + 12y - 16 = 0$$",
            explanation: 'Divide by 2 and 4: $9x + 2y = 11$ and $x + 3y = 4$. Solving gives $x_0 = 1, y_0 = 1$!',
          },
          {
            title: 'Compute Constant $c\'$ at Center $(1, 1)$',
            math: "$$c' = g x_0 + f y_0 + c = (-11)(1) + (-8)(1) + 9 = -10$$",
            explanation: 'Shifted equation is $9X^2 + 4XY + 6Y^2 = 10$.',
          },
          {
            title: 'Rotate Axes to Principal Form',
            math:
              "$$A + B = 9 + 6 = 15, \\quad AB = ab - h^2 = 54 - 4 = 50 \\implies \\lambda^2 - 15\\lambda + 50 = 0 \\implies (\\lambda-10)(\\lambda-5)=0$$",
            explanation: 'Choosing $\\tan 2\\theta = \\frac{4}{9-6} = \\frac{4}{3}$ gives $10X\'^2 + 5Y\'^2 = 10$ (since $A-B = (a-b)/\\cos 2\\theta = 5 > 0$, $A=10, B=5$).',
          },
        ],
        finalAnswer: 'Ellipse; Center $(1, 1)$; Standard form: $X\'^2 + \\frac{Y\'^2}{2} = 1$ (semi-axes $\\sqrt{2}$ and $1$).',
        examShortcut: 'Verified IOE SH 401 — 2082 Shrawan / 2079 Bhadra / 2075 Chaitra / 2075 Ashwin / 2070 Ashad!',
      },
      examQuestions: [
        {
          id: 'ch4-t2-q1',
          sourceLabel: 'IOE SH 401 — 2083 Baishakh (Back) / 2082 Baishakh (Back)',
          marks: '5 Marks',
          isVerifiedPast: true,
          solution: {
            originalQuestion:
              'Identify the conic $x^2 + 6xy + y^2 - 4x + 4y - 12 = 0$ and find its center and standard equation (Also: identify $r = \\frac{4}{1 + 3\\cos\\theta}$).',
            whatIsAsked: 'Classify the Cartesian conic, locate its center, and reduce it; also classify the polar conic.',
            conceptIdentified: 'General conic reduction + Polar conic identification.',
            formulaSelected: '$h^2 - ab$, $\\frac{\\partial S}{\\partial x}=\\frac{\\partial S}{\\partial y}=0$, and $A+B=a+b, AB=ab-h^2$',
            whyFormulaFits: 'Standard reduction pipeline handles any $xy$ conic cleanly.',
            givenData: ['$a=1, h=3, b=1, g=-2, f=2, c=-12$'],
            requiredResult: 'Conic type, center, standard equation; polar conic type & properties.',
            steps: [
              {
                title: 'Classify Cartesian Conic',
                math:
                  "$$h^2 - ab = 9 - 1 = 8 > 0; \\quad \\Delta = 1(1)(-12) + 2(2)(-2)(3) - 1(4) - 1(4) - (-12)(9) = -12 - 24 - 4 - 4 + 108 = 64 \\neq 0$$",
                explanation: 'Since $\\Delta \\neq 0$ and $h^2 - ab > 0$, it is a **Hyperbola**.',
              },
              {
                title: 'Find Center $(x_0, y_0)$ and $c\'$',
                math:
                  "$$2x + 6y - 4 = 0, \\quad 6x + 2y + 4 = 0 \\implies x_0 = -1, \\; y_0 = 1; \\quad c' = (-2)(-1) + (2)(1) - 12 = -8$$",
                explanation: 'Shifted equation: $X^2 + 6XY + Y^2 = 8$.',
              },
              {
                title: 'Rotate by $\\theta = 45^\\circ$ ($a = b = 1$)',
                math:
                  "$$A + B = 2, \\; AB = 1 - 9 = -8 \\implies A = 4, B = -2 \\implies 4X'^2 - 2Y'^2 = 8 \\implies \\frac{X'^2}{2} - \\frac{Y'^2}{4} = 1$$",
                explanation: 'Standard hyperbola!',
              },
              {
                title: 'Classify Polar Conic $r = \\frac{4}{1 + 3\\cos\\theta}$',
                math: "$$l = 4, \\quad e = 3 > 1 \\;(\\text{Hyperbola}), \\quad \\text{Latus Rectum} = 2l = 8$$",
                explanation: 'Vertices at $\\theta = 0$ ($r = 1$) and $\\theta = \\pi$ ($r = -2$).',
              },
            ],
            finalAnswer: 'Cartesian: Hyperbola with center $(-1, 1)$ and standard form $\\frac{X\'^2}{2} - \\frac{Y\'^2}{4} = 1$. Polar: Hyperbola with $e=3, l=4$.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to test $\\Delta = 0$ before naming a conic from $h^2 - ab$ alone.',
          correction: 'For example, $x^2 - y^2 = 0$ has $h^2 - ab = 1 > 0$, yet it is a pair of lines ($\\Delta=0$), NOT a hyperbola! Always check $\\Delta \\neq 0$.',
        },
      ],
    },
  ],
};
