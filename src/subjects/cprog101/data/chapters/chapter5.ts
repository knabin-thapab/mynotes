import { TextbookChapter } from '../../types/textbook';

export const chapter5: TextbookChapter = {
  id: 'chapter-5',
  number: 5,
  title: 'Control Structures',
  hours: 8,
  priority: 'Very High',
  priorityRationale:
    '8 of 45 lecture hours (largest syllabus unit) + Labs 3–4; appeared in 5/5 (100%) ENCT 101 papers (7–12 marks/paper) and 30/30 CT 401 papers, covering branching, loops, series, patterns, and real-world control logic.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '30 / 30 papers (100%)',
    typicalMarks: '7–12 Marks (ENCT 101) · 10–16 Marks (CT 401)',
    repeatedTopics: [
      'Nested loop star & number patterns (diamond, 5/54/54321, centered pyramid)',
      'Prime / Composite, Palindrome, Armstrong, and Fibonacci programs',
      'Cosine series cos(x) = 1 - x^2/2! + x^4/4! - ...',
      'break vs. continue, entry-controlled vs. exit-controlled, counter vs. sentinel loops',
      'Multi-condition branching (else-if ladder, switch, real-world control like Greenhouse system)',
    ],
    prepareFirst: [
      'Centered star diamond pattern (2082 Chaitra Q5b) & number triangle 5/54/54321 (2081 Baishakh Q5b)',
      'Prime / Composite check (2082 Kartik Q5, 2081 Kartik Q5a, CT 401 2082 Shrawan/Baishakh)',
      'cos(x) series (2081 Kartik Q5b & CT 401 2079 Bhadra, 2078 Kartik, 2076 Ashwin, 2073 Chaitra)',
      'break vs. continue & entry- vs. exit-controlled loop comparisons (2081 Baishakh, 2081 Kartik)',
    ],
    lowerPriorityTopics: [
      'goto statement — discouraged in structured C (only know why to avoid it, plus prime-with-goto if asked)',
    ],
  },
  summary:
    'Covers sequential, branching (if, if-else, nested if-else, else-if ladder, switch, goto), looping (for, while, do-while, nested loops), and break/continue statements.',
  topics: [
    {
      id: '5.1',
      code: '5.1',
      title: 'Introduction to Control Structures',
      definition:
        'Control structures are C statements that determine the order in which instructions execute, grouped into three categories: Sequence (top-to-bottom), Selection/Branching (making decisions), and Iteration/Looping (repeating tasks).',
      importantPoints: [
        '**Selection (Branching):** `if`, `if-else`, `else-if` ladder, `switch`, `goto`.',
        '**Iteration (Looping):** `for`, `while`, `do-while`.',
        '**Jump Statements:** `break`, `continue`, `return`, `goto`.',
      ],
    },
    {
      id: '5.2',
      code: '5.2',
      title: 'Sequential Statement',
      definition:
        'Sequential execution is the default flow in C where statements execute one after another in exact top-to-bottom order without skipping or repeating.',
      importantPoints: [
        'Simple input-calculate-output programs (e.g., area of triangle, swapping two variables) are purely sequential.',
      ],
    },
    {
      id: '5.3.1',
      code: '5.3.1',
      title: 'Branching: Simple if Statement',
      definition:
        'The `if` statement evaluates a condition inside parentheses; if true (non-zero), its body executes, otherwise it is skipped.',
      syntax: `if (condition) {
    // runs only when condition is true
}`,
      importantPoints: [
        'Never put a semicolon right after `if (condition);` — an empty `;` ends the `if` immediately.',
      ],
    },
    {
      id: '5.3.2',
      code: '5.3.2',
      title: 'Branching: if-else Statement',
      definition:
        'The `if-else` statement executes one block when the condition is true and an alternate block when the condition is false (exactly one block runs).',
      syntax: `if (condition) {
    // true block
} else {
    // false block
}`,
      codeExamples: [
        {
          question: 'Write a C program to check whether a given year is a leap year.',
          concept:
            'A year is a leap year if divisible by `400`, OR divisible by `4` and NOT divisible by `100`.',
          program: `#include <stdio.h>

int main() {
    int y;
    printf("Enter year: ");
    scanf("%d", &y);

    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))
        printf("%d is a Leap Year\\n", y);
    else
        printf("%d is NOT a Leap Year\\n", y);

    return 0;
}`,
          output: `Enter year: 2024
2024 is a Leap Year`,
          explanation:
            'Century years like `1900` fail `y % 100 != 0` and `y % 400 == 0`, so they are correctly marked non-leap, while `2000` and `2024` are leap years.',
          examTip:
            'Always include the `&& y % 100 != 0` and `|| y % 400 == 0` conditions in leap year exam questions.',
        },
      ],
    },
    {
      id: '5.3.3',
      code: '5.3.3',
      title: 'Branching: Nested if-else Statement',
      definition:
        'A nested `if-else` places one `if-else` inside another `if` or `else` block to test dependent multi-stage conditions.',
      codeExamples: [
        {
          question: 'Write a C program to find all real or imaginary roots of a quadratic equation ax² + bx + c = 0.',
          concept:
            'First check `a == 0` (invalid quadratic); otherwise compute discriminant `D = b² - 4ac` and branch for `D > 0`, `D == 0`, or `D < 0`.',
          program: `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c, d, r1, r2, real, imag;
    printf("Enter coefficients a, b, c: ");
    scanf("%f %f %f", &a, &b, &c);

    if (a == 0) {
        printf("Not a quadratic equation.\\n");
    } else {
        d = b * b - 4 * a * c;
        if (d > 0) {
            r1 = (-b + sqrt(d)) / (2 * a);
            r2 = (-b - sqrt(d)) / (2 * a);
            printf("Real & distinct: %.2f, %.2f\\n", r1, r2);
        } else if (d == 0) {
            r1 = -b / (2 * a);
            printf("Real & equal: %.2f\\n", r1);
        } else {
            real = -b / (2 * a);
            imag = sqrt(-d) / (2 * a);
            printf("Complex: %.2f + %.2fi, %.2f - %.2fi\\n", real, imag, real, imag);
        }
    }
    return 0;
}`,
          output: `Enter coefficients a, b, c: 1 2 5
Complex: -1.00 + 2.00i, -1.00 - 2.00i`,
          explanation:
            'When `d < 0`, `sqrt(-d)` takes the positive square root of `-d`, and `i` is printed explicitly as imaginary output.',
          examTip:
            'Write `(2 * a)` in parentheses in the denominator; writing `/ 2 * a` divides by `2` and multiplies by `a`!',
        },
      ],
    },
    {
      id: '5.3.4',
      code: '5.3.4',
      title: 'Branching: else-if Ladder',
      definition:
        'An `else-if` ladder tests multiple mutually exclusive conditions from top to bottom and executes the block of the first true condition (or the final `else` default).',
      syntax: `if (cond1) { ... }
else if (cond2) { ... }
else if (cond3) { ... }
else { ... }`,
      importantPoints: [
        'Use an `else-if` ladder for ranges (e.g., percentage `>= 80`, `>= 60`, `>= 45`, or temperature/humidity ranges).',
        'Once one condition is true, all lower `else if` checks are skipped.',
      ],
    },
    {
      id: '5.3.5',
      code: '5.3.5',
      title: 'Branching: switch Statement',
      definition:
        'The `switch` statement matches an integer or character expression against constant `case` labels and jumps to the matching branch.',
      syntax: `switch (expr) {
    case val1:
        // statements
        break;
    case val2:
        // statements
        break;
    default:
        // runs if no case matches
}`,
      codeExamples: [
        {
          question: 'Write a menu-driven C program for `+`, `-`, `*`, `/` calculator using `switch`.',
          concept:
            'Read two operands and an operator character, then jump to the matching `case` with `break;` after each case to prevent fall-through.',
          program: `#include <stdio.h>

int main() {
    char op;
    float a, b;
    printf("Enter operator (+, -, *, /): ");
    scanf(" %c", &op);
    printf("Enter two numbers: ");
    scanf("%f %f", &a, &b);

    switch (op) {
        case '+': printf("Sum = %.2f\\n", a + b); break;
        case '-': printf("Diff = %.2f\\n", a - b); break;
        case '*': printf("Prod = %.2f\\n", a * b); break;
        case '/':
            if (b != 0) printf("Quotient = %.2f\\n", a / b);
            else printf("Cannot divide by zero\\n");
            break;
        default: printf("Invalid operator\\n");
    }
    return 0;
}`,
          output: `Enter operator (+, -, *, /): *
Enter two numbers: 6 4.5
Prod = 27.00`,
          explanation:
            '`break;` exits the `switch` block immediately after the matching case finishes. Without `break;`, execution "falls through" into subsequent cases.',
          examTip:
            '`switch` works ONLY with **`int`** or **`char`** expressions and constant `case` labels—it CANNOT test `float`, strings, or ranges like `case x > 10:`.',
        },
      ],
    },
    {
      id: '5.3.6',
      code: '5.3.6',
      title: 'Branching: goto Statement',
      definition:
        'The `goto` statement performs an unconditional jump to a named label within the same function.',
      syntax: `goto label_name;
...
label_name:
    statement;`,
      importantPoints: [
        'Avoid `goto` in normal code because it creates unreadable "spaghetti code"; use loops or functions instead.',
        'One rare valid use is breaking directly out of deeply nested loops on an error.',
      ],
    },
    {
      id: '5.4.1',
      code: '5.4.1',
      title: 'Looping: for Loop',
      definition:
        'The `for` loop is an entry-controlled (counter-controlled) loop that places initialization, test condition, and update in a single header—ideal when the number of repetitions is known beforehand.',
      syntax: `for (initialization; condition; update) {
    // loop body
}`,
      explanation: `Execution order:
1. \`initialization\` runs **once** at the start.
2. \`condition\` is checked before every iteration. If false, loop terminates.
3. Loop body runs, then \`update\` runs, then step 2 repeats.`,
      importantPoints: [
        '**Counter-Controlled Loop:** Repeats a known fixed number of times using a loop counter (e.g., `for (i = 1; i <= 10; i++)`).',
        '**Sentinel-Controlled Loop:** Repeats until a special stopping value ("sentinel", e.g., `-1` or `\'n\'`) is entered by the user (`while (num != -1)`).',
      ],
    },
    {
      id: '5.4.2',
      code: '5.4.2',
      title: 'Looping: while Loop',
      definition:
        'The `while` loop is an entry-controlled loop that repeats its body as long as the given condition remains true—best when the iteration count depends on a runtime condition rather than a fixed counter.',
      syntax: `while (condition) {
    // loop body
}`,
      numericalWalkthrough: {
        title: 'Dry Run: Reversing Digits of an Integer (n = 123)',
        formula: 'rev = rev × 10 + (n % 10),   n = n / 10',
        symbols: [
          '`n % 10`: extracts last digit',
          '`n / 10`: removes last digit (integer division)',
        ],
        exampleProblem: 'Trace `rev = 0; while (n > 0)` for `n = 123`.',
        steps: [
          'Iteration 1: `digit = 123 % 10 = 3`, `rev = 0 × 10 + 3 = 3`, `n = 12`.',
          'Iteration 2: `digit = 12 % 10 = 2`, `rev = 3 × 10 + 2 = 32`, `n = 1`.',
          'Iteration 3: `digit = 1 % 10 = 1`, `rev = 32 × 10 + 1 = 321`, `n = 0` → loop stops.',
        ],
        finalAnswer: '`rev = 321` (Palindrome check: compare `original == rev`; Armstrong check: sum `digit³` or `digit^digits`).',
        flowchartId: 'reverse-number',
      },
    },
    {
      id: '5.4.3',
      code: '5.4.3',
      title: 'Looping: do-while Loop',
      definition:
        'The `do-while` loop is an exit-controlled loop that executes its body at least once before testing the condition at the bottom.',
      explanation: `### \`while\` vs. \`do-while\` *(Entry-Controlled vs. Exit-Controlled)*
| Feature | \`while\` Loop | \`do-while\` Loop |
| :--- | :--- | :--- |
| **Control Type** | Entry-controlled (test at top) | Exit-controlled (test at bottom) |
| **Minimum Executions** | **0 times** (if condition initially false) | **1 time** (always runs once) |
| **Semicolon after \`while()\`** | No semicolon | **Required**: \`while (cond);\` |`,
      syntax: `do {
    // runs at least once
} while (condition);`,
    },
    {
      id: '5.4.4',
      code: '5.4.4',
      title: 'Looping: Nested Loop',
      definition:
        'A nested loop is a loop placed inside the body of another loop; for every single iteration of the outer loop, the inner loop completes all of its iterations.',
      importantPoints: [
        'In IOE pattern questions, always think: **Outer loop = Rows (`i`)**, **Inner loop = Spaces / Columns (`j`)**, and print `\\n` at the end of each row.',
      ],
    },
    {
      id: '5.5.1',
      code: '5.5.1',
      title: 'Loop Interruption: break Statement',
      definition:
        'The `break` statement immediately terminates the innermost enclosing loop (`for`, `while`, `do-while`) or `switch` statement and transfers control to the statement right after it.',
      importantPoints: [
        'In nested loops, `break` exits only the inner loop where it appears.',
        'Used inside `switch` cases to prevent fall-through.',
      ],
    },
    {
      id: '5.5.2',
      code: '5.5.2',
      title: 'Loop Interruption: continue Statement',
      definition:
        'The `continue` statement skips the remaining statements in the current iteration and jumps immediately to the next iteration of the loop.',
      explanation: `### \`break\` vs. \`continue\`
| Basis | \`break\` | \`continue\` |
| :--- | :--- | :--- |
| **Action** | Terminates the entire loop | Skips only the current iteration |
| **Next Step** | Jumps outside the loop | Jumps to loop update (\`for\`) or condition (\`while\`) |
| **Used in \`switch\`?** | Yes | No |`,
    },
  ],
  questions: [
    {
      id: 'ch5-b-1',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 5 · 5.4.4 Nested Loop Pattern (Centered Diamond)',
      importanceReason:
        'Asked directly in the most recent 2082 Chaitra ENCT 101 Regular Q5(b).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Q5b(4)'],
        appearancesSummary: 'Asked in 2082 Chaitra ENCT 101 Regular (4 Marks)',
      },
      question: 'Write a C program to display the centered diamond star pattern (1 to 7 stars widening, then 6 back down to 1) using nested loops.',
      programmingSolution: {
        concept:
          'Split the diamond into an upper half (rows `1` to `7`) and a lower half (rows `6` down to `1`). On row `i`, print `7 - i` leading spaces followed by `i` copies of `"* "`.',
        program: `#include <stdio.h>

int main() {
    int n = 7, i, s, j;

    // Upper half (1 to 7 stars)
    for (i = 1; i <= n; i++) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= i; j++) printf("* ");
        printf("\\n");
    }

    // Lower half (6 down to 1 stars)
    for (i = n - 1; i >= 1; i--) {
        for (s = 1; s <= n - i; s++) printf(" ");
        for (j = 1; j <= i; j++) printf("* ");
        printf("\\n");
    }
    return 0;
}`,
        output: `      * 
     * * 
    * * * 
   * * * * 
  * * * * * 
 * * * * * * 
* * * * * * * 
 * * * * * * 
  * * * * * 
   * * * * 
    * * * 
     * * 
      * `,
        explanation:
          'Because each star is printed as `"* "` (with a trailing space), printing `n - i` single spaces centers every row symmetrically.',
        examTip:
          'Count the stars in the middle widest row of the question paper carefully (`7` here); using `n = 7` and `"* "` makes both halves cleanly symmetric.',
      },
    },
    {
      id: 'ch5-b-2',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '3–4 Marks',
      chapterTopic: 'Ch. 5 · 5.4.4 Nested Loop Pattern (5 / 54 / 54321)',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Regular Q5(b); pattern printing appeared in 2/5 ENCT 101 papers and multiple CT 401 papers.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Baishakh Q5b(3)'],
        appearancesSummary: 'Asked in 2081 Baishakh Regular (3 Marks)',
      },
      question: 'Write a C program to display the following pattern using nested loops:\n```\n5\n54\n543\n5432\n54321\n```',
      programmingSolution: {
        concept:
          'Outer loop `i` goes downward from `5` to `1` (row boundary), and inner loop `j` prints from `5` down to `i`.',
        program: `#include <stdio.h>

int main() {
    int i, j;
    for (i = 5; i >= 1; i--) {
        for (j = 5; j >= i; j--) {
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
        output: `5
54
543
5432
54321`,
        explanation:
          'Row 1 (`i=5`) prints `5`. Row 2 (`i=4`) prints `5, 4`. Row 5 (`i=1`) prints `5, 4, 3, 2, 1`.',
        examTip:
          'No spaces appear between digits in `54321`, so use `printf("%d", j)` without a trailing space.',
      },
    },
    {
      id: 'ch5-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 5 · 5.4.1 Prime or Composite Check',
      importanceReason:
        'Repeated in 2082 Kartik ENCT 101 Q5, 2081 Kartik CT 101 Q5a (using goto), and CT 401 (2082 Shrawan Q3b, 2082 Baishakh Q5a).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q5(4)',
          'CT 101: 2081 Kartik Q5a(5)',
          'CT 401: 2082 Shrawan Q3b',
          'CT 401: 2082 Baishakh Q5a',
        ],
        appearancesSummary: 'Verified in 2 New-Course papers & 2 recent CT 401 papers',
      },
      question: 'Write a C program to check whether a number entered by the user is prime or composite.',
      flowchartLesson: {
        whatIsAsked:
          'Read an integer `n` from the user and classify it as **Prime** (exactly 2 positive divisors: `1` and `n`), **Composite** (more than 2 positive divisors), or **Neither Prime nor Composite** (for `n ≤ 1`).',
        logicSteps: [
          '**Edge Case Check:** First handle `n ≤ 1` (`0`, `1`, and negative numbers are neither prime nor composite).',
          '**Assume Prime (`flag = 1`):** For `n ≥ 2`, start by assuming `n` is prime (`flag = 1`).',
          '**Search for a Divisor (`i = 2` to `n / 2`):** Test every integer `i` from `2` up to `n / 2`. (No number larger than `n / 2` can divide `n` evenly except `n` itself.)',
          '**Found a Factor (`n % i == 0`):** As soon as `i` divides `n` with zero remainder, set `flag = 0` and stop the loop immediately (`break`) — `n` is definitely composite.',
          '**Final Verdict:** After the loop finishes, if `flag == 1`, no divisor was found so print `Prime`; otherwise print `Composite`.',
        ],
        decisionConditions: [
          {
            condition: 'n <= 1',
            meaning: 'Special mathematical rule: `1`, `0`, and negative numbers are neither prime nor composite, so handle and exit early.',
          },
          {
            condition: 'i <= n / 2',
            meaning: 'Loop boundary testing all possible proper divisors `2, 3, ..., n/2`. When `i > n / 2`, stop testing.',
          },
          {
            condition: 'n % i == 0',
            meaning: 'Checks if `i` divides `n` evenly (remainder `0`). If YES, `n` has a factor other than `1` and itself → set `flag = 0` and break.',
          },
          {
            condition: 'flag == 1',
            meaning: 'After the loop, `flag == 1` means zero divisors were found (Prime); `flag == 0` means at least one divisor was found (Composite).',
          },
        ],
        flowchartId: 'prime-composite',
        executionWalkthrough: [
          'Suppose `n = 29`: `n <= 1` is False. Set `flag = 1, i = 2`.',
          'Test `i = 2, 3, ..., 14` (`29 / 2 = 14`): `29 % i` is never `0`, so `flag` remains `1`.',
          'When `i` reaches `15`, `15 <= 14` is False → loop ends. `flag == 1` is True → prints **`29 is Prime.`**',
          'Suppose `n = 15`: at `i = 3`, `15 % 3 == 0` is True → sets `flag = 0` and breaks early → prints **`15 is Composite.`**',
        ],
        program: `#include <stdio.h>

int main() {
    int n, i, isPrime = 1;
    printf("Enter a positive integer: ");
    scanf("%d", &n);

    if (n <= 1) {
        printf("%d is neither prime nor composite.\\n", n);
        return 0;
    }

    for (i = 2; i <= n / 2; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }

    if (isPrime)
        printf("%d is Prime.\\n", n);
    else
        printf("%d is Composite.\\n", n);
    return 0;
}`,
        output: `Enter a positive integer: 29
29 is Prime.`,
        examTip:
          'If the question specifically asks "using `goto`" (like 2081 Kartik Q5a), jump to `goto composite;` when `n % i == 0` instead of `break;`.',
      },
    },
    {
      id: 'ch5-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–6 Marks',
      chapterTopic: 'Ch. 5 · 5.4.1 Cosine Series cos(x)',
      importanceReason:
        'One of the highest-frequency programming questions across both curricula: 2081 Kartik CT 101 Q5b and CT 401 (2079 Bhadra, 2078 Kartik, 2076 Ashwin, 2073 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'CT 101: 2081 Kartik Q5b(4)',
          'CT 401: 2079 Bhadra Q3',
          'CT 401: 2078 Kartik Q5',
          'CT 401: 2076 Ashwin Q3b',
          'CT 401: 2073 Chaitra Q8',
        ],
        appearancesSummary: 'Verified in 2081 Kartik CT 101 & 4 CT 401 papers',
      },
      question: 'Write a C program to compute the cosine series `cos(x) = 1 - x²/2! + x⁴/4! - x⁶/6! + ...` up to `n` terms (with `x` in radians or degrees converted to radians).',
      programmingSolution: {
        concept:
          'Each term relates to the previous term by multiplying by `-x² / ((2i - 1)(2i))`, avoiding large factorial integer overflow!',
        program: `#include <stdio.h>

int main() {
    int n, i;
    double deg, x, term = 1.0, sum = 1.0;

    printf("Enter angle in degrees and number of terms: ");
    scanf("%lf %d", &deg, &n);

    x = deg * 3.14159265 / 180.0;  // Convert degrees to radians

    for (i = 1; i < n; i++) {
        term = -term * x * x / ((2 * i - 1) * (2 * i));
        sum += term;
    }

    printf("cos(%.2f deg) = %.6lf\\n", deg, sum);
    return 0;
}`,
        output: `Enter angle in degrees and number of terms: 60 10
cos(60.00 deg) = 0.500000`,
        explanation:
          'Starting at `term = 1.0` (1st term), iteration `i = 1` produces `-x^2/(1*2) = -x^2/2!`, iteration `i = 2` produces `+x^4/(3*4)*(x^2/2!) = +x^4/4!`, alternating signs automatically.',
        examTip:
          'Using recurrence `term = -term * x * x / ((2*i-1)*(2*i))` avoids `int` factorial overflow for `14!` or higher and works cleanly even for the `10^-6` tolerance variant (2079 Bhadra).',
      },
    },
    {
      id: 'ch5-b-3',
      tier: 'B. Recently Asked Question',
      category: 'Long Answer',
      priority: 'High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 5 · 5.3.4 & 5.4.3 Real-World Branching + Menu Loop (Greenhouse Control)',
      importanceReason:
        'Asked as a 6-mark scenario problem in 2081 Chaitra ENCT 101 Regular Q4—shows the new curriculum shift toward applied engineering logic.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q4(6)'],
        appearancesSummary: 'Asked in 2081 Chaitra Regular ENCT 101 (6 Marks)',
      },
      question: 'Write a C program for a greenhouse climate control system: Heater turns ON below 18°C and stays ON until 22°C; Cooling fan activates above 30°C and stays ON until below 25°C; Ventilation is OPEN between 20°C and 28°C (inclusive) and CLOSED otherwise; Humidifier turns ON below 40%; Dehumidifier turns ON above 70%. Repeat indefinitely until the user chooses to exit.',
      flowchartLesson: {
        whatIsAsked:
          'Build a continuous monitoring loop that reads current **temperature (°C)** and **humidity (%)**, updates the states of **5 devices** (Heater, Cooling Fan, Ventilation, Humidifier, Dehumidifier), prints all statuses, and repeats until the user chooses to exit.',
        logicSteps: [
          '**Initialize Device Memory Before the Loop:** Start with `heater = 0` (OFF) and `fan = 0` (OFF) *outside* the loop so the program remembers whether the heater or fan was already ON in the previous reading.',
          '**Break the 5 Rules into 4 Small Independent Sub-Tasks:** Instead of writing one huge confusing `if-else`, solve each device separately in sequence inside a `do-while` loop:',
          '**Part A (Heater Hysteresis):** If `temp < 18`, turn `heater = 1` (ON). Else if `temp >= 22`, turn `heater = 0` (OFF). Between `18°C` and `21.9°C`, do NOT touch `heater` — it keeps its previous state!',
          '**Part B (Cooling Fan Hysteresis):** If `temp > 30`, turn `fan = 1` (ON). Else if `temp < 25`, turn `fan = 0` (OFF). Between `25°C` and `30°C`, keep its previous `fan` state.',
          '**Part C (Ventilation Range):** Simply check `temp >= 20 && temp <= 28` → OPEN, otherwise CLOSED.',
          '**Part D (Humidity Controls + Repeat):** Humidifier is ON when `hum < 40`, Dehumidifier is ON when `hum > 70`. Print all statuses, then ask `Continue? (y/n)` in `while (choice == \'y\' || choice == \'Y\')`.',
        ],
        decisionConditions: [
          {
            condition: 'temp < 18.0  /  temp >= 22.0',
            meaning: 'Heater turns ON below 18°C and turns OFF only when temperature reaches 22°C or higher (stays ON in the 18°C–21.9°C transition band).',
          },
          {
            condition: 'temp > 30.0  /  temp < 25.0',
            meaning: 'Fan turns ON above 30°C and turns OFF only when temperature drops below 25°C (stays ON in the 25°C–30°C band).',
          },
          {
            condition: 'temp >= 20.0 && temp <= 28.0',
            meaning: 'Both lower and upper bounds are inclusive (`>=` and `<=`), so Ventilation is OPEN from 20°C through 28°C and CLOSED outside.',
          },
          {
            condition: 'hum < 40.0  /  hum > 70.0',
            meaning: 'Humidifier turns ON below 40% humidity; Dehumidifier turns ON above 70% humidity. Between 40% and 70%, both stay OFF.',
          },
        ],
        flowchartId: 'greenhouse-control',
        executionWalkthrough: [
          '**Cycle 1 (`temp = 17°C, hum = 35%`):** `17 < 18` → `heater = 1` (ON). `fan` stays `0` (OFF). `17` is not in `[20, 28]` → Ventilation CLOSED. `35 < 40` → Humidifier ON, Dehumidifier OFF.',
          '**Cycle 2 (`temp = 20°C, hum = 50%`):** `20 < 18` is False AND `20 >= 22` is False → `heater` is unchanged, so **`heater` stays ON!** `20` is inside `[20, 28]` → Ventilation OPEN. Humidity `50%` is comfortable → both Humidifier and Dehumidifier OFF.',
          'User enters `n` at `Continue? (y/n):` → `do-while` condition becomes False and program exits cleanly.',
        ],
        program: `#include <stdio.h>

int main() {
    float temp, hum;
    int heater = 0, fan = 0;  // 0 = OFF, 1 = ON (saved across cycles)
    char choice;

    do {
        printf("Enter current temperature (C) and humidity (%%): ");
        scanf("%f %f", &temp, &hum);

        // Part A: Heater hysteresis (< 18 ON, >= 22 OFF)
        if (temp < 18.0) heater = 1;
        else if (temp >= 22.0) heater = 0;

        // Part B: Cooling fan hysteresis (> 30 ON, < 25 OFF)
        if (temp > 30.0) fan = 1;
        else if (temp < 25.0) fan = 0;

        printf("\\nCurrent temperature = %.1f C\\tCurrent humidity = %.1f %%\\n", temp, hum);
        printf("Heater status: %s\\tCooling fan status: %s\\n",
               heater ? "ON" : "OFF", fan ? "ON" : "OFF");

        // Part C: Ventilation range [20, 28]
        if (temp >= 20.0 && temp <= 28.0)
            printf("Ventilation System Status: OPEN\\n");
        else
            printf("Ventilation System Status: CLOSED\\n");

        // Part D: Humidity devices
        printf("Humidifier status: %s\\tDehumidifier status: %s\\n",
               (hum < 40.0) ? "ON" : "OFF", (hum > 70.0) ? "ON" : "OFF");

        printf("\\nContinue? (y/n): ");
        scanf(" %c", &choice);
    } while (choice == 'y' || choice == 'Y');

    return 0;
}`,
        output: `Enter current temperature (C) and humidity (%): 17 35

Current temperature = 17.0 C    Current humidity = 35.0 %
Heater status: ON       Cooling fan status: OFF
Ventilation System Status: CLOSED
Humidifier status: ON   Dehumidifier status: OFF

Continue? (y/n): y
Enter current temperature (C) and humidity (%): 20 50

Current temperature = 20.0 C    Current humidity = 50.0 %
Heater status: ON       Cooling fan status: OFF
Ventilation System Status: OPEN
Humidifier status: OFF  Dehumidifier status: OFF

Continue? (y/n): n`,
        examTip:
          'Whenever an IOE question says "remains ON until X", declare the state variable (`int heater = 0;`) *outside* the loop and do NOT reset it inside — only update it when crossing the ON or OFF threshold.',
      },
    },
    {
      id: 'ch5-a-3',
      tier: 'A. Repeated Verified Past Question',
      category: '2 Marks',
      priority: 'Very High',
      marks: '2–3 Marks',
      chapterTopic: 'Ch. 5 · 5.5.1 & 5.5.2 break vs. continue',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q5a and repeatedly in CT 401 (2081 Bhadra, 2079 Bhadra, 2078 Bhadra, 2072 Kartik, 2070 Ashad).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'CT 101: 2081 Baishakh Q5a(2)',
          'CT 401: 2081 Bhadra Q12ii',
          'CT 401: 2079 Bhadra Q3',
          'CT 401: 2078 Bhadra Q4a',
        ],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101 & 5+ CT 401 papers',
      },
      question: 'Differentiate between `break` and `continue` statements in C with a short example.',
      answerMarkdown: `| Feature | \`break\` | \`continue\` |
| :--- | :--- | :--- |
| **Effect** | Terminates the **entire enclosing loop** (or \`switch\`) | Skips only the **remaining code of the current iteration** |
| **Control Jumps To** | First statement *after* the loop | Next iteration (loop update in \`for\`, condition in \`while\`) |
| **Used in \`switch\`?** | Yes | No |

**Example (\`for (i = 1; i <= 5; i++)\`):**
- \`if (i == 3) break;\` → prints \`1 2\`
- \`if (i == 3) continue;\` → prints \`1 2 4 5\``,
    },
    {
      id: 'ch5-a-4',
      tier: 'A. Repeated Verified Past Question',
      category: '2 Marks',
      priority: 'Very High',
      marks: '2–3 Marks',
      chapterTopic: 'Ch. 5 · 5.4.2 & 5.4.3 Entry- vs. Exit-Controlled (while vs. do-while)',
      importanceReason:
        'Asked in 2081 Kartik CT 101 Q5a and repeatedly in CT 401 (2083 Baishakh, 2081 Bhadra, 2079 Bhadra, 2076 Ashwin, 2071 Shawan).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'CT 101: 2081 Kartik Q5a(2)',
          'CT 401: 2083 Baishakh Q4a',
          'CT 401: 2081 Bhadra Q4',
          'CT 401: 2079 Bhadra Q9b',
        ],
        appearancesSummary: 'Verified in 2081 Kartik CT 101 & 5+ CT 401 papers',
      },
      question: 'Compare entry-controlled (`while` / `for`) and exit-controlled (`do-while`) loops in C.',
      answerMarkdown: `| Feature | Entry-Controlled (\`while\`) | Exit-Controlled (\`do-while\`) |
| :--- | :--- | :--- |
| **Where Condition Checked** | **Top** (before entering body) | **Bottom** (after running body once) |
| **Minimum Executions** | **0 times** (if initially false) | **At least 1 time** |
| **Semicolon after \`while()\`** | Not used | **Mandatory** (\`while (cond);\`) |
| **Best Use Case** | General loops when condition may start false | Menu-driven programs that must run at least once |`,
    },
    {
      id: 'ch5-b-4',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'High',
      marks: '2 Marks',
      chapterTopic: 'Ch. 5 · 5.4.1 Counter-Controlled vs. Sentinel-Controlled Loop',
      importanceReason:
        'Asked directly in 2082 Kartik ENCT 101 Q5.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q5(2)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (2 Marks)',
      },
      question: 'Differentiate between a counter-controlled loop and a sentinel-controlled loop with suitable examples.',
      answerMarkdown: `| Basis | Counter-Controlled Loop | Sentinel-Controlled Loop |
| :--- | :--- | :--- |
| **Repetition Count** | **Known** before the loop starts | **Unknown** beforehand (depends on user input) |
| **Stopping Condition** | Loop counter reaches a limit | User enters a special **sentinel value** (e.g., \`-1\`, \`0\`) |
| **Example** | \`for (i = 1; i <= 10; i++)\` | \`while (n != -1) { ... scanf("%d", &n); }\` |`,
    },
    {
      id: 'ch5-a-5',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 5 · 5.4.2 Palindrome & Armstrong Number',
      importanceReason:
        'Repeated heavily across CT 401 (2083 Baishakh Armstrong, 2081 Bhadra N-digit Armstrong, 2080 Bhadra Palindrome, 2075 Ashwin Armstrong) and core Lab 4.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2083 Baishakh Q3b (Armstrong)',
          'CT 401: 2081 Bhadra Q4 (N-digit Armstrong)',
          'CT 401: 2080 Bhadra Q3 (Palindrome)',
          'CT 401: 2075 Ashwin Q3a (Armstrong)',
        ],
        appearancesSummary: 'Verified in 4+ CT 401 papers; core Lab 4 loop problem',
      },
      question: 'Write a C program to check whether an entered N-digit positive integer is an Armstrong number (and note how Palindrome differs).',
      programmingSolution: {
        concept:
          'Count digits `d` first, then sum `pow(digit, d)` (or multiply `digit` `d` times with integer loop to avoid floating-point rounding bugs) and compare against the original number.',
        program: `#include <stdio.h>

int main() {
    int n, orig, temp, digits = 0, rem, i, p, sum = 0;
    printf("Enter a positive integer: ");
    scanf("%d", &n);

    orig = n;
    for (temp = n; temp > 0; temp /= 10) digits++;

    temp = n;
    while (temp > 0) {
        rem = temp % 10;
        p = 1;
        for (i = 0; i < digits; i++) p *= rem;
        sum += p;
        temp /= 10;
    }

    if (sum == orig)
        printf("%d is an Armstrong number.\\n", orig);
    else
        printf("%d is NOT an Armstrong number.\\n", orig);
    return 0;
}`,
        output: `Enter a positive integer: 1634
1634 is an Armstrong number.`,
        explanation:
          'For `1634`, `digits = 4`, so `1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634`. Using an integer power loop avoids `pow(5, 3) == 124.9999` truncation bugs.',
        examTip:
          'Always save `orig = n;` before modifying `n` in the `while` loop! For **Palindrome**, compute `rev = rev * 10 + rem;` and check `orig == rev`.',
      },
    },
    {
      id: 'ch5-a-6',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 5 · 5.4.1 Fibonacci Series (Iterative)',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q5a (Nth Fibonacci term) and CT 401 (2075 Chaitra/2076).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Baishakh Q5a(4)'],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101 (4 Marks)',
      },
      question: 'Write a C program to display the n-th term of the Fibonacci series (`0, 1, 1, 2, 3, 5, ...`) where the first two terms are `0` and `1`.',
      programmingSolution: {
        concept:
          'Maintain two variables `a = 0` and `b = 1`; on each step compute `next = a + b`, then shift `a = b; b = next;`.',
        program: `#include <stdio.h>

int main() {
    int n, i, a = 0, b = 1, next;
    printf("Enter term position n (n >= 1): ");
    scanf("%d", &n);

    if (n == 1) {
        printf("Term %d = %d\\n", n, a);
    } else if (n == 2) {
        printf("Term %d = %d\\n", n, b);
    } else {
        for (i = 3; i <= n; i++) {
            next = a + b;
            a = b;
            b = next;
        }
        printf("Term %d = %d\\n", n, b);
    }
    return 0;
}`,
        output: `Enter term position n (n >= 1): 7
Term 7 = 8`,
        explanation:
          'Sequence: 1st=`0`, 2nd=`1`, 3rd=`1`, 4th=`2`, 5th=`3`, 6th=`5`, 7th=`8`.',
        examTip:
          'Check whether the question asks for **up to `n` terms** (print inside the loop) or the **`n`-th term** (print once after the loop).',
      },
    },
    {
      id: 'ch5-a-7',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 5 · 5.3.4 & 5.3.5 else-if Ladder vs. switch Statement',
      importanceReason:
        'Repeated frequently in CT 401 (2082 Shrawan, 2080 Bhadra, 2076 Chaitra, 2075 Chaitra, 2074 Ashwin, 2073 Shrawan).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2080 Bhadra Q3', 'CT 401: 2076 Chaitra Q4', 'CT 401: 2074 Ashwin Q3a'],
        appearancesSummary: 'Verified in 6+ CT 401 papers; core syllabus 5.3.4–5.3.5',
      },
      question: 'Compare the `else-if` ladder with the `switch` statement and state the rules/limitations of `switch`.',
      answerMarkdown: `| Basis | \`else-if\` Ladder | \`switch\` Statement |
| :--- | :--- | :--- |
| **Data Types Allowed** | Any type (\`int\`, \`float\`, \`char\`, strings via \`strcmp\`) | Only **\`int\`** or **\`char\`** expressions |
| **Condition Type** | Supports ranges & logical expressions (\`m >= 80 && m <= 100\`) | Only equality against **constant** \`case\` values |
| **Default Branch** | Final \`else\` | \`default:\` |
| **Readability** | Best for intervals/complex rules | Best for clean fixed menu choices |

**Key Rules of \`switch\`:**
1. Each \`case\` label must be a unique constant (e.g., \`case 1:\`, \`case 'A':\`), never a variable or range.
2. Always include \`break;\` at the end of each case to prevent fall-through into the next case.`,
    },
    {
      id: 'ch5-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: 'Programming',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 5 · 5.3.3 Quadratic Equation Roots',
      importanceReason:
        'Verified in CT 401 (2076 Chaitra Q3, 2069 Ashad Q3) and explicitly prescribed in Lab 3 branching.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2076 Chaitra Q3', 'CT 401: 2069 Ashad Q3'],
        appearancesSummary: 'Verified in CT 401; key Lab 3 nested if-else program',
      },
      question: 'Write a C program to find all real and imaginary roots of a quadratic equation ax² + bx + c = 0.',
      programmingSolution: {
        concept:
          'Check `a == 0` first; otherwise evaluate discriminant `d = b*b - 4*a*c` and handle `d > 0`, `d == 0`, and `d < 0` (imaginary roots).',
        program: `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c, d, r1, r2, real, imag;
    printf("Enter a, b, c: ");
    scanf("%f %f %f", &a, &b, &c);

    if (a == 0) {
        printf("Not a quadratic equation.\\n");
    } else {
        d = b * b - 4 * a * c;
        if (d > 0) {
            r1 = (-b + sqrt(d)) / (2 * a);
            r2 = (-b - sqrt(d)) / (2 * a);
            printf("Real & distinct: %.2f, %.2f\\n", r1, r2);
        } else if (d == 0) {
            printf("Real & equal: %.2f\\n", -b / (2 * a));
        } else {
            real = -b / (2 * a);
            imag = sqrt(-d) / (2 * a);
            printf("Complex: %.2f + %.2fi and %.2f - %.2fi\\n", real, imag, real, imag);
        }
    }
    return 0;
}`,
        output: `Enter a, b, c: 1 2 5
Complex: -1.00 + 2.00i and -1.00 - 2.00i`,
        explanation:
          'When `d < 0`, passing `-d` (positive) to `sqrt()` prevents `NaN`, and `i` is printed explicitly.',
        examTip:
          'Include `<math.h>` for `sqrt()`, and always enclose `(2 * a)` in parentheses.',
      },
    },
    {
      id: 'ch5-d-1',
      tier: 'D. Additional Practice Question',
      category: 'Programming',
      priority: 'Medium',
      marks: '4 Marks',
      chapterTopic: 'Ch. 5 · 5.3.2 Leap Year Practice',
      importanceReason:
        'Verified in CT 401 (2071 Shawan Q3) and reinforces compound relational/logical branching.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2071 Shawan Q3'],
        appearancesSummary: 'Verified in CT 401 2071 Shawan',
      },
      question: 'Write a C program to check whether a year entered by the user is a leap year or not.',
      programmingSolution: {
        concept: 'A year is leap if `(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)`.',
        program: `#include <stdio.h>

int main() {
    int y;
    printf("Enter year: ");
    scanf("%d", &y);

    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))
        printf("%d is a Leap Year\\n", y);
    else
        printf("%d is NOT a Leap Year\\n", y);
    return 0;
}`,
        output: `Enter year: 1900
1900 is NOT a Leap Year`,
        explanation:
          'Century years like `1900` are divisible by `4` and `100` but not `400`, so they are not leap years.',
        examTip: 'Test with `1900` (not leap) and `2000` (leap) mentally during dry run.',
      },
    },
  ],
};
