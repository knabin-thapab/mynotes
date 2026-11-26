export interface SyllabusUnit {
  unitNumber: number;
  title: string;
  hours: number;
  subtopics: {
    code: string;
    title: string;
    details?: string[];
  }[];
}

export const COURSE_META = {
  subject: 'Engineering Mathematics I',
  courseCode: 'ENSH 101',
  program: 'Bachelor in Computer Engineering (BCT)',
  university: 'Tribhuvan University – Institute of Engineering (IOE)',
  semester: 'Year I, Part I (First Semester)',
  curriculum: 'IOE 2080 Syllabus (Effective 2080 Batch Onwards)',
  lectureHours: 3,
  tutorialHours: 2,
  practicalHours: 0,
  totalHours: 45,
  tutorialTotalHours: 30,
};

export const OFFICIAL_SYLLABUS_2080: SyllabusUnit[] = [
  {
    unitNumber: 1,
    title: 'Derivatives and its Applications',
    hours: 10,
    subtopics: [
      {
        code: '1.1',
        title: 'Review of derivative and differentiability, mean value theorems with interpretations',
      },
      {
        code: '1.2',
        title: "Indeterminate forms, types and their real life examples, L-Hospital's rule",
      },
      {
        code: '1.3',
        title: 'Power series of single valued functions',
        details: ["1.3.1 Taylor's series", "1.3.2 Maclaurin's series"],
      },
      {
        code: '1.4',
        title: 'Asymptotes to Cartesian and Polar curves',
      },
      {
        code: '1.5',
        title: 'Pedal equation to Cartesian and Polar curves',
      },
      {
        code: '1.6',
        title: 'Curvature and radius of curvature for Cartesian curves',
      },
    ],
  },
  {
    unitNumber: 2,
    title: 'Antiderivatives and its Applications',
    hours: 11,
    subtopics: [
      {code: '2.1', title: 'Review of definite and indefinite integrals'},
      {code: '2.2', title: 'Differentiation under integral sign'},
      {code: '2.3', title: 'Improper integrals'},
      {code: '2.4', title: 'Application of Beta and Gamma functions'},
      {
        code: '2.5',
        title: 'Area, arc length, volume and surface of revolution in plane for Cartesian curves',
      },
      {code: '2.6', title: 'Centroid and moment of inertia under area of curve'},
    ],
  },
  {
    unitNumber: 3,
    title: 'Ordinary Differential Equations and its Applications',
    hours: 10,
    subtopics: [
      {
        code: '3.1',
        title:
          'Review of order, degree, solution of first order first degree differential equations by variable separation method and solution of homogeneous equations',
      },
      {
        code: '3.2',
        title:
          "Linear differential equation and equations reducible to linear differential equation of first order Bernoulli's equation, modeling electric circuit",
      },
      {
        code: '3.3',
        title: "First order and higher degree differential equations; Clairaut's form",
      },
      {
        code: '3.4',
        title:
          "Linear second order differential equations with constant coefficient and variable coefficients reducible to constant coefficients, Cauchy's equations and modeling mass spring system",
      },
      {code: '3.5', title: 'Application in physical sciences and engineering'},
    ],
  },
  {
    unitNumber: 4,
    title: 'Plane Analytic Geometry',
    hours: 4,
    subtopics: [
      {code: '4.1', title: 'Transformation of coordinates: Translation and rotation'},
      {
        code: '4.2',
        title: 'Equation of conic in Cartesian and Polar form, identification of conics',
      },
    ],
  },
  {
    unitNumber: 5,
    title: 'Three dimensional geometry',
    hours: 10,
    subtopics: [
      {code: '5.1', title: 'The straight line: Symmetrical and general form'},
      {code: '5.2', title: 'Coplanar lines'},
      {code: '5.3', title: 'Shortest distance'},
      {code: '5.4', title: 'Sphere: General equation, plane section by planes, tangent planes'},
      {code: '5.5', title: 'Introduction to right circular cone and right circular cylinder'},
    ],
  },
];

export const SYLLABUS_VERIFICATION_REPORT = [
  {
    area: 'Unit 5: Three-Dimensional Geometry (10 hours)',
    status: 'Major New Addition in 2080 ENSH 101',
    detail:
      'In the older SH 401 curriculum, 3D Geometry (Straight lines, Coplanar lines, Shortest distance, Sphere, Cone, Cylinder) was taught in Engineering Mathematics II. In the 2080 ENSH 101 syllabus, it is officially Unit 5 (10 hours) of Semester 1. Consequently, older SH 401 past papers do not contain Unit 5 questions; preparation for Unit 5 uses Syllabus-Based and Predicted questions.',
  },
  {
    area: 'Unit 1: Leibnitz Theorem & Polar Curvature (1.1, 1.6)',
    status: 'Scope Refined',
    detail:
      "Official 2080 ENSH 101 specifies '1.6 Curvature and radius of curvature for Cartesian curves' (polar curvature is not explicitly listed in 1.6, though it appeared frequently in SH 401). Also, Leibnitz's theorem on nth derivatives appeared as Question 1 in almost every SH 401 paper and falls under '1.1 Review of derivative and differentiability' / higher-order derivatives, so it is taught clearly with past-paper context.",
  },
  {
    area: 'Unit 2: Improper Integrals, Polar Curves & Centroid / MI (2.3, 2.5, 2.6)',
    status: 'Expanded Applications',
    detail:
      "2080 ENSH 101 explicitly lists '2.3 Improper integrals' and adds '2.6 Centroid and moment of inertia under area of curve' (which was rare/absent in older SH 401 papers). Section 2.5 specifies 'Area, arc length, volume and surface of revolution in plane for Cartesian curves', whereas older SH 401 papers often asked polar cardioids.",
  },
  {
    area: 'Unit 3: Mass-Spring System (3.4)',
    status: 'Explicit Modelling Topic Added',
    detail:
      "Alongside electric circuit modelling (3.2) and physical applications like Newton's cooling/growth (3.5), 2080 ENSH 101 explicitly includes 'modeling mass spring system' in 3.4.",
  },
  {
    area: 'Unit 4: Plane Analytic Geometry (4 hours)',
    status: 'Reduced Hours (4 hrs)',
    detail:
      'Focuses tightly on 4.1 Translation & Rotation of axes and 4.2 Cartesian & Polar equations of conics and identification of conics. Older SH 401 dedicated more weight to standard ellipse/hyperbola derivations and tangent/normal conditions.',
  },
];

export const OFFICIAL_REFERENCES = [
  'Jeffery, A. (2001). Advanced Engineering Mathematics. Academic Press.',
  "O'Neill, P.V. (2003). Advanced Engineering Mathematics. Thomson Learning.",
  'Kreyszig, E. (1993). Advanced Engineering Mathematics (Latest Edition). John Wiley & Sons.',
  'Sastry, S.S. (2008). Engineering Mathematics Volume I and II. PHI India.',
  'Wylie, C., Barrett, L. (1995). Advanced Engineering Mathematics (Latest Edition). McGraw-Hill College.',
  'Thomas, G.B., Finney, R.L. (1984). Calculus and Analytic Geometry (Latest Edition). Addison-Wesley.',
];
