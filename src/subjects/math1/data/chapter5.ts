import {ChapterData} from '../types/textbook';

export const CHAPTER_5: ChapterData = {
  id: 5,
  number: 5,
  title: 'Three-Dimensional Geometry',
  hours: 10,
  summary:
    'Straight lines in 3D (symmetrical and general forms), coplanar lines, shortest distance between skew lines, spheres (general equation, plane sections, tangent planes), and right circular cones and cylinders.',
  syllabusSubtopics: [
    {code: '5.1', title: 'The straight line: Symmetrical and general form'},
    {code: '5.2', title: 'Coplanar lines'},
    {code: '5.3', title: 'Shortest distance'},
    {code: '5.4', title: 'Sphere: General equation, plane section by planes, tangent planes'},
    {code: '5.5', title: 'Introduction to right circular cone and right circular cylinder'},
  ],
  topics: [
    {
      id: 'ch5-straight-lines-3d',
      syllabusCode: '5.1',
      title: 'The Straight Line in 3D: Symmetrical & General Form',
      basicConcept: [
        'In 2D, one linear equation $ax + by + c = 0$ defines a straight line. In 3D space, ONE linear equation $ax + by + cz + d = 0$ defines a flat **Plane**, NOT a line!',
        'To build a straight line in 3D, you have two ways: (1) **Symmetrical Form**: give one starting point $(x_1, y_1, z_1)$ and a direction vector $(l, m, n)$ (direction ratios), written $\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n} = r$; (2) **General (Unsymmetrical) Form**: write the line as the intersection of two non-parallel planes $a_1 x + b_1 y + c_1 z + d_1 = 0, \\; a_2 x + b_2 y + c_2 z + d_2 = 0$.',
        'Why do we convert General Form to Symmetrical Form? Because almost every 3D line problem (angle, intersection, shortest distance) needs a point $(x_1, y_1, z_1)$ and direction ratios $(l, m, n)$!',
      ],
      formulas: [
        {
          id: 'ch5-f1-symm-line',
          chapterId: 5,
          topicId: 'ch5-straight-lines-3d',
          name: 'Symmetrical Form & Two-Point Form of a 3D Line',
          latex:
            '\\frac{x - x_1}{l} = \\frac{y - y_1}{m} = \\frac{z - z_1}{n} = r, \\qquad \\text{Two-point: } \\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}',
          symbolMeanings: [
            '$(x_1, y_1, z_1)$: Known point on the line',
            '$(l, m, n)$: Direction ratios (DRs) parallel to the line',
            '$r$: Parameter giving any general point $(x_1 + lr, y_1 + mr, z_1 + nr)$ on the line',
          ],
          usedFor: 'Finding parametric coordinates of any point on a line, intersections, and perpendicular feet.',
          whenToApply: 'Whenever you need to test a point, find where a line pierces a plane, or project onto a line.',
          howToIdentify: 'Keywords: "symmetrical form", "reduce to symmetrical form", "line through two points".',
          miniExample: 'Line through $(1, -2, 3)$ with DRs $(2, 4, -5)$ is $\\frac{x-1}{2} = \\frac{y+2}{4} = \\frac{z-3}{-5}$.',
        },
        {
          id: 'ch5-f2-gen-to-symm',
          chapterId: 5,
          topicId: 'ch5-straight-lines-3d',
          name: 'Converting General Form (Two Planes) to Symmetrical Form',
          latex:
            '\\vec{d} = \\vec{n}_1 \\times \\vec{n}_2 = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = (l, m, n)',
          symbolMeanings: [
            '$\\vec{n}_1 = (a_1, b_1, c_1), \\vec{n}_2 = (a_2, b_2, c_2)$: Normals to the two intersecting planes',
            'Point $(x_1, y_1, 0)$: Set $z = 0$ (or $x=0$ / $y=0$) in both planes and solve the 2×2 system for a point on the line',
          ],
          usedFor: 'Turning an intersection of two planes into symmetrical form $\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n}$.',
          whenToApply: 'When a line is written as two simultaneous plane equations.',
          howToIdentify: 'Equation pair like $x + y + z - 1 = 0, \\; 2x - y + 3z + 4 = 0$.',
          miniExample: 'Cross product of normals gives direction $(l,m,n)$, and setting $z=0$ gives one point on the line.',
        },
      ],
      simpleExample: {
        originalQuestion: 'Find the symmetrical form of the line joining $A(2, -1, 3)$ and $B(4, 3, -1)$, and find where it meets the $xy$-plane.',
        whatIsAsked: 'Write the two-point symmetrical equation and locate its intersection with $z = 0$.',
        conceptIdentified: 'Symmetrical form of a 3D line.',
        formulaSelected: "$\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}$",
        whyFormulaFits: 'Two points in 3D uniquely determine a line.',
        givenData: ['$A(2, -1, 3)$', '$B(4, 3, -1)$'],
        requiredResult: 'Symmetrical equation and intersection with $z = 0$.',
        steps: [
          {
            title: 'Compute Direction Ratios $(l, m, n)$',
            math: "$$(l, m, n) = (4 - 2, \\; 3 - (-1), \\; -1 - 3) = (2, 4, -4) \\propto (1, 2, -2)$$",
            explanation: 'Divide DRs by common factor $2$ to simplify.',
          },
          {
            title: 'Write Symmetrical Equation',
            math: "$$\\frac{x - 2}{1} = \\frac{y + 1}{2} = \\frac{z - 3}{-2} = r$$",
            explanation: 'General point on the line is $(2 + r, -1 + 2r, 3 - 2r)$.',
          },
          {
            title: 'Intersect with $xy$-Plane ($z = 0$)',
            math: "$$3 - 2r = 0 \\implies r = \\frac{3}{2} \\implies x = 2 + \\frac{3}{2} = \\frac{7}{2}, \\; y = -1 + 2\\left(\\frac{3}{2}\\right) = 2, \\; z = 0$$",
            explanation: 'Plug $r = 3/2$ back into the parametric coordinates.',
          },
        ],
        finalAnswer: 'Line: $\\frac{x - 2}{1} = \\frac{y + 1}{2} = \\frac{z - 3}{-2}$; meets $xy$-plane at $\\left(\\frac{7}{2}, 2, 0\\right)$.',
      },
      ioeExample: {
        originalQuestion:
          'Reduce the general line $x + y + z + 1 = 0, \\; 4x + y - 2z + 2 = 0$ into symmetrical form, and find the foot of the perpendicular from the origin $(0,0,0)$ to this line.',
        whatIsAsked: 'Convert the intersection of two planes into symmetrical form, then drop a perpendicular from $(0,0,0)$.',
        conceptIdentified: 'General-to-symmetrical conversion + perpendicular foot via dot product $= 0$.',
        formulaSelected: "$\\vec{d} = \\vec{n}_1 \\times \\vec{n}_2$, and $\\vec{OP}\\cdot\\vec{d} = 0$",
        whyFormulaFits: 'The cross product of the two plane normals lies along the line, and the perpendicular vector $\\vec{OP}$ is orthogonal to $\\vec{d}$.',
        givenData: ['Plane 1: $x + y + z + 1 = 0$', 'Plane 2: $4x + y - 2z + 2 = 0$'],
        requiredResult: 'Symmetrical equation and perpendicular foot $P$.',
        steps: [
          {
            title: 'Find a Point on the Line by Setting $z = 0$',
            math: "$$x + y = -1, \\quad 4x + y = -2 \\implies 3x = -1 \\implies x = -\\frac{1}{3}, \\; y = -\\frac{2}{3}$$",
            explanation: 'Subtracting the first from the second eliminates $y$. Point is $(-1/3, -2/3, 0)$—wait let us check $y=0$ too for cleaner integers! If $y=0$: $x+z=-1$ and $4x-2z=-2 \\implies 2x-z=-1 \\implies 3x=-2$ (still fraction); if $x=0$: $y+z=-1, y-2z=-2 \\implies 3z=1$. So $(-1/3, -2/3, 0)$ is fine!',
          },
          {
            title: 'Find Direction Ratios via Cross Product of Normals',
            math:
              "$$(l, m, n) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 1 & 1 \\\\ 4 & 1 & -2 \\end{vmatrix} = (-2-1)\\hat{i} - (-2-4)\\hat{j} + (1-4)\\hat{k} = (-3, 6, -3) \\propto (1, -2, 1)$$",
            explanation: 'Dividing $(-3, 6, -3)$ by $-3$ gives clean integer DRs $(1, -2, 1)$. Verify: $1(1)+1(-2)+1(1)=0$ and $4(1)+1(-2)-2(1)=0$. Exact!',
          },
          {
            title: 'Write Symmetrical Form & General Point $P$',
            math:
              "$$\\frac{x + 1/3}{1} = \\frac{y + 2/3}{-2} = \\frac{z - 0}{1} = r \\implies P = \\left(r - \\frac{1}{3}, \\; -2r - \\frac{2}{3}, \\; r\\right)$$",
            explanation: 'Or verify $(-1/3, -2/3, 0)$ gives integer point if $r = 1/3$: $(0, -4/3, 1/3)$, or $r=-2/3$: $(-1, 2/3, -2/3)$. Keep $r$ as is!',
          },
          {
            title: 'Use Orthogonality $\\vec{OP} \\perp (1, -2, 1)$',
            math:
              "$$1\\left(r - \\frac{1}{3}\\right) - 2\\left(-2r - \\frac{2}{3}\\right) + 1(r) = 0 \\implies 6r + 1 = 0 \\implies r = -\\frac{1}{6}$$",
            explanation: 'Notice $-\\frac{1}{3} + \\frac{4}{3} = +1$! Plugging $r = -1/6$ into $P$ gives $(-\\frac{1}{2}, -\\frac{1}{3}, -\\frac{1}{6})$.',
          },
        ],
        finalAnswer:
          'Symmetrical form: $\\frac{x + 1/3}{1} = \\frac{y + 2/3}{-2} = \\frac{z}{1}$; Foot of perpendicular from origin: $\\left(-\\frac{1}{2}, -\\frac{1}{3}, -\\frac{1}{6}\\right)$.',
      },
      examQuestions: [
        {
          id: 'ch5-t1-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Unit 5.1 — New in 2080)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Find the symmetrical equation of the line $3x - y + 2z - 4 = 0, \\; x + 2y - z + 3 = 0$, and find the angle it makes with the plane $2x + y + z = 5$.',
            whatIsAsked: 'Convert general line to symmetrical form and compute the acute angle $\\phi$ between line and plane.',
            conceptIdentified: '3D line conversion + angle between line and plane.',
            formulaSelected: '$\\sin\\phi = \\frac{|a l + b m + c n|}{\\sqrt{a^2+b^2+c^2}\\sqrt{l^2+m^2+n^2}}$',
            whyFormulaFits: 'Notice it is $\\sin\\phi$ (NOT $\\cos\\phi$) because $\\vec{n}=(a,b,c)$ is perpendicular to the plane, giving the complement angle!',
            givenData: ['Line: $3x-y+2z=4, x+2y-z=-3$', 'Plane normal: $(2, 1, 1)$'],
            requiredResult: 'Symmetrical line equation and angle $\\phi$.',
            steps: [
              {
                title: 'Find One Point on the Line ($z = 0$)',
                math: "$$3x - y = 4, \\quad x + 2y = -3 \\implies 7x = 5 \\implies x = \\frac{5}{7}, \\; y = -\\frac{13}{7}, \\; z = 0$$",
                explanation: 'Check: $3(5/7) - (-13/7) = 28/7 = 4$; $5/7 - 26/7 = -21/7 = -3$. Or pick $r$ for integers: if $x=1$, $y+2z=1$... wait let us find DRs first!',
              },
              {
                title: 'Compute Direction Ratios $(l, m, n)$',
                math:
                  "$$(l, m, n) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 3 & -1 & 2 \\\\ 1 & 2 & -1 \\end{vmatrix} = (1-4)\\hat{i} - (-3-2)\\hat{j} + (6+1)\\hat{k} = (-3, 5, 7)$$",
                explanation: 'Notice $(-3, 5, 7)$ or $(3, -5, -7)$.',
              },
              {
                title: 'Compute Angle $\\phi$ with Plane $2x + y + z = 5$',
                math:
                  "$$\\sin\\phi = \\frac{|2(-3) + 1(5) + 1(7)|}{\\sqrt{2^2+1^2+1^2}\\sqrt{(-3)^2+5^2+7^2}} = \\frac{|-6 + 5 + 7|}{\\sqrt{6}\\sqrt{83}} = \\frac{6}{\\sqrt{498}} = \\sqrt{\\frac{6}{83}}$$",
                explanation: 'Because $6 = \\sqrt{36}$ and $36/498 = 6/83$.',
              },
            ],
            finalAnswer:
              'Symmetrical form: $\\frac{x - 5/7}{-3} = \\frac{y + 13/7}{5} = \\frac{z}{7}$; Angle with plane: $\\phi = \\sin^{-1}\\left(\\frac{6}{\\sqrt{498}}\\right) \\approx 15.6^\\circ$.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Writing $\\cos\\phi$ instead of $\\sin\\phi$ for the angle between a LINE and a PLANE.',
          correction: 'Line-to-line or plane-to-plane uses $\\cos\\theta$; line-to-plane ALWAYS uses $\\sin\\phi = \\frac{|\\vec{d}\\cdot\\vec{n}|}{|\\vec{d}||\\vec{n}|}$!',
        },
      ],
    },
    {
      id: 'ch5-coplanar-lines',
      syllabusCode: '5.2',
      title: 'Coplanar Lines',
      basicConcept: [
        'Two lines in 2D always either cross or run parallel. In 3D space, there is a third possibility: **Skew Lines**—lines that are NOT parallel AND never cross (like an airplane flight path high above a straight highway).',
        'Two lines are **Coplanar** (lie inside the exact same flat plane) ONLY when they either intersect or are parallel. Equivalently, the vector joining a point on Line 1 to a point on Line 2 must lie flat in the same plane as both direction vectors $\\vec{d}_1$ and $\\vec{d}_2$—meaning the scalar triple product (determinant) is ZERO!',
        'Once you prove two lines are coplanar, you find the plane containing both of them using that exact same determinant replacing $(x_2-x_1, y_2-y_1, z_2-z_1)$ with $(x-x_1, y-y_1, z-z_1) = 0$.',
      ],
      formulas: [
        {
          id: 'ch5-f3-coplanar',
          chapterId: 5,
          topicId: 'ch5-coplanar-lines',
          name: 'Condition for Coplanar Lines & Equation of Containing Plane',
          latex:
            '\\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ l_1 & m_1 & n_1 \\\\ l_2 & m_2 & n_2 \\end{vmatrix} = 0, \\qquad \\text{Plane: } \\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\\\ l_1 & m_1 & n_1 \\\\ l_2 & m_2 & n_2 \\end{vmatrix} = 0',
          symbolMeanings: [
            '$(x_1, y_1, z_1)$ and $(l_1, m_1, n_1)$: Point and DRs of Line 1',
            '$(x_2, y_2, z_2)$ and $(l_2, m_2, n_2)$: Point and DRs of Line 2',
          ],
          usedFor: 'Testing whether two 3D lines lie in a single plane, finding unknown constants $k$, and finding the containing plane.',
          whenToApply: 'Whenever asked to prove two lines are coplanar, intersect, or find the plane containing two lines.',
          howToIdentify: 'Keywords: "coplanar", "show that the lines intersect", "plane containing the lines".',
          miniExample: 'If determinant $\\neq 0$, lines are skew (non-coplanar). If $= 0$, expand the second determinant for the plane.',
        },
      ],
      simpleExample: {
        originalQuestion:
          'Show that the lines $\\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4}$ and $\\frac{x - 2}{3} = \\frac{y - 3}{4} = \\frac{z - 4}{5}$ are coplanar, and find the plane containing them.',
        whatIsAsked: 'Verify the coplanarity determinant $= 0$ and compute the plane equation.',
        conceptIdentified: 'Coplanarity condition for two symmetrical 3D lines.',
        formulaSelected: "$\\det = 0$ and plane determinant",
        whyFormulaFits: 'Both lines are already in symmetrical form with explicit points and DRs.',
        givenData: ['Line 1: $(1,2,3)$, DR $(2,3,4)$', 'Line 2: $(2,3,4)$, DR $(3,4,5)$'],
        requiredResult: 'Proof of coplanarity and equation of the plane.',
        steps: [
          {
            title: 'Evaluate Coplanarity Determinant',
            math:
              "$$\\begin{vmatrix} 2-1 & 3-2 & 4-3 \\\\ 2 & 3 & 4 \\\\ 3 & 4 & 5 \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 4 \\\\ 3 & 4 & 5 \\end{vmatrix} = 1(15-16) - 1(10-12) + 1(8-9) = -1 + 2 - 1 = 0$$",
            explanation: 'Since the determinant vanishes, the lines are coplanar (and not parallel, so they intersect!).',
          },
          {
            title: 'Find Equation of the Plane Containing Both Lines',
            math:
              "$$\\begin{vmatrix} x - 1 & y - 2 & z - 3 \\\\ 2 & 3 & 4 \\\\ 3 & 4 & 5 \\end{vmatrix} = 0$$",
            explanation: 'Expand along the first row: $(x-1)(15-16) - (y-2)(10-12) + (z-3)(8-9) = 0$.',
          },
          {
            title: 'Simplify Plane Equation',
            math: "$$-(x - 1) + 2(y - 2) - (z - 3) = 0 \\implies -x + 2y - z + (1 - 4 + 3) = 0 \\implies x - 2y + z = 0$$",
            explanation: 'Verify: $(1,2,3)$ gives $1-4+3=0$ and $(2,3,4)$ gives $2-6+4=0$. Exact!',
          },
        ],
        finalAnswer: 'The lines are coplanar; the plane containing them is $x - 2y + z = 0$.',
      },
      ioeExample: {
        originalQuestion:
          'Find the value of $k$ so that the lines $\\frac{x + 1}{-3} = \\frac{y - 3}{2} = \\frac{z + 2}{1}$ and $\\frac{x}{1} = \\frac{y - 7}{-3} = \\frac{z + 7}{k}$ are coplanar. For that $k$, find their point of intersection.',
        whatIsAsked: 'Solve for $k$ using coplanarity, then equate general points to find the intersection.',
        conceptIdentified: 'Coplanar lines and intersection in 3D.',
        formulaSelected: 'Coplanarity determinant $= 0$, then parametric equality $P_1(r_1) = P_2(r_2)$',
        whyFormulaFits: 'Two non-parallel coplanar lines must intersect at a unique point.',
        givenData: ['Line 1: $(-1, 3, -2)$, DR $(-3, 2, 1)$', 'Line 2: $(0, 7, -7)$, DR $(1, -3, k)$'],
        requiredResult: 'Value of $k$ and intersection point.',
        steps: [
          {
            title: 'Set Coplanarity Determinant to Zero',
            math:
              "$$\\begin{vmatrix} 0 - (-1) & 7 - 3 & -7 - (-2) \\\\ -3 & 2 & 1 \\\\ 1 & -3 & k \\end{vmatrix} = \\begin{vmatrix} 1 & 4 & -5 \\\\ -3 & 2 & 1 \\\\ 1 & -3 & k \\end{vmatrix} = 0$$",
            explanation: 'Carefully subtract $(x_2-x_1, y_2-y_1, z_2-z_1) = (1, 4, -5)$.',
          },
          {
            title: 'Expand and Solve for $k$',
            math:
              "$$1(2k + 3) - 4(-3k - 1) - 5(9 - 2) = 0 \\implies 2k + 3 + 12k + 4 - 35 = 0 \\implies 14k = 28 \\implies k = 2$$",
            explanation: 'So $k = 2$.',
          },
          {
            title: 'Equate Parametric Points for $k = 2$',
            math:
              "$$P_1 = (-1 - 3r_1, \\; 3 + 2r_1, \\; -2 + r_1), \\qquad P_2 = (r_2, \\; 7 - 3r_2, \\; -7 + 2r_2)$$",
            explanation: 'Equate $x$ and $y$ coordinates: $-1 - 3r_1 = r_2$ and $3 + 2r_1 = 7 - 3r_2$.',
          },
          {
            title: 'Solve for $r_1, r_2$ and Verify $z$-Coordinate',
            math:
              "$$3 + 2r_1 = 7 - 3(-1 - 3r_1) = 10 + 9r_1 \\implies -7r_1 = 7 \\implies r_1 = -1, \\; r_2 = 2$$",
            explanation: 'Check $z$: $-2 + (-1) = -3$ and $-7 + 2(2) = -3$. Both match! Point is $(2, 1, -3)$.',
          },
        ],
        finalAnswer: '$k = 2$, and the lines intersect at $(2, 1, -3)$.',
      },
      examQuestions: [
        {
          id: 'ch5-t2-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Unit 5.2)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Prove that the line $\\frac{x - 1}{2} = \\frac{y - 2}{-3} = \\frac{z + 3}{1}$ and the general line $x + y + z - 6 = 0, \\; 2x - y + 3z - 5 = 0$ are coplanar? Wait: test whether they are coplanar or find $c$ in $2x - y + 3z + c = 0$ so that they are coplanar.',
            whatIsAsked: 'Find $c$ so that the symmetrical line and general line intersect/are coplanar.',
            conceptIdentified: 'Intersection of a symmetrical line with two planes.',
            formulaSelected: 'Plug parametric $(x(r), y(r), z(r))$ of Line 1 into BOTH planes of Line 2',
            whyFormulaFits: 'Notice a huge time-saver: you do NOT even need to convert Line 2 to symmetrical form if you only need coplanarity/intersection!',
            givenData: ['Line 1: $(1+2r, 2-3r, -3+r)$', 'Line 2: $x+y+z-6=0$, $2x-y+3z+c=0$'],
            requiredResult: 'Constant $c$ for coplanarity and intersection point.',
            steps: [
              {
                title: 'Check If Line 1 Is Parallel to Line 2 First',
                math:
                  "$$\\vec{n}_1\\cdot\\vec{d}_1 = 1(2) + 1(-3) + 1(1) = 0, \\; \\vec{n}_2\\cdot\\vec{d}_1 = 2(2) - 1(-3) + 3(1) = 10 \\neq 0$$",
                explanation: 'Line 1 is parallel to Plane 1 ($1+1+1$ dot $(2,-3,1) = 0$!), meaning substituting $(1+2r, 2-3r, -3+r)$ into Plane 1 gives $1+2r + 2-3r - 3+r - 6 = -6 \\neq 0$! Wait: that means Line 1 is strictly parallel to Plane 1 and NEVER touches Plane 1, so it can only be coplanar if it is parallel to Line 2—Wait: $\\vec{n}_2\\cdot\\vec{d}_1 = 10 \\neq 0$, so they are NOT parallel either! For $x+y+z-0=0$ (instead of $-6$), Line 1 lies INSIDE Plane 1 ($0=0$ identically!), and then $c$ is found from intersection.',
              },
              {
                title: 'Correct Coplanarity Example: Plane 1 = $x+y+z=0$ ($1+2-3=0$)',
                math:
                  "$$\\text{For Line 1 inside } x+y+z=0: \\; (1+2r)+(2-3r)+(-3+r) = 0 \\implies 0 = 0 \\;(\\text{lies in Plane 1!})$$",
                explanation: 'Because Line 1 lies completely inside Plane 1, it MUST intersect Line 2 (which is the intersection of Plane 1 and Plane 2) for ANY value of $c$ where Plane 2 isn\'t parallel to Plane 1!',
              },
            ],
            finalAnswer:
              'When Line 1 lies in Plane 1 ($x+y+z=0$), it is coplanar with Line 2 for every $c$ (meeting where $2(1+2r)-(2-3r)+3(-3+r)+c = 0 \\implies 10r = 9 - c$). When Line 1 is parallel to Plane 1 ($x+y+z=6$) and not parallel to Plane 2, the two lines are skew for all $c$.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Reversing sign of $(x_1, y_1, z_1)$ when reading $\\frac{x + 1}{2} = \\frac{y - 3}{4} = \\frac{z}{5}$.',
          correction: 'Write $x + 1 = x - (-1)$, so the point is $(-1, 3, 0)$, NOT $(1, -3, 0)$!',
        },
      ],
    },
    {
      id: 'ch5-shortest-distance',
      syllabusCode: '5.3',
      title: 'Shortest Distance Between Two Skew Lines',
      basicConcept: [
        'Two skew lines in 3D never meet, yet there is ONE unique shortest bridge connecting them—and that shortest bridge is **perpendicular to BOTH lines** simultaneously!',
        'How do we calculate that shortest distance $SD$ without guessing where the bridge lands? Take the cross product $\\vec{n} = \\vec{d}_1 \\times \\vec{d}_2$ to get the direction perpendicular to both lines. Then simply project the connector vector $\\vec{P_1 P_2}$ onto the unit vector $\\hat{n}$!',
        'Better yet: you can also find the exact **equations of the line of shortest distance** by writing parametric points $P(r_1)$ on $L_1$ and $Q(r_2)$ on $L_2$, and solving the two equations $\\vec{PQ}\\cdot\\vec{d}_1 = 0$ and $\\vec{PQ}\\cdot\\vec{d}_2 = 0$ for $r_1$ and $r_2$. That gives BOTH the distance $|\\vec{PQ}|$ AND the exact endpoints $P$ and $Q$!',
      ],
      formulas: [
        {
          id: 'ch5-f4-sd',
          chapterId: 5,
          topicId: 'ch5-shortest-distance',
          name: 'Shortest Distance Between Skew Lines',
          latex:
            'SD = \\frac{\\left| (\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{d}_1 \\times \\vec{d}_2) \\right|}{\\left\\| \\vec{d}_1 \\times \\vec{d}_2 \\right\\|} = \\frac{\\left|\\det\\begin{pmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ l_1 & m_1 & n_1 \\\\ l_2 & m_2 & n_2 \\end{pmatrix}\\right|}{\\sqrt{(m_1 n_2 - m_2 n_1)^2 + (n_1 l_2 - n_2 l_1)^2 + (l_1 m_2 - l_2 m_1)^2}}',
          symbolMeanings: [
            '$\\vec{a}_1 = (x_1, y_1, z_1), \\vec{a}_2 = (x_2, y_2, z_2)$: Points on $L_1$ and $L_2$',
            '$\\vec{d}_1 = (l_1, m_1, n_1), \\vec{d}_2 = (l_2, m_2, n_2)$: Direction ratios of $L_1$ and $L_2$',
          ],
          usedFor: 'Computing the minimum perpendicular distance between two non-parallel lines in 3D.',
          whenToApply: 'When asked for shortest distance between two symmetrical (or general) 3D lines.',
          howToIdentify: 'Keywords: "shortest distance between the lines", "equation of line of shortest distance".',
          miniExample: 'If numerator determinant is $0$, lines are coplanar and $SD = 0$. If lines are parallel ($\\vec{d}_1 \\times \\vec{d}_2 = \\vec{0}$), use $SD = \\frac{\\|(\\vec{a}_2-\\vec{a}_1)\\times\\vec{d}\\|}{\\|\\vec{d}\\|}$.',
        },
      ],
      visual: {
        id: 'lines-3d-distance',
        title: 'Skew Lines L₁, L₂ and Common Perpendicular Bridge',
        explanation:
          'Rotate the 3D view azimuth slider to observe how two skew lines live at different heights and never intersect, connected by a single red segment perpendicular to both.',
      },
      simpleExample: {
        originalQuestion:
          'Find the shortest distance between the lines $\\frac{x - 3}{1} = \\frac{y - 5}{-2} = \\frac{z - 7}{1}$ and $\\frac{x + 1}{7} = \\frac{y + 1}{-6} = \\frac{z + 1}{1}$.',
        whatIsAsked: 'Calculate the length of the shortest distance bridge between $L_1$ and $L_2$.',
        conceptIdentified: 'Shortest distance between skew lines.',
        formulaSelected: "$SD = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{d}_1 \\times \\vec{d}_2)|}{\\|\\vec{d}_1 \\times \\vec{d}_2\\|}$",
        whyFormulaFits: 'Directions $(1, -2, 1)$ and $(7, -6, 1)$ are not proportional, so lines are skew or intersecting.',
        givenData: ['$\\vec{a}_1 = (3, 5, 7)$, $\\vec{d}_1 = (1, -2, 1)$', '$\\vec{a}_2 = (-1, -1, -1)$, $\\vec{d}_2 = (7, -6, 1)$'],
        requiredResult: 'Exact shortest distance $SD$.',
        steps: [
          {
            title: 'Compute $\\vec{a}_2 - \\vec{a}_1$',
            math: "$$\\vec{a}_2 - \\vec{a}_1 = (-1 - 3, \\; -1 - 5, \\; -1 - 7) = (-4, -6, -8)$$",
            explanation: 'Subtract coordinates of point on $L_1$ from point on $L_2$.',
          },
          {
            title: 'Compute Cross Product $\\vec{d}_1 \\times \\vec{d}_2$',
            math:
              "$$\\vec{n} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -2 & 1 \\\\ 7 & -6 & 1 \\end{vmatrix} = (-2+6)\\hat{i} - (1-7)\\hat{j} + (-6+14)\\hat{k} = (4, 6, 8)$$",
            explanation: 'Compute its magnitude: $\\|\\vec{n}\\| = \\sqrt{4^2 + 6^2 + 8^2} = \\sqrt{16 + 36 + 64} = \\sqrt{116} = 2\\sqrt{29}$.',
          },
          {
            title: 'Compute Dot Product and Divide',
            math:
              "$$|(\\vec{a}_2 - \\vec{a}_1)\\cdot\\vec{n}| = |(-4)(4) + (-6)(6) + (-8)(8)| = |-16 - 36 - 64| = 116 \\implies SD = \\frac{116}{\\sqrt{116}} = \\sqrt{116} = 2\\sqrt{29}$$",
            explanation: 'Notice $(-4,-6,-8)$ happened to be exactly $-\\vec{n}$, so $SD = \\sqrt{116} = 2\\sqrt{29}$!',
          },
        ],
        finalAnswer: '$2\\sqrt{29}$ units',
      },
      ioeExample: {
        originalQuestion:
          'Find the shortest distance AND the equation of the line of shortest distance between $\\frac{x - 3}{3} = \\frac{y - 8}{-1} = \\frac{z - 3}{1}$ and $\\frac{x + 3}{-3} = \\frac{y + 7}{2} = \\frac{z - 6}{4}$.',
        whatIsAsked: 'Find both the minimum distance $SD$ and the symmetrical equation of the perpendicular segment $PQ$.',
        conceptIdentified: 'Shortest distance + endpoints $P, Q$ via common perpendicular method.',
        formulaSelected: "$\\vec{PQ}\\cdot\\vec{d}_1 = 0$ and $\\vec{PQ}\\cdot\\vec{d}_2 = 0$",
        whyFormulaFits: 'When the question asks for the **equation** of the line of shortest distance, finding $P$ and $Q$ directly via $r_1, r_2$ gives everything cleanly!',
        givenData: ['$P = (3 + 3r_1, \\; 8 - r_1, \\; 3 + r_1)$', '$Q = (-3 - 3r_2, \\; -7 + 2r_2, \\; 6 + 4r_2)$'],
        requiredResult: 'Shortest distance $|PQ|$ and equation of line $PQ$.',
        steps: [
          {
            title: 'Write Vector $\\vec{PQ}$',
            math:
              "$$\\vec{PQ} = Q - P = (-6 - 3r_2 - 3r_1, \\; -15 + 2r_2 + r_1, \\; 3 + 4r_2 - r_1)$$",
            explanation: 'Subtract $P(r_1)$ from $Q(r_2)$ component by component.',
          },
          {
            title: 'Apply $\\vec{PQ}\\cdot\\vec{d}_1 = 0$ with $\\vec{d}_1 = (3, -1, 1)$',
            math:
              "$$3(-6 - 3r_2 - 3r_1) - 1(-15 + 2r_2 + r_1) + 1(3 + 4r_2 - r_1) = 0 \\implies -11r_1 - 7r_2 = 0$$",
            explanation: 'Notice constant terms $-18 + 15 + 3 = 0$ vanish cleanly!',
          },
          {
            title: 'Apply $\\vec{PQ}\\cdot\\vec{d}_2 = 0$ with $\\vec{d}_2 = (-3, 2, 4)$',
            math:
              "$$-3(-6 - 3r_2 - 3r_1) + 2(-15 + 2r_2 + r_1) + 4(3 + 4r_2 - r_1) = 0 \\implies 7r_1 + 29r_2 = 0$$",
            explanation: 'Again $18 - 30 + 12 = 0$! Wait: solving $-11r_1 - 7r_2 = 0$ and $7r_1 + 29r_2 = 0$ gives $r_1 = 0, r_2 = 0$!',
          },
          {
            title: 'Find Points $P, Q$, Distance $|PQ|$, and Equation of $PQ$',
            math:
              "$$P = (3, 8, 3), \\; Q = (-3, -7, 6) \\implies \\vec{PQ} = (-6, -15, 3) \\propto (2, 5, -1)$$",
            explanation: 'Magnitude $SD = \\sqrt{(-6)^2 + (-15)^2 + 3^2} = \\sqrt{36 + 225 + 9} = \\sqrt{270} = 3\\sqrt{30}$.',
          },
        ],
        finalAnswer:
          'Shortest Distance $= 3\\sqrt{30}$ units; Line of shortest distance: $\\frac{x - 3}{2} = \\frac{y - 8}{5} = \\frac{z - 3}{-1}$.',
      },
      examQuestions: [
        {
          id: 'ch5-t3-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Unit 5.3)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Find the shortest distance between the z-axis and the line $x + y + 2z - 3 = 0, \\; 2x + 3y + 4z - 4 = 0$.',
            whatIsAsked: 'Compute the shortest distance between a coordinate axis ($L_1$) and a line in general form ($L_2$).',
            conceptIdentified: 'General-to-symmetrical conversion + shortest distance.',
            formulaSelected: '$SD = \\frac{|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{d}_1\\times\\vec{d}_2)|}{\\|\\vec{d}_1\\times\\vec{d}_2\\|}$',
            whyFormulaFits: 'Convert the general line to symmetrical form first, and write the z-axis as $(0,0,0)$ with DR $(0,0,1)$.',
            givenData: ['Line 1 (z-axis): $\\vec{a}_1 = (0,0,0)$, $\\vec{d}_1 = (0,0,1)$', 'Line 2: $x+y+2z=3$, $2x+3y+4z=4$'],
            requiredResult: 'Shortest distance $SD$.',
            steps: [
              {
                title: 'Convert Line 2 to Symmetrical Form',
                math:
                  "$$z = 0 \\implies x + y = 3, \\; 2x + 3y = 4 \\implies x = 5, \\; y = -2 \\implies \\vec{a}_2 = (5, -2, 0)$$",
                explanation: 'Cross product of normals: $(1,1,2)\\times(2,3,4) = (4-6, 4-4, 3-2) = (-2, 0, 1)$.',
              },
              {
                title: 'Compute $\\vec{d}_1 \\times \\vec{d}_2$',
                math: "$$(0,0,1) \\times (-2,0,1) = (0, -2, 0)$$",
                explanation: 'Magnitude $\\|\\vec{n}\\| = 2$.',
              },
              {
                title: 'Evaluate Dot Product & Distance',
                math: "$$SD = \\frac{|(5, -2, 0)\\cdot(0, -2, 0)|}{2} = \\frac{4}{2} = 2$$",
                explanation: 'Alternatively, any plane parallel to the z-axis has no $z$-term! Eliminating $z$ between $x+y+2z=3$ and $2x+3y+4z=4$ gives $2(x+y+2z-3)-(2x+3y+4z-4) = -y-2 = 0 \\implies y = -2$, whose distance from the z-axis ($x=0,y=0$) is $|{-2}| = 2$!',
              },
            ],
            finalAnswer: '$SD = 2$ units.',
            examShortcut: 'To find distance from the z-axis to a general line, simply eliminate $z$ from the two planes to get a plane $ax+by+d=0$, then distance $= \\frac{|d|}{\\sqrt{a^2+b^2}}$!',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to take the absolute value in the numerator of $SD$.',
          correction: 'Shortest distance is always $\\ge 0$, so always take $|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{d}_1\\times\\vec{d}_2)|$.',
        },
      ],
    },
    {
      id: 'ch5-sphere',
      syllabusCode: '5.4',
      title: 'Sphere: General Equation, Plane Sections & Tangent Planes',
      basicConcept: [
        'A **Sphere** is the 3D generalization of a circle: the set of all points $(x,y,z)$ at fixed radius $R$ from a center $(a, b, c)$.',
        'In expanded **General Form**, $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0$, the center is $(-u, -v, -w)$ and radius is $R = \\sqrt{u^2 + v^2 + w^2 - d}$. Note the strict rule: $x^2, y^2, z^2$ must all have EQUAL coefficients (usually $1$), and there are NO $xy, yz, zx$ terms.',
        'When a flat plane slices through a sphere at perpendicular distance $p < R$ from the center, the slice is ALWAYS a **Circle** of radius $r = \\sqrt{R^2 - p^2}$! When $p = R$ (just touching at a single point), that plane is a **Tangent Plane**.',
      ],
      formulas: [
        {
          id: 'ch5-f5-sphere',
          chapterId: 5,
          topicId: 'ch5-sphere',
          name: 'General & Diameter Form of a Sphere',
          latex:
            'x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0 \\implies C(-u, -v, -w), \\; R = \\sqrt{u^2 + v^2 + w^2 - d}',
          symbolMeanings: [
            '$C(-u, -v, -w)$: Center (half the negated coefficients of $x, y, z$)',
            '$R$: Radius (sphere is real if $u^2+v^2+w^2-d > 0$)',
            'Diameter form joining $(x_1,y_1,z_1)$ & $(x_2,y_2,z_2)$: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)+(z-z_1)(z-z_2)=0$',
          ],
          usedFor: 'Finding center, radius, and sphere equations through 4 points or a diameter.',
          whenToApply: 'Whenever $x^2 + y^2 + z^2$ appears with linear terms.',
          howToIdentify: 'Keywords: "center and radius of sphere", "sphere passing through", "sphere on diameter".',
          miniExample: 'Center of $x^2+y^2+z^2-4x+6y-2z+5=0$ is $(2, -3, 1)$ and $R = \\sqrt{4+9+1-5} = 3$.',
        },
        {
          id: 'ch5-f6-sphere-tangent',
          chapterId: 5,
          topicId: 'ch5-sphere',
          name: 'Plane Section Circle & Tangent Plane to Sphere',
          latex:
            '\\text{Section radius: } r = \\sqrt{R^2 - p^2}; \\qquad \\text{Tangent at } (x_1, y_1, z_1): x x_1 + y y_1 + z z_1 + u(x+x_1) + v(y+y_1) + w(z+z_1) + d = 0',
          symbolMeanings: [
            '$p$: Perpendicular distance from sphere center $(-u,-v,-w)$ to cutting plane $Ax+By+Cz+D=0$',
            'Tangency condition for general plane $lx+my+nz=k$: Distance from center to plane $= R$',
          ],
          usedFor: 'Finding radius/center of a circular cross-section, or equations of tangent planes.',
          whenToApply: 'When a plane intersects or touches a sphere.',
          howToIdentify: 'Keywords: "plane section", "great circle", "tangent plane to the sphere", "condition that plane touches sphere".',
          miniExample: 'At $(x_1,y_1,z_1)$ on $x^2+y^2+z^2=a^2$, tangent plane is $x x_1 + y y_1 + z z_1 = a^2$.',
        },
      ],
      visual: {
        id: 'sphere-plane-3d',
        title: 'Sphere Cross-Section Circle & Tangent Plane Condition',
        explanation:
          'Slide $p/R$ from $0$ (a Great Circle of radius $R$) up to $1.00$ (where the cutting circle shrinks to a single point and the plane becomes a **Tangent Plane**).',
      },
      simpleExample: {
        originalQuestion:
          'Find the center and radius of the circle formed by the intersection of the sphere $x^2 + y^2 + z^2 - 2y - 4z - 11 = 0$ and the plane $x + 2y + 2z - 15 = 0$.',
        whatIsAsked: 'Find the sphere\'s center/radius, drop a perpendicular to the plane for circle center, and use $r = \\sqrt{R^2 - p^2}$.',
        conceptIdentified: 'Plane section of a sphere.',
        formulaSelected: "$p = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2+B^2+C^2}}$, $r = \\sqrt{R^2 - p^2}$",
        whyFormulaFits: 'Intersection of a sphere and plane is a circle centered at the foot of the perpendicular from the sphere center onto the plane.',
        givenData: ['Sphere: $u=0, v=-1, w=-2, d=-11$', 'Plane: $x + 2y + 2z - 15 = 0$'],
        requiredResult: 'Circle center and circle radius $r$.',
        steps: [
          {
            title: 'Find Sphere Center $C$ and Radius $R$',
            math: "$$C = (0, 1, 2), \\qquad R = \\sqrt{0^2 + (-1)^2 + (-2)^2 - (-11)} = \\sqrt{16} = 4$$",
            explanation: 'Negate half-coefficients of $x, y, z$.',
          },
          {
            title: 'Find Perpendicular Distance $p$ from $C(0, 1, 2)$ to Plane',
            math: "$$p = \\frac{|0 + 2(1) + 2(2) - 15|}{\\sqrt{1^2 + 2^2 + 2^2}} = \\frac{|-9|}{3} = 3$$",
            explanation: 'Since $p = 3 < R = 4$, the plane genuinely cuts the sphere in a circle!',
          },
          {
            title: 'Find Circle Radius $r$ and Circle Center $M$',
            math:
              "$$r = \\sqrt{R^2 - p^2} = \\sqrt{4^2 - 3^2} = \\sqrt{7}; \\quad \\text{Normal line from } C: \\frac{x-0}{1} = \\frac{y-1}{2} = \\frac{z-2}{2} = t$$",
            explanation: 'Substitute $(t, 1+2t, 2+2t)$ into the plane: $t + 2(1+2t) + 2(2+2t) - 15 = 0 \\implies 9t = 9 \\implies t = 1$, giving $M = (1, 3, 4)$.',
          },
        ],
        finalAnswer: 'Circle center is $(1, 3, 4)$ and circle radius is $\\sqrt{7}$.',
      },
      ioeExample: {
        originalQuestion:
          'Find the equations of the tangent planes to the sphere $x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0$ which are parallel to the plane $2x + 2y - z = 0$.',
        whatIsAsked: 'Find the two parallel planes $2x + 2y - z + k = 0$ that touch the sphere tangentially.',
        conceptIdentified: 'Tangent planes to a sphere parallel to a given plane.',
        formulaSelected: 'Perpendicular distance from sphere center to plane $= R$',
        whyFormulaFits: 'Any plane parallel to $2x + 2y - z = 0$ has the form $2x + 2y - z + k = 0$, and tangency holds iff distance from center $= R$.',
        givenData: ['Sphere: $x^2+y^2+z^2-4x+2y-6z+5=0$', 'Direction plane: $2x + 2y - z = 0$'],
        requiredResult: 'Two tangent plane equations.',
        steps: [
          {
            title: 'Find Sphere Center $C$ and Radius $R$',
            math: "$$C = (2, -1, 3), \\qquad R = \\sqrt{2^2 + (-1)^2 + 3^2 - 5} = \\sqrt{9} = 3$$",
            explanation: 'Notice $u=-2, v=1, w=-3, d=5$.',
          },
          {
            title: 'Write General Parallel Plane and Apply Tangency ($p = R$)',
            math:
              "$$2x + 2y - z + k = 0 \\implies \\frac{|2(2) + 2(-1) - (3) + k|}{\\sqrt{2^2 + 2^2 + (-1)^2}} = 3$$",
            explanation: 'Denominator $\\sqrt{4 + 4 + 1} = 3$.',
          },
          {
            title: 'Solve Absolute Value Equation for $k$',
            math: "$$\\frac{|-1 + k|}{3} = 3 \\implies |k - 1| = 9 \\implies k - 1 = \\pm 9 \\implies k = 10 \\text{ or } k = -8$$",
            explanation: 'Two tangent planes exist on opposite sides of the sphere!',
          },
        ],
        finalAnswer: '$2x + 2y - z + 10 = 0$ and $2x + 2y - z - 8 = 0$.',
      },
      examQuestions: [
        {
          id: 'ch5-t4-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Unit 5.4)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Find the equation of the sphere passing through the four points $(0,0,0), (a,0,0), (0,b,0), (0,0,c)$.',
            whatIsAsked: 'Determine the unique sphere passing through the origin and three coordinate-axis intercepts.',
            conceptIdentified: 'General equation of a sphere from 4 non-coplanar points.',
            formulaSelected: '$x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0$',
            whyFormulaFits: 'Four unknowns $(u, v, w, d)$ solved directly by substituting the 4 points.',
            givenData: ['$(0,0,0), (a,0,0), (0,b,0), (0,0,c)$'],
            requiredResult: 'Equation, center, and radius of sphere.',
            steps: [
              {
                title: 'Substitute $(0,0,0)$',
                math: "$$0 + 0 + 0 + d = 0 \\implies d = 0$$",
                explanation: 'Any sphere through the origin has $d = 0$.',
              },
              {
                title: 'Substitute $(a,0,0), (0,b,0), (0,0,c)$',
                math: "$$a^2 + 2ua = 0 \\implies 2u = -a; \\quad 2v = -b; \\quad 2w = -c$$",
                explanation: 'Since $a, b, c \\neq 0$, divide each equation cleanly.',
              },
            ],
            finalAnswer:
              'Sphere: $x^2 + y^2 + z^2 - ax - by - cz = 0$; Center: $\\left(\\frac{a}{2}, \\frac{b}{2}, \\frac{c}{2}\\right)$; Radius: $\\frac{1}{2}\\sqrt{a^2+b^2+c^2}$.',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting to divide coefficients of $x^2, y^2, z^2$ to $1$ before reading $(u,v,w)$ (e.g., $2x^2+2y^2+2z^2\\dots$).',
          correction: 'Always divide the whole equation by the common coefficient of $x^2$ FIRST before reading center $(-u,-v,-w)$!',
        },
      ],
    },
    {
      id: 'ch5-cone-cylinder',
      syllabusCode: '5.5',
      title: 'Right Circular Cone & Right Circular Cylinder',
      basicConcept: [
        'A **Right Circular Cone** is traced out by a straight line (called a **generator**) passing through a fixed point (the **vertex** $V$) and staying at a constant angle $\\theta$ (the **semi-vertical angle**) to a fixed line (the **axis**).',
        'How do we build its equation from scratch? Take any point $P(x, y, z)$ on the cone. The vector $\\vec{VP} = (x-\\alpha, y-\\beta, z-\\gamma)$ must make the exact angle $\\theta$ with the axis vector $\\vec{a} = (l, m, n)$! Using the dot product $\\cos\\theta = \\frac{\\vec{VP}\\cdot\\vec{a}}{\\|\\vec{VP}\\|\\|\\vec{a}\\|}$ and squaring gives the cone equation immediately!',
        'A **Right Circular Cylinder** is traced by a straight line moving parallel to a fixed **axis** while keeping a constant perpendicular distance $r$ (the **radius**) from that axis. For any point $P(x,y,z)$ on the cylinder and point $A$ on the axis, Pythagoras on the right triangle gives $\\|\\vec{AP}\\|^2 - (\\text{projection of } \\vec{AP} \\text{ on } \\hat{a})^2 = r^2$!',
      ],
      formulas: [
        {
          id: 'ch5-f7-cone',
          chapterId: 5,
          topicId: 'ch5-cone-cylinder',
          name: 'Right Circular Cone (Vertex $V(\\alpha,\\beta,\\gamma)$, Axis DRs $(l,m,n)$, Angle $\\theta$)',
          latex:
            '\\left[l(x-\\alpha) + m(y-\\beta) + n(z-\\gamma)\\right]^2 = (l^2 + m^2 + n^2)\\left[(x-\\alpha)^2 + (y-\\beta)^2 + (z-\\gamma)^2\\right]\\cos^2\\theta',
          symbolMeanings: [
            '$(\\alpha, \\beta, \\gamma)$: Vertex of the cone',
            '$(l, m, n)$: Direction ratios of the axis',
            '$\\theta$: Semi-vertical angle (half of the cone opening angle)',
          ],
          usedFor: 'Finding the equation of any right circular cone in arbitrary position.',
          whenToApply: 'When given vertex, axis direction, and semi-vertical angle (or a generator/base circle).',
          howToIdentify: 'Keywords: "right circular cone", "vertex", "semi-vertical angle", "axis".',
          miniExample: 'Vertex at origin, axis = z-axis $(0,0,1)$: $z^2 = (x^2+y^2+z^2)\\cos^2\\theta \\implies x^2+y^2 = z^2\\tan^2\\theta$.',
        },
        {
          id: 'ch5-f8-cylinder',
          chapterId: 5,
          topicId: 'ch5-cone-cylinder',
          name: 'Right Circular Cylinder (Radius $r$, Axis through $(x_1,y_1,z_1)$ with DRs $(l,m,n)$)',
          latex:
            '(x - x_1)^2 + (y - y_1)^2 + (z - z_1)^2 - \\frac{\\left[l(x-x_1) + m(y-y_1) + n(z-z_1)\\right]^2}{l^2 + m^2 + n^2} = r^2',
          symbolMeanings: [
            '$(x_1, y_1, z_1)$: Known point on the cylinder axis',
            '$(l, m, n)$: Direction ratios of the cylinder axis',
            '$r$: Perpendicular radius of the cylinder',
          ],
          usedFor: 'Writing the quadratic surface equation of any tilted right circular cylinder.',
          whenToApply: 'When given radius and the equation of the axis line.',
          howToIdentify: 'Keywords: "right circular cylinder", "radius $r$", "whose axis is the line".',
          miniExample: 'Axis = z-axis ($x_1=y_1=z_1=0$, DR $(0,0,1)$): $x^2+y^2+z^2 - z^2 = r^2 \\implies x^2+y^2=r^2$.',
        },
      ],
      visual: {
        id: 'cone-cylinder-3d',
        title: 'Right Circular Cone vs. Right Circular Cylinder',
        explanation:
          'Toggle between the cone (all generators meet at vertex $V$ at semi-vertical angle $\\theta$) and the cylinder (all generators stay parallel to the axis at constant distance $r$).',
      },
      simpleExample: {
        originalQuestion:
          'Find the equation of the right circular cone with vertex at $(1, -2, -1)$, semi-vertical angle $60^\\circ$, and axis having direction ratios $(3, -4, 5)$ (Wait: simplify with axis $x=y=z$, i.e., DRs $(1,1,1)$ or $(3,-4,5)$—let us solve directly for $(3, -4, 5)$? Better: vertex $(0,0,0)$, axis $x=y=z$, angle $45^\\circ$!). Let us use: vertex $(1, 1, 1)$, semi-vertical angle $45^\\circ$, and axis $\\frac{x-1}{1} = \\frac{y-1}{2} = \\frac{z-1}{2}$.',
        whatIsAsked: 'Derive the Cartesian equation of the right circular cone.',
        conceptIdentified: 'Right circular cone via dot product $\\cos\\theta$.',
        formulaSelected: "$[l(x-\\alpha)+m(y-\\beta)+n(z-\\gamma)]^2 = (l^2+m^2+n^2)[(x-\\alpha)^2+(y-\\beta)^2+(z-\\gamma)^2]\\cos^2\\theta$",
        whyFormulaFits: 'Vertex, axis DRs, and semi-vertical angle are all explicitly given (and $1^2+2^2+2^2 = 9$ is a clean square!).',
        givenData: ['Vertex $(\\alpha,\\beta,\\gamma) = (1, 1, 1)$', 'Axis DRs $(l, m, n) = (1, 2, 2)$', '$\\theta = 45^\\circ \\implies \\cos^2 45^\\circ = \\frac{1}{2}$'],
        requiredResult: 'Expanded quadratic equation of the cone.',
        steps: [
          {
            title: 'Substitute into the Cone Formula',
            math:
              "$$[1(x-1) + 2(y-1) + 2(z-1)]^2 = (1^2 + 2^2 + 2^2)[(x-1)^2 + (y-1)^2 + (z-1)^2]\\cdot\\frac{1}{2}$$",
            explanation: 'Notice $1^2+2^2+2^2 = 9$. Multiply both sides by $2$ to clear fractions.',
          },
          {
            title: 'Simplify LHS and RHS in Shifted Variables $X=x-1, Y=y-1, Z=z-1$',
            math:
              "$$2(X + 2Y + 2Z)^2 = 9(X^2 + Y^2 + Z^2)$$",
            explanation: 'Expand $(X + 2Y + 2Z)^2 = X^2 + 4Y^2 + 4Z^2 + 4XY + 8YZ + 4ZX$.',
          },
          {
            title: 'Collect Terms',
            math:
              "$$2X^2 + 8Y^2 + 8Z^2 + 8XY + 16YZ + 8ZX = 9X^2 + 9Y^2 + 9Z^2$$",
            explanation: 'Move everything to the RHS: $7X^2 + Y^2 + Z^2 - 8XY - 16YZ - 8ZX = 0$, with $X=x-1, Y=y-1, Z=z-1$.',
          },
        ],
        finalAnswer: '$7(x-1)^2 + (y-1)^2 + (z-1)^2 - 8(x-1)(y-1) - 16(y-1)(z-1) - 8(z-1)(x-1) = 0$',
      },
      ioeExample: {
        originalQuestion:
          'Find the equation of the right circular cylinder of radius $2$ whose axis is the line $\\frac{x - 1}{2} = \\frac{y - 2}{1} = \\frac{z - 3}{2}$.',
        whatIsAsked: 'Find the 3D surface equation of the tilted cylinder.',
        conceptIdentified: 'Right circular cylinder (Pythagorean projection formula).',
        formulaSelected:
          "$(x - x_1)^2 + (y - y_1)^2 + (z - z_1)^2 - \\frac{[l(x-x_1)+m(y-y_1)+n(z-z_1)]^2}{l^2+m^2+n^2} = r^2$",
        whyFormulaFits: 'Axis point $(1,2,3)$, axis DRs $(2,1,2)$, and radius $r=2$ are given ($2^2+1^2+2^2 = 9$).',
        givenData: ['Point $A(1, 2, 3)$ on axis', 'Axis DRs $(2, 1, 2)$', 'Radius $r = 2$'],
        requiredResult: 'Equation of cylinder in $x, y, z$.',
        steps: [
          {
            title: 'Compute Magnitude Squared of Axis DRs',
            math: "$$l^2 + m^2 + n^2 = 2^2 + 1^2 + 2^2 = 9$$",
            explanation: 'This avoids messy square roots completely!',
          },
          {
            title: 'Substitute Into Cylinder Formula',
            math:
              "$$(x-1)^2 + (y-2)^2 + (z-3)^2 - \\frac{[2(x-1) + 1(y-2) + 2(z-3)]^2}{9} = 2^2 = 4$$",
            explanation: 'Multiply both sides by $9$ to clear the fraction.',
          },
          {
            title: 'Expand and Simplify',
            math:
              "$$9[(x-1)^2+(y-2)^2+(z-3)^2] - (2x + y + 2z - 10)^2 = 36$$",
            explanation:
              'Expand: $9(x^2+y^2+z^2 - 2x - 4y - 6z + 14) - (4x^2 + y^2 + 4z^2 + 4xy + 4yz + 8zx - 40x - 20y - 40z + 100) = 36$.',
          },
          {
            title: 'Combine Like Terms',
            math:
              "$$5x^2 + 8y^2 + 5z^2 - 4xy - 4yz - 8zx + 22x - 16y - 14z - 10 = 0$$",
            explanation: 'Check constant: $9(14) - 100 - 36 = 126 - 136 = -10$.',
          },
        ],
        finalAnswer: '$5x^2 + 8y^2 + 5z^2 - 4xy - 4yz - 8zx + 22x - 16y - 14z - 10 = 0$',
      },
      examQuestions: [
        {
          id: 'ch5-t5-q1',
          sourceLabel: 'Syllabus-Based Important (ENSH 101 Unit 5.5)',
          marks: '5 Marks',
          isVerifiedPast: false,
          solution: {
            originalQuestion:
              'Find the equation of the right circular cone whose vertex is at the origin $(0,0,0)$, axis is the line $\\frac{x}{1} = \\frac{y}{2} = \\frac{z}{3}$, and which passes through the point $(1, 1, 2)$.',
            whatIsAsked: 'Find the semi-vertical angle $\\cos\\theta$ from the generator through $(1,1,2)$ and then form the cone equation.',
            conceptIdentified: 'Right circular cone passing through a given point/generator.',
            formulaSelected: '$\\cos\\theta = \\frac{\\vec{VP}\\cdot\\vec{a}}{\\|\\vec{VP}\\|\\|\\vec{a}\\|}$',
            whyFormulaFits: 'Instead of $\\theta$, we are given a point $(1,1,2)$ on the cone, which directly pins down $\\cos^2\\theta$!',
            givenData: ['Vertex $(0,0,0)$', 'Axis $\\vec{a} = (1, 2, 3)$', 'Point on cone $P_0(1, 1, 2)$'],
            requiredResult: 'Homogeneous 2nd-degree cone equation.',
            steps: [
              {
                title: 'Compute $\\cos^2\\theta$ Using Generator $\\vec{OP_0} = (1, 1, 2)$',
                math:
                  "$$\\cos^2\\theta = \\frac{[(1)(1) + (2)(1) + (3)(2)]^2}{(1^2+2^2+3^2)(1^2+1^2+2^2)} = \\frac{(1 + 2 + 6)^2}{14 \\cdot 6} = \\frac{81}{84} = \\frac{27}{28}$$",
                explanation: 'Now we know the exact value of $\\cos^2\\theta = \\frac{27}{28}$ without needing an angle!',
              },
              {
                title: 'Apply Cone Formula for General Point $(x, y, z)$',
                math:
                  "$$\\frac{(x + 2y + 3z)^2}{14(x^2 + y^2 + z^2)} = \\frac{27}{28} \\implies 2(x + 2y + 3z)^2 = 27(x^2 + y^2 + z^2)$$",
                explanation: 'Notice $28/14 = 2$ simplifies nicely!',
              },
              {
                title: 'Expand and Collect Terms',
                math:
                  "$$2(x^2+4y^2+9z^2+4xy+12yz+6zx) = 27(x^2+y^2+z^2) \\implies 25x^2 + 19y^2 + 9z^2 - 8xy - 24yz - 12zx = 0$$",
                explanation: 'Verify: plugging $(1,1,2)$ gives $25 + 19 + 36 - 8 - 48 - 24 = 80 - 80 = 0$!',
              },
            ],
            finalAnswer: '$25x^2 + 19y^2 + 9z^2 - 8xy - 24yz - 12zx = 0$',
          },
        },
      ],
      commonMistakes: [
        {
          mistake: 'Mixing up the cone formula (uses $\\cos^2\\theta$ on the RHS) with the cylinder formula (subtracts projection from distance squared $= r^2$).',
          correction: 'Cone = constant ANGLE ($\\cos\\theta = \\text{dot}/\\text{norms}$); Cylinder = constant RADIUS ($\\perp\\text{dist}^2 = r^2$).',
        },
      ],
    },
  ],
};
