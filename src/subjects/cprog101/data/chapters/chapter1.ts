import { TextbookChapter } from '../../types/textbook';

export const chapter1: TextbookChapter = {
  id: 'chapter-1',
  number: 1,
  title: 'Introduction to Computer Programming',
  hours: 3,
  priority: 'Medium',
  priorityRationale:
    '3 of 45 lecture hours (with Lab 1); appeared in 5/5 (100%) ENCT 101 papers (4–5 marks each), consistently testing flowcharts and compilation/execution steps.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '28 / 30 papers (93%)',
    typicalMarks: '4–5 Marks (ENCT 101) · 4–8 Marks (CT 401)',
    repeatedTopics: [
      'Flowchart drawing (factorial, prime numbers 1–1000, sum of odd digits, sum of even numbers)',
      'Steps of compiling and executing a C program (preprocessing, compiling, linking, loading)',
      'Generations of programming languages & Compiler vs. Interpreter',
      'Testing, debugging, and types of program errors',
    ],
    prepareFirst: [
      'Flowchart for Factorial of a number (asked in 2082 Kartik & 2081 Baishakh ENCT 101)',
      'Flowchart for Prime numbers 1 to 1000 (2082 Chaitra ENCT 101) & Digit/Even-Sum loops (2081 Kartik/Chaitra)',
      'Steps involved in executing/compiling a C program (2082 Chaitra ENCT 101 & repeated CT 401)',
    ],
    lowerPriorityTopics: [
      'Detailed history of 1GL/2GL hardware opcodes (2-line summary is enough)',
      'Software types (System vs Application) — common in CT 401, not yet asked in ENCT 101',
    ],
  },
  summary:
    'Covers programs and programming languages, generations (1GL–5GL), translators (assembler, compiler, interpreter), algorithms & flowcharts, C compilation/execution steps, and testing & debugging.',
  topics: [
    {
      id: '1.1',
      code: '1.1',
      title: 'Definition of a Computer Program and Programming Language',
      definition:
        'A computer program is a finite, step-by-step set of instructions given to a computer to perform a specific task. A programming language is a formal set of keywords, symbols, and grammatical rules used to write those instructions.',
      explanation: `A computer only understands binary (\`0\` and \`1\`). A programming language lets humans write instructions in structured English-like form, which a translator later converts into machine code.

| Term | Meaning | Example in C |
| :--- | :--- | :--- |
| **Syntax** | Grammatical and punctuation rules of the language | Missing \`;\` causes a syntax error |
| **Semantics** | Logical meaning and result of a statement | \`(a + b) / 2\` vs wrong \`a + b / 2\` |`,
      importantPoints: [
        'A program must be finite (it must end) and unambiguous (clear order of steps).',
        'Syntax errors are caught by the compiler before execution; logical (semantic) errors give wrong output during execution.',
        'Instructions run sequentially from top to bottom unless a branching or looping statement changes the flow.',
      ],
    },
    {
      id: '1.2',
      code: '1.2',
      title: 'Types and Generations of Programming Languages',
      definition:
        'Programming languages are grouped by hardware closeness into Low-Level (Machine and Assembly) and High-Level Languages, and chronologically into five generations (1GL to 5GL).',
      explanation: `### Five Generations of Languages
| Gen | Type | Form Used | Translator | Portability | Examples |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1GL** | Machine | Binary \`0\` and \`1\` | None (direct) | Machine-dependent | Raw CPU opcodes |
| **2GL** | Assembly | Mnemonics (\`MOV\`, \`ADD\`) | **Assembler** | Machine-dependent | 8085, x86 Assembly |
| **3GL** | High-Level (Procedural) | English words & math | **Compiler / Interpreter** | Portable | **C**, C++, Java |
| **4GL** | Very High-Level | Query / declarative rules | Query Engine | Portable | **SQL**, MATLAB |
| **5GL** | AI / Logic | Facts & constraints | Inference Engine | Portable | **Prolog** |

### Compiler vs. Interpreter
| Basis | Compiler | Interpreter |
| :--- | :--- | :--- |
| **Translation** | Translates the **entire** program at once | Translates and runs **line by line** |
| **Speed** | Very fast execution after compiling | Slower (re-translates on every run) |
| **Output File** | Produces executable file (\`.exe\` / binary) | Does not create a standalone executable |
| **Errors** | Shows all syntax errors together after scan | Stops immediately at the first error line |
| **Examples** | **C**, C++ | Python, JavaScript |`,
      importantPoints: [
        'Low-level languages (1GL, 2GL) run fast but are hard to write and tied to one CPU type.',
        'C is a **3GL high-level procedural language**, often called a **middle-level language** because it supports both structured control flow and low-level memory access via pointers.',
        'Why C is used in designing compilers: C produces fast, compact machine code, provides direct memory/pointer manipulation, and runs close to hardware.',
      ],
    },
    {
      id: '1.3.1',
      code: '1.3.1',
      title: 'Problem-Solving Using a Computer: Problem Analysis',
      definition:
        'Problem analysis is the first step of problem solving where we identify the required inputs, expected outputs, processing formulas, and edge-case constraints before writing code.',
      explanation: `Before writing any C program, break the problem into four parts (**IPO Model**):
- **Input:** What values the user supplies and their data types.
- **Process:** Equations and conditions connecting input to output.
- **Output:** What result and format to display.
- **Constraints:** Special cases to guard against (e.g., division by zero, negative radius).`,
      numericalWalkthrough: {
        title: 'Example: Problem Analysis of Quadratic Equation Roots',
        formula: 'D = b² - 4ac,   x = (-b ± √D) / (2a)',
        symbols: [
          'a, b, c: real coefficients of ax² + bx + c = 0 (constraint: a ≠ 0)',
          'D: discriminant deciding whether roots are real, equal, or imaginary',
        ],
        exampleProblem: 'Analyze 2x² - 5x + 2 = 0 before coding.',
        steps: [
          'Input: a = 2, b = -5, c = 2. Check constraint a ≠ 0 (satisfied).',
          'Compute discriminant: D = (-5)² - 4(2)(2) = 25 - 16 = 9.',
          'Since D > 0, compute two real roots: x₁ = (5 + √9) / 4 = 2, x₂ = (5 - √9) / 4 = 0.5.',
        ],
        finalAnswer: 'Two distinct real roots: x₁ = 2 and x₂ = 0.5.',
      },
      importantPoints: [
        'Always check constraints like a = 0 or denominator = 0 during analysis to prevent runtime crashes.',
        'Clear analysis saves debugging time later.',
      ],
    },
    {
      id: '1.3.2',
      code: '1.3.2',
      title: 'Problem-Solving Using a Computer: Algorithm and Flowchart',
      definition:
        'An algorithm is a finite, step-by-step plain-English procedure to solve a problem. A flowchart is the graphical diagram of an algorithm using standard geometric symbols connected by arrows.',
      explanation: `### Standard Flowchart Symbols
| Symbol | Shape | Purpose |
| :--- | :--- | :--- |
| **Terminal** | Oval / Rounded Rectangle | Marks \`Start\` and \`Stop\` |
| **Input / Output** | Parallelogram | Represents \`Read\` / \`Print\` |
| **Process** | Rectangle | Calculations and assignments (\`sum = a + b\`) |
| **Decision** | Diamond | Condition check with \`Yes\` / \`No\` branches |
| **Flow Line** | Arrow | Shows direction of control flow |
| **Connector** | Small Circle | Joins broken flow paths on a page |

### Algorithm vs. Flowchart
- **Algorithm:** Written in numbered English steps; easy to modify; no drawing needed.
- **Flowchart:** Visual diagram; easy to trace branches and loops; takes more space to edit.`,
      codeExamples: [
        {
          question: 'Write an algorithm, draw a flowchart, and write a C program to find the largest among three numbers A, B, and C.',
          concept:
            'Compare A against both B and C first (`a >= b && a >= c`). If true, A is largest. Otherwise compare B against A and C (`b >= a && b >= c`). If false too, C must be the largest.',
          algorithm:
            '1. Start\n2. Read three integers a, b, c\n3. If (a >= b && a >= c), print a\n4. Else if (b >= a && b >= c), print b\n5. Else print c\n6. Stop',
          flowchartId: 'largest-of-three',
          program: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c)
        printf("Largest = %d\\n", a);
    else if (b >= a && b >= c)
        printf("Largest = %d\\n", b);
    else
        printf("Largest = %d\\n", c);

    return 0;
}`,
          output: `Enter three numbers: 12 45 27
Largest = 45`,
          explanation:
            'Using `>=` instead of `>` ensures equal numbers (like `10, 10, 5`) also give the right answer. Notice how each `if / else` in C matches one Diamond (`YES` / `NO`) in the flowchart.',
          examTip:
            'In IOE flowchart questions, always draw **Oval** for Start/Stop, **Parallelogram** for Input/Output, **Rectangle** for calculations, and **Diamond** for conditions with labeled YES/NO arrows.',
        },
      ],
      importantPoints: [
        'Every algorithm must have: Input, Output, Definiteness (clear steps), Finiteness (must stop), and Effectiveness.',
        'Flowchart arrows must never cross if avoidable; use a circle connector instead.',
      ],
    },
    {
      id: '1.3.3',
      code: '1.3.3',
      title: 'Problem-Solving Using a Computer: Programming (Coding)',
      definition:
        'Coding is the process of converting a designed algorithm or flowchart into valid source code using the syntax of a specific programming language such as C.',
      explanation: `During coding, each algorithm step becomes C statements inside \`main()\` or user-defined functions:
- Use meaningful variable names (e.g., \`radius\`, \`totalMarks\`) instead of \`x1\`, \`x2\`.
- Indent blocks cleanly (4 spaces) so \`if\` and loops are easy to read.
- Follow ANSI C syntax rules strictly.`,
      importantPoints: [
        'Coding comes *after* problem analysis and algorithm design, not before.',
        'Every C statement ends with a semicolon \`;\`.',
      ],
    },
    {
      id: '1.3.4',
      code: '1.3.4',
      title: 'Problem-Solving Using a Computer: Compilation, Linking and Execution',
      definition:
        'Compilation translates C source code (.c) into machine-level object code (.obj/.o), linking combines object code with standard library routines to build an executable (.exe), and execution runs that program in RAM.',
      explanation: `### Four Stages of Building and Running a C Program
1. **Preprocessing:** Handles \`#include\` and \`#define\` directives and strips comments.
2. **Compilation:** Checks syntax and converts C code into assembly/object file (\`.obj\` or \`.o\`).
3. **Linking:** Joins your object file with library functions (like \`printf\`, \`sqrt\`) to produce the executable (\`.exe\`).
4. **Loading & Execution:** OS loads the executable into RAM and the CPU executes instructions starting from \`main()\`.`,
      importantPoints: [
        'Compiler errors occur when syntax rules are broken (e.g., missing `;`).',
        'Linker errors occur when a function is called (e.g., `prntf()` typo) and its compiled definition cannot be found.',
      ],
    },
    {
      id: '1.3.5',
      code: '1.3.5',
      title: 'Problem-Solving Using a Computer: Debugging and Testing',
      definition:
        'Testing is the process of running a program with sample inputs to verify it produces correct outputs. Debugging is the process of finding and fixing errors (bugs) discovered during compilation or testing.',
      explanation: `### Three Common Types of Program Errors
| Error Type | When Detected | Cause | Example |
| :--- | :--- | :--- | :--- |
| **Syntax Error** | Compile time | Violates C grammar rules | Missing semicolon \`;\` |
| **Runtime Error** | During execution | Illegal operation at runtime | Dividing by \`0\` |
| **Logical Error** | During output testing | Wrong formula or condition | \`sum = a - b;\` instead of \`a + b\` |`,
      importantPoints: [
        'Testing proves errors exist; debugging removes them.',
        'Always test normal inputs, zero/negative values, and boundary cases.',
      ],
    },
    {
      id: '1.3.6',
      code: '1.3.6',
      title: 'Problem-Solving Using a Computer: Documentation',
      definition:
        'Documentation is the written record explaining what a program does, how it is structured, and how to use or maintain it.',
      explanation: `- **Internal Documentation:** Comments (\`//\` and \`/* ... */\`), meaningful variable names, and clear indentation inside the \`.c\` file.
- **External Documentation:** User manuals, flowcharts, and algorithm descriptions kept outside the source file.`,
      importantPoints: [
        'The C compiler completely ignores comments; they have zero effect on program speed.',
        'Good documentation makes teamwork and future updates much easier.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch1-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 1 · 1.3.2 Flowchart (Factorial of a Positive Integer)',
      importanceReason:
        'Repeated in two New-Course papers (2082 Kartik & 2081 Baishakh) plus CT 401 (2081 Bhadra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['ENCT 101: 2082 Kartik Q1(4)', 'CT 101: 2081 Baishakh Q1(3)', 'CT 401: 2081 Bhadra Q2'],
        appearancesSummary: 'Verified in 2 New-Course papers & CT 401 2081 Bhadra',
      },
      question: 'Define programming language. Write an algorithm and draw a flowchart to find the factorial of a positive integer.',
      answerMarkdown: `**Definition:** A **programming language** is a formal set of keywords, symbols, and grammatical rules used to write instructions that a computer can translate and execute.`,
      flowchartLesson: {
        whatIsAsked:
          'Read a positive integer `n` (for example `4`) and calculate its factorial `n! = 1 × 2 × 3 × ... × n` (with `0! = 1`), showing the step-by-step algorithm, graphical flowchart, and C program.',
        logicSteps: [
          'Think about how you calculate `4!` by hand: start with `1`, then multiply by `1`, then `2`, then `3`, then `4` (`1 × 2 × 3 × 4 = 24`).',
          'We need two variables: `fact = 1` (stores the running product; starts at `1`, never `0`, because multiplying by `0` makes everything `0`) and `i = 1` (loop counter counting `1, 2, ..., n`).',
          'Use a loop condition `i <= n`. While true, multiply `fact = fact * i` and move to the next number `i = i + 1`.',
          'As soon as `i` becomes larger than `n`, stop looping and print `fact`.',
        ],
        decisionConditions: [
          {
            condition: 'Is i <= n ?',
            meaning:
              'Checks whether we still have numbers left to multiply. If **YES**, multiply `fact = fact * i`, increment `i`, and loop back. If **NO** (`i > n`), all numbers up to `n` are multiplied, so exit the loop and print `fact`.',
          },
        ],
        flowchartId: 'factorial',
        executionWalkthrough: [
          'Suppose the user enters `n = 4`. Initially `fact = 1`, `i = 1`.',
          'Check `1 <= 4` (**YES**): `fact = 1 × 1 = 1`, `i` becomes `2`.',
          'Check `2 <= 4` (**YES**): `fact = 1 × 2 = 2`, `i` becomes `3`.',
          'Check `3 <= 4` (**YES**): `fact = 2 × 3 = 6`, `i` becomes `4`.',
          'Check `4 <= 4` (**YES**): `fact = 6 × 4 = 24`, `i` becomes `5`.',
          'Check `5 <= 4` (**NO**): Exit loop, print `24`, and STOP.',
        ],
        program: `#include <stdio.h>

int main() {
    int n, i;
    long long fact = 1;

    printf("Enter a positive integer: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++) {
        fact = fact * i;
    }

    printf("Factorial of %d = %lld\\n", n, fact);
    return 0;
}`,
        output: `Enter a positive integer: 4
Factorial of 4 = 24`,
        examTip:
          'Checking `i <= n` *before* multiplying automatically handles `0! = 1` cleanly because when `n = 0`, `1 <= 0` is **NO** immediately and `fact` stays `1`.',
      },
    },
    {
      id: 'ch1-b-1',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 1 · 1.3.2 Algorithm & Flowchart (Prime Numbers 1 to 1000)',
      importanceReason:
        'Directly asked as Question 1 in the most recent 2082 Chaitra ENCT 101 Regular examination.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Regular Q1(5)'],
        appearancesSummary: 'Asked in 2082 Chaitra Regular (5 Marks)',
      },
      question: 'Define algorithm. Draw a flowchart to display prime numbers from 1 to 1000.',
      answerMarkdown: `**Definition:** An **algorithm** is a finite, step-by-step, unambiguous procedure written in plain human-readable steps to solve a problem.`,
      flowchartLesson: {
        whatIsAsked:
          'Test every number from `1` up to `1000` and print only the **prime numbers** (numbers greater than `1` whose only divisors are `1` and themselves, such as `2, 3, 5, 7, 11, ...`).',
        logicSteps: [
          '**Divide the problem into 2 small parts:** First solve *"How do I check if ONE number `n` is prime?"*, then repeat that check for every `n` from `2` to `1000`.',
          '**Part A (Outer Loop — Pick Candidate `n`):** Start at `n = 2` (skip `1` because `1` is neither prime nor composite) and keep going while `n <= 1000`.',
          '**Part B (Inner Loop — Test Divisors of `n`):** Assume `n` is prime by setting `flag = 1`. Try dividing `n` by every `j` from `2` up to `n / 2`.',
          'If any `j` divides `n` evenly (`n % j == 0`), set `flag = 0` (not prime) and stop the inner check right away.',
          'After the inner loop finishes, if `flag == 1`, print `n`. Then move to `n = n + 1` and repeat the outer loop.',
        ],
        decisionConditions: [
          {
            condition: 'Is n <= 1000 ?',
            meaning:
              'Outer loop boundary. **YES** tests the current number `n`; **NO** means we checked all numbers up to `1000`, so STOP.',
          },
          {
            condition: 'Is j <= n / 2 ?',
            meaning:
              'Inner loop boundary. No number larger than `n / 2` (except `n` itself) can ever divide `n` evenly, so we stop checking divisors once `j > n / 2`.',
          },
          {
            condition: 'Is n % j == 0 ?',
            meaning:
              'Remainder check. **YES** means `j` divided `n` with zero remainder, so `n` is composite (`flag = 0`). **NO** tries the next divisor `j = j + 1`.',
          },
          {
            condition: 'Is flag == 1 ?',
            meaning:
              'Final verdict for `n`. **YES** means no divisor was found, so print `n`. **NO** skips printing and moves directly to `n = n + 1`.',
          },
        ],
        flowchartId: 'prime-1-1000',
        executionWalkthrough: [
          'When `n = 2`: `flag = 1, j = 2`. Check `2 <= 2/2` (`2 <= 1`) → **NO** immediately! Inner loop finishes with `flag == 1` → prints `2`.',
          'When `n = 4`: `flag = 1, j = 2`. Check `2 <= 2` (**YES**) → `4 % 2 == 0` (**YES**) → `flag = 0`. Since `flag == 1` is **NO**, `4` is NOT printed.',
          'When `n = 5`: `j = 2` gives `5 % 2 != 0`; `j` becomes `3`. Check `3 <= 5/2` (`3 <= 2`) → **NO**. `flag` stays `1` → prints `5`.',
        ],
        program: `#include <stdio.h>

int main() {
    int n, j, flag;

    printf("Prime numbers from 1 to 1000:\\n");
    for (n = 2; n <= 1000; n++) {
        flag = 1;
        for (j = 2; j <= n / 2; j++) {
            if (n % j == 0) {
                flag = 0;
                break;
            }
        }
        if (flag == 1) {
            printf("%d ", n);
        }
    }
    printf("\\n");
    return 0;
}`,
        output: `Prime numbers from 1 to 1000:
2 3 5 7 11 13 17 19 23 29 31 37 ... 997`,
        examTip:
          'Always reset `flag = 1` and `j = 2` **inside** the outer loop before testing each new `n`. If you forget to reset `flag`, every number after `4` will falsely look composite!',
      },
    },
    {
      id: 'ch1-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 1 · 1.3.4 Steps in Executing / Compiling a C Program',
      importanceReason:
        'Asked in recent 2082 Chaitra ENCT 101 (Q2) and repeatedly in CT 401 (2083 Baishakh, 2081 Baishakh, 2080 Baishakh, 2076 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Chaitra Q2(3+2)',
          'CT 401: 2083 Baishakh Q1b',
          'CT 401: 2081 Baishakh Q1',
          'CT 401: 2080 Baishakh Q1b',
          'CT 401: 2076 Chaitra Q1',
        ],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 & 4+ CT 401 sessions',
      },
      question: 'Briefly explain the overall steps involved in executing a C program (source code to executable). What is the importance of computer programming in engineering?',
      answerMarkdown: `**Overall Steps to Execute a C Program:**
\`Source Code (.c)\` → **Preprocessor** → **Compiler** → \`Object Code (.obj/.o)\` → **Linker** (+ Libraries) → \`Executable (.exe)\` → **Loader** (RAM) → **CPU Execution**.

1. **Editing (Creating Source Code):** Write the program and save it as \`filename.c\`.
2. **Preprocessing:** Expands \`#include\` headers and \`#define\` macros before compilation.
3. **Compilation:** Checks syntax errors and translates C code into machine-level object code (\`.obj\` / \`.o\`).
4. **Linking:** Combines object code with standard C library routines (\`printf\`, \`sqrt\`) to generate the executable (\`.exe\`).
5. **Loading & Execution:** The OS loader places the executable into RAM and the CPU executes instructions from \`main()\`.

**Importance of Programming in Engineering:**
- Automates repetitive numerical calculations, circuit/structural analysis, and matrix solving.
- Enables hardware interfacing, embedded systems, and engineering simulations with high accuracy.`,
    },
    {
      id: 'ch1-b-2',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 1 · 1.3.2 & 1.3.5 Testing & Sum of Odd Digits Flowchart',
      importanceReason:
        'Asked directly in 2081 Kartik CT 101 Q1 (4 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Kartik Q1(4)'],
        appearancesSummary: 'Verified in 2081 Kartik New-Course paper',
      },
      question: 'Define testing. Draw a flowchart that calculates the sum of odd digits present in a number entered by the user.',
      answerMarkdown: `**Testing:** Testing is the process of running a program with sample test inputs (normal, zero/boundary, and invalid cases) to verify that it produces the expected output and to find hidden logical bugs.`,
      flowchartLesson: {
        whatIsAsked:
          'Take an integer `n` from the user (like `4732`), inspect each digit one by one, pick only the **odd digits** (`7` and `3`), and add them (`7 + 3 = 10`).',
        logicSteps: [
          'How do we read digits of a number from right to left in C? Using two simple operators:',
          '**`d = n % 10`** gets the last digit (e.g., `473 % 10 = 3`).',
          '**`d % 2 != 0`** tests whether that digit `d` is odd. If true, add `sum = sum + d`.',
          '**`n = n / 10`** chops off the last digit using integer division (`473 / 10 = 47`), shrinking `n` until it reaches `0`.',
        ],
        decisionConditions: [
          {
            condition: 'Is n > 0 ?',
            meaning:
              'Loop guard checking if any digits remain in `n`. **YES** extracts and checks the next digit; **NO** (`n == 0`) means all digits are done, so print `sum` and STOP.',
          },
          {
            condition: 'Is d % 2 != 0 ?',
            meaning:
              'Odd-digit check. An odd number leaves remainder `1` when divided by `2` (`!= 0`). **YES** adds `d` into `sum`; **NO** skips addition and goes straight to `n = n / 10`.',
          },
        ],
        flowchartId: 'sum-odd-digits',
        executionWalkthrough: [
          'Suppose `n = 472`. Initialize `sum = 0`.',
          '`472 > 0` (**YES**) → `d = 472 % 10 = 2`. Is `2 % 2 != 0`? (**NO**) → skip adding. `n = 472 / 10 = 47`.',
          '`47 > 0` (**YES**) → `d = 47 % 10 = 7`. Is `7 % 2 != 0`? (**YES**) → `sum = 0 + 7 = 7`. `n = 47 / 10 = 4`.',
          '`4 > 0` (**YES**) → `d = 4 % 10 = 4`. Is `4 % 2 != 0`? (**NO**) → skip adding. `n = 4 / 10 = 0`.',
          '`0 > 0` (**NO**) → Print `sum = 7` and STOP.',
        ],
        program: `#include <stdio.h>

int main() {
    int n, d, sum = 0;

    printf("Enter a positive integer: ");
    scanf("%d", &n);

    while (n > 0) {
        d = n % 10;
        if (d % 2 != 0) {
            sum = sum + d;
        }
        n = n / 10;
    }

    printf("Sum of odd digits = %d\\n", sum);
    return 0;
}`,
        output: `Enter a positive integer: 472
Sum of odd digits = 7`,
        examTip:
          'Notice `n = n / 10` runs **regardless** of whether `d` was odd or even—both the `YES` and `NO` arrows from `d % 2 != 0` must rejoin *before* `n = n / 10`!',
      },
    },
    {
      id: 'ch1-b-4',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 1 · 1.3.2 Flowchart: Sum of Even Numbers from 1 to N',
      importanceReason:
        'Asked directly in 2081 Chaitra ENCT 101 Regular Q5 (5 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q5(5)'],
        appearancesSummary: 'Verified in 2081 Chaitra Regular ENCT 101',
      },
      question:
        'Draw a flowchart that reads `N` integer values from the user and calculates the sum of even numbers ranging from `1` to `N` only.',
      flowchartLesson: {
        whatIsAsked:
          'First ask the user how many values `N` they want to enter (for example `N = 5`). Then read `N` integers one by one, and add a number to `sum` **only if** it is even AND lies between `1` and `N` inclusive.',
        logicSteps: [
          'Read the count `N` first, and set `sum = 0` and counter `i = 1`.',
          'Repeat a loop `N` times (`while i <= N`): in each step, read one input number `num`.',
          'Check two rules together: is `num` inside `[1, N]` (`num >= 1 && num <= N`), AND is `num` even (`num % 2 == 0`)?',
          'If both are true, update `sum = sum + num`. Then always increment `i = i + 1` before the next loop cycle.',
        ],
        decisionConditions: [
          {
            condition: 'Is i <= N ?',
            meaning:
              'Counts how many inputs have been read so far. **YES** reads the next number; **NO** means all `N` inputs are done, so print `sum` and STOP.',
          },
          {
            condition: '1 <= num <= N && num % 2 == 0 ?',
            meaning:
              'Checks both range (`num >= 1 && num <= N`) and evenness (`num % 2 == 0`). **YES** adds `num` to `sum`; **NO** ignores `num` (such as odd numbers or numbers > `N`).',
          },
        ],
        flowchartId: 'sum-even-1-to-n',
        executionWalkthrough: [
          'Suppose `N = 5`. Set `sum = 0`, `i = 1`.',
          '`i = 1`: user enters `2`. Is `1 <= 2 <= 5` and `2 % 2 == 0`? (**YES**) → `sum = 2`. `i` becomes `2`.',
          '`i = 2`: user enters `7` (`> 5`). Condition is (**NO**) → ignored. `i` becomes `3`.',
          '`i = 3`: user enters `4`. Condition is (**YES**) → `sum = 2 + 4 = 6`. `i` becomes `4`.',
          '`i = 4`: user enters `3` (odd) → ignored; `i = 5`: enters `8` (`> 5`) → ignored. `i` becomes `6`.',
          'Check `6 <= 5` (**NO**) → Print `sum = 6` and STOP.',
        ],
        program: `#include <stdio.h>

int main() {
    int N, i, num, sum = 0;

    printf("Enter N: ");
    scanf("%d", &N);

    for (i = 1; i <= N; i++) {
        printf("Enter integer %d: ", i);
        scanf("%d", &num);

        if (num >= 1 && num <= N && num % 2 == 0) {
            sum = sum + num;
        }
    }

    printf("Sum of even numbers between 1 and %d = %d\\n", N, sum);
    return 0;
}`,
        output: `Enter N: 5
Enter integer 1: 2
Enter integer 2: 7
Enter integer 3: 4
Enter integer 4: 3
Enter integer 5: 8
Sum of even numbers between 1 and 5 = 6`,
        examTip:
          'In C, NEVER write `1 <= num <= N`—always split compound ranges using `&&`: `num >= 1 && num <= N`.',
      },
    },
    {
      id: 'ch1-b-3',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2–4 Marks',
      chapterTopic: 'Ch. 1 · 1.1 & 1.2 C in Compiler Design / Program vs Language',
      importanceReason:
        'Tested in 2082 Kartik Q1 ("Can we use a C Compiler to design a C++ Compiler?") and 2081 Chaitra Q1 ("Why is C used in designing a compiler?").',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q1(2)', 'ENCT 101: 2081 Chaitra Q1(2+2)'],
        appearancesSummary: 'Verified in 2082 Kartik & 2081 Chaitra ENCT 101',
      },
      question: 'Why is C used in designing compilers (and can a C compiler be used to build a C++ compiler)? Compare a computer program and a programming language.',
      answerMarkdown: `**Why C is Used in Compiler Design (and C++ Compiler Creation):**
- **Yes**, early C++ compilers (like Bjarne Stroustrup's *Cfront*) were written in C or translated C++ into C.
- C is fast, portable across CPUs, allows direct memory manipulation with pointers, and produces compact native machine code—ideal for writing parsers, symbol tables, and code generators.

**Computer Program vs. Programming Language:**
| Basis | Computer Program | Programming Language |
| :--- | :--- | :--- |
| **Meaning** | A finite set of instructions solving one task | Formal grammar, keywords, and rules used to write programs |
| **Role** | The **product** (software) | The **tool / medium** |
| **Example** | A C file \`factorial.c\` | The C language itself |`,
    },
    {
      id: 'ch1-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: '5 Marks',
      priority: 'Medium',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 1 · 1.2 & 1.3.5 Compiler vs Interpreter & Error Types',
      importanceReason:
        'Classic foundational theory repeatedly tested in CT 401 (2082 Baishakh, 2076 Chaitra, 2071 Chaitra) and essential under syllabus 1.2 & 1.3.5.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2082 Baishakh Q2a', 'CT 401: 2076 Chaitra Q2', 'CT 401: 2071 Chaitra Q1a'],
        appearancesSummary: 'Repeated in CT 401; core syllabus 1.2 & 1.3.5',
      },
      question: 'Compare Compiler and Interpreter. Briefly explain Syntax, Runtime, and Logical errors.',
      answerMarkdown: `**Compiler vs. Interpreter:**
| Feature | Compiler | Interpreter |
| :--- | :--- | :--- |
| **Translation** | Translates entire source file at once | Translates and executes line by line |
| **Execution Speed** | Faster after compilation | Slower (translates every time) |
| **Output File** | Creates standalone executable (\`.exe\`) | No separate executable created |
| **Error Reporting** | Lists all syntax errors together | Stops at the first error line |

**Three Types of Errors:**
1. **Syntax Error:** Broken C grammar (e.g., missing \`;\`) — caught by compiler.
2. **Runtime Error:** Illegal operation while running (e.g., division by zero) — crashes program.
3. **Logical Error:** Program runs without crashing but prints wrong results due to flawed formula (e.g., \`a + b / 2\` instead of \`(a + b) / 2\`).`,
    },
  ],
};
