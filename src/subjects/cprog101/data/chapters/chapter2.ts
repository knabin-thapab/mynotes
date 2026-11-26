import { TextbookChapter } from '../../types/textbook';

export const chapter2: TextbookChapter = {
  id: 'chapter-2',
  number: 2,
  title: 'Overview of C Programming',
  hours: 3,
  priority: 'Medium',
  priorityRationale:
    '3 of 45 lecture hours; appeared in 5/5 (100%) ENCT 101 papers (4–6 marks), especially testing preprocessor directives, identifier rules, type casting, and statement counting.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '24 / 30 papers (80%)',
    typicalMarks: '4–6 Marks (ENCT 101)',
    repeatedTopics: [
      'Preprocessor directives (#include, #define)',
      'Rules for naming valid C identifiers & keywords',
      'Variable vs. Constant & ways to assign values',
      'Implicit & explicit type casting code tracing',
      'Instruction vs. Statement in C',
    ],
    prepareFirst: [
      'Preprocessor directives + 5 rules for valid C identifiers (asked in 2082 Kartik, 2081 Kartik, 2081 Baishakh, 2081 Chaitra)',
      'Type casting code trace: a = b + 10; c = (int)b % 2; (2082 Kartik Q4)',
      'Difference between variable and constant (2081 Kartik Q2, 2080 Baishakh Q2a)',
    ],
    lowerPriorityTopics: [
      'History lineage (ALGOL -> BCPL -> B -> C) — rarely asked directly',
      'IDE comparison (Turbo C vs Code::Blocks)',
    ],
  },
  summary:
    'Covers C features, headers, 6-section program structure, preprocessor directives, C tokens, identifier rules, data types, variables, constants, type casting, and compilers/IDEs.',
  topics: [
    {
      id: '2.1',
      code: '2.1',
      title: 'Introduction to C Programming',
      definition:
        'C is a general-purpose, structured, procedural programming language that combines high-level control statements with low-level memory access via pointers.',
      importantPoints: [
        '**Structured:** Divides large programs into small, manageable functions (starting with `main()`).',
        '**Middle-Level:** Supports both human-readable loops/conditions and direct hardware/memory control.',
        '**Portable:** Standard ANSI C code compiles across Windows, Linux, and microcontrollers.',
        '**Case-Sensitive:** `sum`, `Sum`, and `SUM` are three different identifiers; all C keywords must be lowercase.',
      ],
    },
    {
      id: '2.2',
      code: '2.2',
      title: 'History and Importance of C',
      definition:
        'C was developed in 1972 by Dennis Ritchie at Bell Laboratories (USA) to write the UNIX operating system, evolving from BCPL and B, and later standardized by ANSI (1989).',
      importantPoints: [
        'Lineage: **ALGOL -> BCPL (1967) -> B (1970) -> C (1972, Dennis Ritchie)**.',
        'Used to build OS kernels (Linux, Windows), compilers, databases, and embedded systems.',
        'Forms the foundation for learning C++, Java, Python, and data structures.',
      ],
    },
    {
      id: '2.3',
      code: '2.3',
      title: 'C Headers and Library Functions',
      definition:
        'A header file (.h) contains declarations (prototypes) and macros for built-in library functions, which are precompiled reusable routines supplied with C.',
      explanation: `| Header File | Common Built-in Functions |
| :--- | :--- |
| **\`<stdio.h>\`** | \`printf()\`, \`scanf()\`, \`getchar()\`, \`putchar()\`, \`fopen()\` |
| **\`<math.h>\`** | \`sqrt(x)\`, \`pow(x, y)\`, \`sin(x)\`, \`cos(x)\`, \`fabs(x)\` |
| **\`<string.h>\`** | \`strlen()\`, \`strcpy()\`, \`strcat()\`, \`strcmp()\` |
| **\`<ctype.h>\`** | \`isalpha()\`, \`isdigit()\`, \`toupper()\`, \`tolower()\` |
| **\`<stdlib.h>\`** | \`malloc()\`, \`calloc()\`, \`free()\`, \`exit()\`, \`abs()\` |`,
      importantPoints: [
        '`#include <stdio.h>` searches system header folders; `#include "my.h"` searches the current project folder first.',
        '`<math.h>` trigonometric functions (`sin`, `cos`) take angles in **radians**, not degrees.',
        '`<conio.h>` (`getch()`, `clrscr()`) is non-standard Turbo C; prefer standard ANSI C `<stdio.h>` in ENCT 101.',
      ],
    },
    {
      id: '2.4',
      code: '2.4',
      title: 'Basic Structure of a C Program',
      definition:
        'A standard C program is organized into six sections: Documentation, Link, Definition, Global Declaration, main() Function, and Subprogram (user-defined functions).',
      syntax: `/* 1. Documentation: Program title and purpose */
#include <stdio.h>        // 2. Link section
#define PI 3.14159          // 3. Definition section

float area(float r);        // 4. Global declaration / prototype

int main() {                // 5. main() section
    float r = 3.0;          //    Declaration part
    printf("%.2f", area(r));//    Executable part
    return 0;
}

float area(float r) {       // 6. Subprogram section
    return PI * r * r;
}`,
      importantPoints: [
        'Only `main()` (and needed `#include` directives) are mandatory in every program.',
        'Execution always starts from `main()` and ends when `main()` returns.',
        'A **statement** in C always ends with a semicolon `;` (one line can have two statements, or one multi-line declaration can be a single statement).',
      ],
    },
    {
      id: '2.5',
      code: '2.5',
      title: 'Preprocessor Directives',
      definition:
        'Preprocessor directives are lines starting with # that are executed before compilation to include files (#include), replace macros (#define), or conditionally compile code (#ifdef).',
      explanation: `- **\`#include <stdio.h>\` (File Inclusion):** Pastes the contents of the header file into your program before compiling.
- **\`#define MAX 100\` (Macro Expansion):** Replaces every \`MAX\` with \`100\` (symbolic constant).
- **Parameterized Macro:** \`#define SQ(x) ((x) * (x))\` — always use parentheses around arguments so \`SQ(2 + 3)\` evaluates to \`((2 + 3) * (2 + 3)) = 25\`.`,
      importantPoints: [
        'Preprocessor directives start with `#` and **never end with a semicolon `;`**.',
        '`#define` performs plain text substitution before compilation without allocating RAM.',
      ],
    },
    {
      id: '2.6',
      code: '2.6',
      title: 'Tokens in C (Character Set, Keywords and Identifiers)',
      definition:
        'A token is the smallest meaningful unit in a C program. The six C tokens are Keywords, Identifiers, Constants, String Literals, Operators, and Special Symbols.',
      explanation: `- **Character Set:** Letters (\`A–Z\`, \`a–z\`), digits (\`0–9\`), special characters (\`+ - * / _ ; { } ...\`), and whitespace.
- **Keywords (32 in ANSI C):** Reserved lowercase words with fixed meanings, e.g., \`int\`, \`float\`, \`if\`, \`else\`, \`for\`, \`while\`, \`switch\`, \`return\`, \`struct\`, \`void\`.
- **Identifiers:** User-given names for variables, arrays, and functions.

### Identifier Naming Rules *(Frequently Asked in ENCT 101)*
1. Must begin with a **letter (\`A–Z\`, \`a–z\`) or underscore (\`_\`)** — never a digit.
2. Remaining characters can be letters, digits (\`0–9\`), or underscore (\`_\`).
3. **No spaces** or special characters (\`-\`, \`@\`, \`$\`, \`.\`).
4. Cannot be a reserved keyword (\`float\`, \`return\`).
5. Case-sensitive (\`roll\` and \`Roll\` are different).`,
      importantPoints: [
        'Valid examples: `total_marks`, `_count`, `num1`.',
        'Invalid examples: `2num` (starts with digit), `net-pay` (hyphen), `total marks` (space), `int` (keyword).',
      ],
    },
    {
      id: '2.7',
      code: '2.7',
      title: 'Type Casting (Implicit and Explicit)',
      definition:
        'Type casting converts a value from one data type to another: automatically by the compiler (Implicit Conversion) or manually by the programmer using `(type)` (Explicit Type Casting).',
      explanation: `### Implicit vs. Explicit Casting
- **Implicit Conversion (Automatic Promotion):** When mixing types, C promotes narrower types to wider types: \`char -> int -> long -> float -> double\`. Example: \`5 + 2.5\` becomes \`5.0 + 2.5 = 7.5\`.
- **Explicit Type Casting:** Manual conversion using \`(target_type) expression\`. Crucial to fix integer division like \`5 / 2 = 2\` or enable modulus \`%\` on floats (\`(int)b % 2\`).`,
      numericalWalkthrough: {
        title: 'Fixing Integer Division with Explicit Casting',
        formula: 'Percentage = (obtained / fullMarks) × 100',
        symbols: [
          '`obtained = 47` (`int`), `fullMarks = 60` (`int`)',
          '`(float)obtained`: converts `47` to `47.0` before division',
        ],
        exampleProblem: 'Compare `(obtained / fullMarks) * 100` vs `((float)obtained / fullMarks) * 100`.',
        steps: [
          'Without cast: `47 / 60` performs integer division = `0`, so `0 * 100 = 0.00%` (Wrong).',
          'With explicit cast: `(float)47 / 60` becomes `47.0 / 60 = 0.783333`.',
          'Multiply by 100: `0.783333 * 100 = 78.33%`.',
        ],
        finalAnswer: '`78.33%` (cast placed on operand before `/`, NOT `(float)(47 / 60)`).',
      },
      codeExamples: [
        {
          question: 'Write a C program to convert temperature from Fahrenheit to Celsius without integer division loss.',
          concept:
            'Using `5 / 9` in C gives `0` because both operands are integers. Writing `5.0 / 9.0` or `(float)5 / 9` forces floating-point division.',
          program: `#include <stdio.h>

int main() {
    float f, c;
    printf("Enter Fahrenheit: ");
    scanf("%f", &f);

    c = (5.0 / 9.0) * (f - 32.0);
    printf("Celsius = %.2f\\n", c);
    return 0;
}`,
          output: `Enter Fahrenheit: 98.6
Celsius = 37.00`,
          explanation:
            '`5.0 / 9.0` evaluates to `0.555556` instead of `0`, producing accurate Celsius conversion.',
          examTip:
            'Whenever finding averages (`sum / n`), write `(float)sum / n` instead of `(float)(sum / n)`.',
        },
      ],
    },
    {
      id: '2.8',
      code: '2.8',
      title: 'Data Types, Variables and Constants',
      definition:
        'A data type specifies the kind of data and memory size; a variable is a named memory location whose value can change; a constant is a fixed value that cannot change during execution.',
      explanation: `### Primary Data Types in C
| Type | Typical Size (GCC) | Format Specifier | Example |
| :--- | :---: | :---: | :--- |
| **\`char\`** | 1 byte | \`%c\` | \`'A'\` |
| **\`int\`** | 4 bytes *(2B in 16-bit)* | \`%d\` | \`25\`, \`-10\` |
| **\`float\`** | 4 bytes (6 decimal digits) | \`%f\` | \`3.14\` |
| **\`double\`** | 8 bytes (15 decimal digits) | \`%lf\` | \`3.14159265\` |
| **\`void\`** | 0 bytes | — | Empty return/parameter type |

### Constants: \`#define\` vs \`const\`
- \`#define PI 3.14\` → Preprocessor text substitution, no memory allocated, no type checking.
- \`const float PI = 3.14;\` → Read-only variable in memory, type-checked by compiler.`,
      importantPoints: [
        'Uninitialized local variables contain unpredictable **garbage values**—always initialize `sum = 0`, `fact = 1`.',
        'Single quotes `\'A\'` represent a `char` (1 byte); double quotes `"A"` represent a string (`\'A\'` + `\'\\0\'`, 2 bytes).',
        'Use `sizeof(type)` to check exact byte size on any machine.',
      ],
    },
    {
      id: '2.9',
      code: '2.9',
      title: 'Compiler and IDE for C Programming',
      definition:
        'A compiler translates C source code into machine code, whereas an IDE (Integrated Development Environment) combines a code editor, compiler, linker, and debugger in one workspace.',
      importantPoints: [
        '**Compilers:** GCC, Clang, MSVC.',
        '**IDEs:** Code::Blocks, Visual Studio Code, Dev-C++, CLion.',
        'Prefer standard `int main() { ... return 0; }` over Turbo C’s non-standard `void main()` and `getch()`.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch2-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 2 · 2.5 & 2.6 Preprocessor Directives & Identifier Rules',
      importanceReason:
        'Appeared in 3 out of 5 ENCT 101 / CT 101 papers (2082 Kartik, 2081 Chaitra, 2081 Baishakh) plus CT 401 (2082 Baishakh, 2078 Kartik, 2076 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q2(2+3)',
          'ENCT 101: 2081 Chaitra Q2(2)',
          'CT 101: 2081 Baishakh Q2(2+2)',
          'CT 401: 2082 Baishakh Q3b',
        ],
        appearancesSummary: 'Verified in 3 New-Course papers & multiple CT 401 papers',
      },
      question: 'What are preprocessor directives in C? List the rules for naming identifiers in C with valid and invalid examples.',
      answerMarkdown: `**Preprocessor Directives:** Lines starting with \`#\` that are processed *before* compilation begins. They do **not** end with a semicolon \`;\`.
- **\`#include <stdio.h>\`** (File Inclusion): Inserts header file declarations into the code.
- **\`#define PI 3.14\`** (Macro Expansion): Replaces every occurrence of \`PI\` with \`3.14\` before compiling.

**5 Rules for Naming Identifiers:**
1. First character must be a **letter (\`A–Z\`, \`a–z\`) or underscore (\`_\`)** — never a digit.
2. Remaining characters can be letters, digits (\`0–9\`), or underscore (\`_\`).
3. **No spaces** or special symbols (\`-\`, \`@\`, \`$\`, \`.\`).
4. Cannot be a reserved C **keyword** (\`int\`, \`float\`, \`while\`).
5. Identifiers are **case-sensitive** (\`marks\` and \`Marks\` are different).

- **Valid:** \`student_age\`, \`_total\`, \`m1\`
- **Invalid:** \`1roll\` (starts with digit), \`net-pay\` (hyphen), \`int\` (keyword), \`my name\` (space)`,
    },
    {
      id: 'ch2-b-1',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'High',
      marks: '3–5 Marks',
      chapterTopic: 'Ch. 2 · 2.7 Type Casting (Implicit & Explicit Trace)',
      importanceReason:
        'Asked directly as a code-tracing question in 2082 Kartik ENCT 101 Q4.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q4(3)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (3 Marks)',
      },
      question: 'What are the final values of `a` and `c` when the following code is executed? Explain with reference to type casting in C.\n```c\nint a, c = 5;\nfloat b = 3.456789;\na = b + 10;\nc = (int) b % 2;\n```',
      answerMarkdown: `**Final Output Values:** \`a = 13\` and \`c = 1\`.

**Step-by-Step Explanation (Type Casting):**
1. **\`a = b + 10;\` (Implicit Conversion + Truncation):**
   - \`10\` (\`int\`) is automatically promoted (**implicit type conversion**) to \`10.0\` (\`float\`) to match \`b\`.
   - \`b + 10\` becomes \`13.456789\` (\`float\`).
   - Assigning a \`float\` to \`int a\` truncates the decimal part (\`.456789\`), storing **\`a = 13\`**.
2. **\`c = (int) b % 2;\` (Explicit Type Casting):**
   - The modulus operator \`%\` works **only on integers** in C (writing \`b % 2\` would give a compile error).
   - \`(int) b\` explicitly casts \`3.456789\` to \`3\`.
   - \`3 % 2\` gives remainder **\`c = 1\`**.`,
    },
    {
      id: 'ch2-b-2',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 2 · 2.4 & 2.5 Statements vs Instructions & Statement Counting',
      importanceReason:
        'Asked directly in 2081 Chaitra ENCT 101 Regular Q2.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q2(1+3)'],
        appearancesSummary: 'Asked in 2081 Chaitra Regular ENCT 101',
      },
      question: 'Can we say that an instruction and a statement in C are the same? Count the number of statements in the following code with explanations.\n```c\nint a[3][3] = {1,2,3,\n               4,5,6,\n               7,8,9};\nint n = 5678;\nprintf("n = %d",n); printf("\\n n = %6d",n);\nprintf("\\n n = %2d",n);\n```',
      answerMarkdown: `**Are Instruction and Statement the Same?**
No, not strictly. A **statement** is a complete syntactic unit in C source code terminated by a semicolon \`;\` (or a block \`{...}\`), whereas an **instruction** generally refers to a single executable step/operation performed by the CPU (one C statement like \`x = a + b * c;\` may compile into several machine instructions).

**Total Number of Statements = 5**
1. \`int a[3][3] = {1,2,3, 4,5,6, 7,8,9};\` → **1st statement** (array declaration + initialization; spans 3 lines but has one \`;\`).
2. \`int n = 5678;\` → **2nd statement** (variable declaration + initialization).
3. \`printf("n = %d",n);\` → **3rd statement** (first function call on that line).
4. \`printf("\\n n = %6d",n);\` → **4th statement** (second function call on the same line, terminated by its own \`;\`).
5. \`printf("\\n n = %2d",n);\` → **5th statement**.

*Exam Tip:* In C, statements are counted by **semicolons \`;\`**, NOT by physical lines of code.`,
    },
    {
      id: 'ch2-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2–4 Marks',
      chapterTopic: 'Ch. 2 · 2.6 & 2.8 Keywords, Variables & Constants',
      importanceReason:
        'Asked in 2081 Kartik CT 101 Q2 and repeatedly in CT 401 (2083 Baishakh, 2080 Baishakh, 2079 Bhadra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['CT 101: 2081 Kartik Q2(2+2)', 'CT 401: 2083 Baishakh Q2a', 'CT 401: 2080 Baishakh Q2a'],
        appearancesSummary: 'Verified in 2081 Kartik CT 101 & CT 401',
      },
      question: 'Define keywords in C. Differentiate between a variable and a constant with examples.',
      answerMarkdown: `**Keywords:** Reserved lowercase words in C with fixed predefined meanings to the compiler (32 in ANSI C, e.g., \`int\`, \`if\`, \`return\`, \`struct\`). They cannot be used as variable names.

**Variable vs. Constant:**
| Basis | Variable | Constant |
| :--- | :--- | :--- |
| **Definition** | Named RAM location whose value **can change** | Fixed value that **cannot change** during execution |
| **Syntax** | \`int age = 20;\` | \`const float PI = 3.14;\` or \`#define PI 3.14\` |
| **Modification** | \`age = 21;\` is valid | Reassigning causes a compile error |`,
    },
    {
      id: 'ch2-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: '5 Marks',
      priority: 'Medium',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 2 · 2.4 & 2.8 Structure of a C Program & Data Types',
      importanceReason:
        'Covers official syllabus topics 2.4 & 2.8 and appeared in CT 401 (2080 Bhadra Q2a, 2071 Shawan Q2a).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2080 Bhadra Q2a', 'CT 401: 2071 Shawan Q2a'],
        appearancesSummary: 'Verified in CT 401; core syllabus 2.4 & 2.8',
      },
      question: 'Explain the basic structure of a C program and list the fundamental data types in C with their format specifiers.',
      answerMarkdown: `**Six Sections of a C Program:**
1. **Documentation:** Comments (\`/* ... */\`)
2. **Link:** \`#include <stdio.h>\`
3. **Definition:** \`#define PI 3.14\`
4. **Global Declaration:** Global variables & function prototypes
5. **\`main()\` Function:** Entry point (declarations + executable statements)
6. **Subprogram Section:** User-defined functions

**Fundamental Data Types:**
- \`char\` (1 byte, \`%c\`)
- \`int\` (4 bytes in GCC / 2 bytes in 16-bit, \`%d\`)
- \`float\` (4 bytes, \`%f\`)
- \`double\` (8 bytes, \`%lf\`)
- \`void\` (0 bytes, empty type)`,
    },
  ],
};
