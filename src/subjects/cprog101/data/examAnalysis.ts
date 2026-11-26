export interface PastPaperRecord {
  session: string;
  examType: string;
  courseCode: string;
  fullMarks: number;
  passMarks: number;
  keyHighlights: string;
}

export interface CurriculumComparisonRow {
  aspect: string;
  oldCt401: string;
  newEnct101: string;
}

export interface RepeatedCluster {
  topic: string;
  chapterNumber: number;
  chapterId: string;
  enct101Sessions: string[];
  ct401SessionsSample: string[];
  typicalMarks: string;
  note: string;
}

export interface StudyPhase {
  phase: string;
  title: string;
  chapters: string;
  whatToDo: string[];
}

export const EXAM_PAPERS_SUMMARY = {
  enct101Count: 5,
  ct401Count: 30,
  totalCount: 35,
  enct101DateRange: '2081 Baishakh – 2082 Chaitra',
  ct401DateRange: '2067 Ashadh – 2083 Baishakh',
};

export const NEW_CURRICULUM_PAPERS: PastPaperRecord[] = [
  {
    session: '2082 Chaitra',
    examType: 'Regular (New Course)',
    courseCode: 'ENCT 101',
    fullMarks: 60,
    passMarks: 24,
    keyHighlights:
      'Flowchart (primes 1–1000), C execution steps, operator precedence, formatted vs unformatted I/O, iteration vs recursion, diamond pattern, string reverse/palindrome without library, square matrix diagonal sum, storage classes & recursive GCD+LCM, Student topper struct (48 students) via function, file copy source.txt->destination.txt, recent language vs C.',
  },
  {
    session: '2082 Kartik',
    examType: 'Back (New Course)',
    courseCode: 'ENCT 101',
    fullMarks: 60,
    passMarks: 24,
    keyHighlights:
      'C compiler for C++, factorial flowchart, preprocessor directives & identifier rules, prefix vs postfix ++, gets() for numeric data & type casting output trace, counter vs sentinel loop & prime/composite, function prototype & recursive Nth Fibonacci, NxN replace primary diagonal with min + 3D array validity, string as array & 4 <string.h> functions, pointer arithmetic, nested struct, text vs binary & student.txt, 2 OOP features.',
  },
  {
    session: '2081 Chaitra',
    examType: 'Regular (New Course)',
    courseCode: 'ENCT 101',
    fullMarks: 60,
    passMarks: 24,
    keyHighlights:
      'C in compiler design, preprocessor & statement counting, printf flags/precision, Greenhouse climate control system (6 marks), shorthand operator & even sum 1..N flowchart, 1D sort & 2nd highest, strrev() & manual string copy, FindRev() UDF + static main() recursion trace, void/bad pointers & average via pointer, Employee > 50,000 struct, test.txt write & display, POP vs OOP.',
  },
  {
    session: '2081 Kartik',
    examType: 'Regular/Back (New Course)',
    courseCode: 'CT 101',
    fullMarks: 60,
    passMarks: 24,
    keyHighlights:
      'Testing & odd-digits sum flowchart, keywords/identifiers/variable vs constant, ++/--/ternary trace, getchar/putchar & %08.2f/%-9.5f trace, entry vs exit loop & prime using goto, cos(x) series, NxN principal diagonal max, manual string copy, pointer arithmetic, happy number UDF, register storage class & recursive x^y, structure to function (marks > 24), FILE pointer & user-named file copy, class & object.',
  },
  {
    session: '2081 Baishakh',
    examType: 'Regular (New Course - 2080 Batch)',
    courseCode: 'CT 101',
    fullMarks: 60,
    passMarks: 24,
    keyHighlights:
      'Programming language & factorial flowchart, preprocessor & identifier rules, shorthand & arithmetic precedence, control string components, break vs continue & Nth Fibonacci, 5/54/54321 pattern, 1D array largest even/odd, manual string concat, pointer array display, UDF reverse number, register storage & recursive HCF, BOOK maxPrice() struct, w vs a mode & vehicle.dat, POP shortcomings & OOP features.',
  },
];

export const OLD_CT401_SESSIONS: string[] = [
  '2083 Baishakh (Back)',
  '2082 Shrawan (Batch Out)',
  '2082 Baishakh (Back)',
  '2081 Bhadra (Back)',
  '2081 Baishakh (Back)',
  '2080 Bhadra (Regular)',
  '2080 Baishakh (Back)',
  '2079 Bhadra (Regular)',
  '2078 Bhadra (Regular)',
  '2078 Kartik (Back)',
  '2076 Chaitra (Regular)',
  '2076 Ashwin (Back)',
  '2075 Chaitra (Regular/Back)',
  '2075 Ashwin (Back)',
  '2074 Ashwin (Back)',
  '2074 Chaitra (Regular)',
  '2073 Shrawan (New Back)',
  '2073 Chaitra (Regular)',
  '2072 Kartik (New Back)',
  '2072 Chaitra (Regular)',
  '2071 Shawan (New Back)',
  '2071 Chaitra (Regular)',
  '2070 Ashad (New Back)',
  '2070 Chaitra (Regular)',
  '2069 Ashad (New Back)',
  '2069 Chaitra (Regular)',
  '2068 Shrawan (New Back)',
  '2068 Chaitra (Regular)',
  '2067 Ashadh (Regular/Back)',
  '2067 Ashwin (New Back)',
];

export const CURRICULUM_SHIFTS: CurriculumComparisonRow[] = [
  {
    aspect: 'Total Full Marks & Pass Marks',
    oldCt401: '80 Full Marks (32 Pass Marks), 3 hours',
    newEnct101: '60 Full Marks (24 Pass Marks), 3 hours — questions carry 2–6 marks each',
  },
  {
    aspect: 'FORTRAN Programming',
    oldCt401: 'Compulsory 8–12 mark question at the end of every paper',
    newEnct101: 'Completely REMOVED from ENCT 101 syllabus (do NOT study FORTRAN)',
  },
  {
    aspect: 'Recent Trends & OOP (Ch. 10)',
    oldCt401: 'Not tested (replaced by FORTRAN)',
    newEnct101: 'Appeared in 5/5 (100%) ENCT 101 papers for 2–4 marks (POP vs OOP, Class/Object, OOP pillars, modern languages vs C)',
  },
  {
    aspect: 'I/O & Console Details (Ch. 4)',
    oldCt401: 'Heavy focus on Turbo C <conio.h> (getch, getche, clrscr)',
    newEnct101: 'Focuses on printf() flags/precision/width tracing, formatted vs unformatted I/O, getchar/putchar, and gets() behavior',
  },
  {
    aspect: 'Type Casting & Tracing (Ch. 2–3)',
    oldCt401: 'Occasional output tracing',
    newEnct101: 'Consistent 2–4 mark code-tracing questions (++ / --, type casting, statement counting, static storage class)',
  },
  {
    aspect: 'Control Structures (Ch. 5)',
    oldCt401: 'Standard math series, patterns, and prime/Armstrong',
    newEnct101: 'Includes both classic patterns/series AND real-world scenario logic (e.g., 2081 Chaitra Greenhouse Climate Control, 6 marks)',
  },
];

export const REPEATED_CLUSTERS: RepeatedCluster[] = [
  {
    topic: 'File Copy & Record Read/Write (fopen modes, text vs binary, student/employee files)',
    chapterNumber: 9,
    chapterId: 'chapter-9',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2082 Shrawan', '2082 Baishakh', '2081 Bhadra', '2081 Baishakh', '2074 Chaitra'],
    typicalMarks: '5–6 Marks (ENCT 101)',
    note: 'Appeared in 5/5 new-course papers and 30/30 CT 401 papers.',
  },
  {
    topic: 'Array of Structures + Passing to Function / Filtering Records',
    chapterNumber: 8,
    chapterId: 'chapter-8',
    enct101Sessions: ['2082 Chaitra', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Baishakh', '2080 Bhadra', '2080 Baishakh'],
    typicalMarks: '5–6 Marks (ENCT 101)',
    note: 'Appeared in 4/5 new-course papers (2082 Kartik asked Nested Structure instead).',
  },
  {
    topic: 'Manual String Manipulation (Reverse/Palindrome, Copy, Concatenate without <string.h>)',
    chapterNumber: 6,
    chapterId: 'chapter-6',
    enct101Sessions: ['2082 Chaitra', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2082 Shrawan', '2082 Baishakh', '2081 Bhadra', '2080 Bhadra', '2080 Baishakh'],
    typicalMarks: '4–5 Marks (ENCT 101)',
    note: 'Appeared in 4/5 new-course papers (2082 Kartik tested 4 <string.h> functions).',
  },
  {
    topic: '2D Square Matrix Diagonal Operations & 1D Sorting / 2nd Highest',
    chapterNumber: 6,
    chapterId: 'chapter-6',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Baishakh', '2081 Bhadra', '2080 Baishakh'],
    typicalMarks: '4–6 Marks (ENCT 101)',
    note: 'Every single new-course paper has at least one 1D/2D array programming problem.',
  },
  {
    topic: 'Recursive Functions (GCD/HCF, Fibonacci Nth term, x^y without pow)',
    chapterNumber: 7,
    chapterId: 'chapter-7',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Shrawan', '2082 Baishakh', '2081 Bhadra', '2081 Baishakh'],
    typicalMarks: '4–5 Marks (ENCT 101)',
    note: 'Appeared in 4/5 new-course papers; 2081 Chaitra tested UDF FindRev() + static main() recursion trace.',
  },
  {
    topic: 'Pointer Arithmetic & Array-Pointer Relationship',
    chapterNumber: 6,
    chapterId: 'chapter-6',
    enct101Sessions: ['2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Shrawan', '2082 Baishakh', '2081 Bhadra'],
    typicalMarks: '2–5 Marks (ENCT 101)',
    note: 'Appeared in 4/5 new-course papers and nearly every CT 401 paper.',
  },
  {
    topic: 'Flowchart Drawing (Primes 1–1000, Factorial, Digit Sum, Even Sum)',
    chapterNumber: 1,
    chapterId: 'chapter-1',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2082 Shrawan', '2082 Baishakh', '2081 Bhadra', '2081 Baishakh'],
    typicalMarks: '3–5 Marks (ENCT 101)',
    note: 'Appeared in 5/5 (100%) new-course papers as Question 1 or Question 5.',
  },
  {
    topic: 'Preprocessor Directives & Identifier Naming Rules',
    chapterNumber: 2,
    chapterId: 'chapter-2',
    enct101Sessions: ['2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Baishakh', '2078 Kartik', '2076 Chaitra'],
    typicalMarks: '2–5 Marks (ENCT 101)',
    note: 'Appeared in 4/5 new-course papers (usually Q2).',
  },
  {
    topic: 'printf() Control String (Flags, Width, Precision) & Formatted vs Unformatted I/O',
    chapterNumber: 4,
    chapterId: 'chapter-4',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: ['2083 Baishakh', '2082 Baishakh', '2079 Bhadra', '2078 Bhadra'],
    typicalMarks: '3–4 Marks (ENCT 101)',
    note: 'Appeared in 5/5 (100%) new-course papers.',
  },
  {
    topic: 'OOP vs POP, Class/Object, OOP Features, & Modern Language Comparison',
    chapterNumber: 10,
    chapterId: 'chapter-10',
    enct101Sessions: ['2082 Chaitra', '2082 Kartik', '2081 Chaitra', '2081 Kartik', '2081 Baishakh'],
    ct401SessionsSample: [],
    typicalMarks: '2–4 Marks (ENCT 101)',
    note: 'Appeared in 5/5 (100%) new-course papers as the final question (not in CT 401).',
  },
];

export const STUDY_STRATEGY_PHASES: StudyPhase[] = [
  {
    phase: 'Phase 1 · Day 1–2 (Core Coding Weightage: ~55% of Paper)',
    title: 'Master Control Flow, Arrays, Strings, and Pointers First',
    chapters: 'Chapter 5 (Control Structures) + Chapter 6 (Array & Pointer)',
    whatToDo: [
      'Write by hand on paper: Prime/Composite check, Palindrome & Armstrong number, cos(x) series, 1D Bubble Sort + 2nd highest, NxN matrix diagonal sum & transpose, and manual string reverse/copy/concatenate without <string.h>.',
      'Memorize pointer scaling formula: new_addr = base + k * sizeof(type) and array equivalence arr[i] == *(arr + i).',
      'Practice nested loop row-column spacing on paper (centered diamond & number triangles).',
    ],
  },
  {
    phase: 'Phase 2 · Day 3 (Modular Programs & Records: ~25% of Paper)',
    title: 'Functions, Recursion, Structures, and File Handling',
    chapters: 'Chapter 7 (Functions) + Chapter 8 (Structures) + Chapter 9 (Files)',
    whatToDo: [
      'Write from memory: Recursive GCD/LCM, Recursive Fibonacci Nth term, Recursive x^y, Call-by-Reference swap.',
      'Practice the standard Array-of-Structures template: define struct, input N records in main(), pass array to a function (find topper / maxPrice / filter salary > 50000 / sort by marks).',
      'Practice the 2 mandatory File I/O templates: (1) copy source.txt to destination.txt using fgetc/fputc; (2) write & read student/employee records using fprintf/fscanf or fwrite/fread.',
    ],
  },
  {
    phase: 'Phase 3 · Day 4 (Fast, Guaranteed 12–16 Theory & Tracing Marks)',
    title: 'Operators, Output Tracing, Flowcharts, C Basics, and OOP',
    chapters: 'Chapters 1, 2, 3, 4, and 10',
    whatToDo: [
      'Trace 5 expression/format problems manually: ++/-- precedence, %08.2f / %-9.5f padding, implicit vs (int) type casting, and static recursion.',
      'Practice drawing 4 standard flowcharts with clean symbols (Factorial, Primes 1–1000, Sum of odd digits, Even sum 1–N).',
      'Memorize short tables for: Identifier rules, Preprocessor directives, Storage classes (auto/register/static/extern), File modes (r/w/a), and POP vs OOP.',
    ],
  },
  {
    phase: 'If Time Is Very Limited (Last-Night Triage)',
    title: 'What Can Wait vs. What You Must Never Skip',
    chapters: 'Smart Triage Guide',
    whatToDo: [
      'NEVER SKIP: Recursive GCD/Fibonacci, String palindrome/copy without <string.h>, 1D sort / 2D diagonal sum, Array of structures passed to function, File copy (source.txt to destination.txt), Flowchart for factorial/primes, and POP vs OOP.',
      'SAFE TO SKIM LAST: History lineage (BCPL/B), rarely asked bitwise shift edge cases, multidimensional 3D array memory layout details, fseek/ftell offset math if short on time (keep basic definitions ready), and long multi-page C++ OOP code (only Class/Object/OOP pillars & POP vs OOP are asked in ENCT 101).',
    ],
  },
];

export const LAST_MINUTE_CHECKLIST = [
  'Do NOT study FORTRAN — it belonged only to old CT 401 and is completely removed from ENCT 101.',
  'Always write int main() { ... return 0; } with #include <stdio.h> (and <math.h> for sqrt/pow, <string.h> for strlen/strcmp).',
  'Integer division trap: write 5.0 / 9.0 or (float)sum / n — never (float)(sum / n).',
  'In scanf("%s", str), NO & is needed because array name str is already the base address; for scalar int/float/char, ALWAYS use &.',
  'In switch(expr), expr must be int or char only (never float), and end every case with break;.',
  'Never compare strings with s1 == s2; always use strcmp(s1, s2) == 0.',
  'In file copy loops, use int ch; while ((ch = fgetc(fp)) != EOF) — NOT while (!feof(fp)). Always check if (fp == NULL) and call fclose(fp).',
  'In recursive functions, always write the base case (if (n <= 1) return ...;) on the very first line.',
  'In printf("%w.pf", x), w is minimum total width (including decimal point) and p is decimal places; - left-aligns and 0 zero-pads.',
  'In flowchart questions, strictly use Oval (Start/Stop), Parallelogram (Read/Print), Rectangle (Process), Diamond (Decision with Yes/No arrows).',
];
