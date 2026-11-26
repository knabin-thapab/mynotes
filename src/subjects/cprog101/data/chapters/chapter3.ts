import { TextbookChapter } from '../../types/textbook';

export const chapter3: TextbookChapter = {
  id: 'chapter-3',
  number: 3,
  title: 'Operators and Expressions',
  hours: 4,
  priority: 'High',
  priorityRationale:
    '4 of 45 lecture hours; appeared in 5/5 (100%) ENCT 101 papers (4–5 marks each), consistently testing precedence/associativity, shorthand operators, and ++/-- output tracing.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '20 / 30 papers (67%)',
    typicalMarks: '4–5 Marks (ENCT 101)',
    repeatedTopics: [
      'Operator precedence and associativity with step-by-step evaluation',
      'Prefix (++a) vs. Postfix (a++) increment/decrement tracing',
      'Shorthand assignment operators (+=, -=, *=)',
      'Conditional (ternary ?:) operator & bitwise vs. logical operators',
    ],
    prepareFirst: [
      'Precedence & associativity definition + evaluation example (2082 Chaitra Q3, 2081 Baishakh Q3, CT 401 2082/2080/2079)',
      'Tracing ++/-- and ?: expressions (2082 Kartik Q3, 2081 Kartik Q3, CT 401 2070 Chaitra)',
      'Shorthand operators (2081 Baishakh Q3, 2081 Chaitra Q5)',
    ],
    lowerPriorityTopics: [
      'Comma operator edge cases — know basic 1-line definition',
      'Rare bitwise right-shift on negative integers',
    ],
  },
  summary:
    'Covers all C operators (arithmetic, relational, logical, assignment/shorthand, increment/decrement, conditional, bitwise, comma, sizeof), type conversion, and operator precedence/associativity.',
  topics: [
    {
      id: '3.1',
      code: '3.1',
      title: 'Introduction to Operators and Expressions',
      definition:
        'An operator is a symbol that tells the compiler to perform a specific mathematical, relational, or logical action. An expression is a valid combination of operands (variables/constants) and operators that evaluates to a single value.',
      explanation: `Operators are grouped by number of operands:
- **Unary:** 1 operand (\`++a\`, \`-x\`, \`!flag\`, \`sizeof(int)\`)
- **Binary:** 2 operands (\`a + b\`, \`x > y\`, \`a && b\`)
- **Ternary:** 3 operands (\`cond ? expr1 : expr2\`)`,
      importantPoints: [
        'In C, **0** represents **False** and any **non-zero** value (typically `1`) represents **True**.',
        'Every expression returns a value (even assignment `x = 5` evaluates to `5`).',
      ],
    },
    {
      id: '3.2',
      code: '3.2',
      title: 'Arithmetic, Relational and Logical Operators',
      definition:
        'Arithmetic operators perform math (+, -, *, /, %), relational operators compare values (<, <=, >, >=, ==, !=), and logical operators combine true/false conditions (&&, ||, !).',
      explanation: `| Category | Operators | Key Rule |
| :--- | :--- | :--- |
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | \`%\` (modulus) gives remainder and works **only on integers** (\`int\`) |
| **Relational** | \`<\`, \`<=\`, \`>\`, \`>=\`, \`==\`, \`!=\` | Result is always \`1\` (True) or \`0\` (False) |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | Uses short-circuit evaluation; \`&&\` true only if both true |`,
      importantPoints: [
        'Never confuse `=` (assignment) with `==` (equality check): `if (x = 5)` assigns `5` and is always true!',
        'To check a range like 10 ≤ x ≤ 20 in C, write `(x >= 10 && x <= 20)`, NOT `10 <= x <= 20`.',
      ],
    },
    {
      id: '3.3',
      code: '3.3',
      title: 'Assignment, Increment and Decrement Operators',
      definition:
        'Assignment operators (=, +=, -=, *=, /=, %=) store values into variables (shorthand operators combine an arithmetic operation with assignment). Increment (++) and decrement (--) operators add or subtract 1 from a variable.',
      explanation: `### Prefix vs. Postfix (\`++a\` vs. \`a++\`) *(Frequently Asked in ENCT 101)*
- **Prefix (\`++a\`):** Change first, then use the new value in the expression.
- **Postfix (\`a++\`):** Use the current value first, then change \`a\` afterward.

### Shorthand Assignment Operators
\`x += 5\` is shorthand for \`x = x + 5\`. Similarly \`x *= 2\` means \`x = x * 2\`, and \`x %= 3\` means \`x = x % 3\`.`,
      numericalWalkthrough: {
        title: 'Tracing Prefix vs. Postfix Increment',
        formula: 'y = ++a + b++',
        symbols: [
          '`++a`: increments `a` before addition',
          '`b++`: uses old `b` in addition, then increments `b`',
        ],
        exampleProblem: 'If `int a = 5, b = 10;`, find `y`, `a`, and `b` after `y = ++a + b++;`.',
        steps: [
          'Prefix `++a`: `a` becomes `6`, contributes `6` to the sum.',
          'Postfix `b++`: contributes old `b = 10` to the sum, then `b` becomes `11`.',
          '`y = 6 + 10 = 16`.',
        ],
        finalAnswer: '`y = 16`, `a = 6`, `b = 11`.',
      },
      importantPoints: [
        'In standard ISO C, modifying the *same* variable twice in one expression (`a++ + ++a`) is **undefined behavior**—never write it in real programs.',
      ],
    },
    {
      id: '3.4',
      code: '3.4',
      title: 'Conditional, Bitwise and Special Operators',
      definition:
        'The conditional operator (?:) acts as a compact one-line if-else. Bitwise operators (&, |, ^, ~, <<, >>) manipulate individual binary bits of integer operands.',
      explanation: `### 1. Conditional (Ternary) Operator
Syntax: \`condition ? value_if_true : value_if_false;\`
Example: \`max = (a > b) ? a : b;\`

### 2. Bitwise Operators
| Operator | Name | Meaning | Example (\`a=5 (0101)\`, \`b=3 (0011)\`) |
| :---: | :--- | :--- | :--- |
| **\`&\`** | Bitwise AND | \`1\` if both bits are \`1\` | \`5 & 3 = 1\` (\`0001\`) |
| **\`|\`** | Bitwise OR | \`1\` if either bit is \`1\` | \`5 | 3 = 7\` (\`0111\`) |
| **\`^\`** | Bitwise XOR | \`1\` if bits differ | \`5 ^ 3 = 6\` (\`0110\`) |
| **\`~\`** | Bitwise NOT | Flips all bits | \`~x = -(x + 1)\` (2's complement) |
| **\`<<\`** | Left Shift | Multiplies by 2ⁿ | \`5 << 1 = 10\` (\`1010\`) |
| **\`>>\`** | Right Shift | Divides by 2ⁿ | \`5 >> 1 = 2\` (\`0010\`) |`,
      codeExamples: [
        {
          question: 'Write a C program to check whether a number is even or odd using the conditional (?:) operator.',
          concept:
            'If `n % 2 == 0`, the ternary expression selects `"Even"`; otherwise it selects `"Odd"`.',
          program: `#include <stdio.h>

int main() {
    int n;
    printf("Enter an integer: ");
    scanf("%d", &n);

    (n % 2 == 0) ? printf("%d is Even\\n", n) : printf("%d is Odd\\n", n);
    return 0;
}`,
          output: `Enter an integer: 17
17 is Odd`,
          explanation:
            '`(n % 2 == 0)` tests if the remainder is zero. If true, the first `printf` runs; otherwise the second `printf` runs.',
          examTip:
            'Do NOT confuse bitwise `&` / `|` with logical `&&` / `||`: `4 & 2` is `0` while `4 && 2` is `1`!',
        },
      ],
    },
    {
      id: '3.5',
      code: '3.5',
      title: 'Comma Operator and sizeof Operator',
      definition:
        'The comma operator (,) evaluates multiple expressions from left to right and returns the rightmost value. The sizeof operator returns the memory size in bytes of a data type or variable at compile time.',
      syntax: `int x = (a = 3, b = 4, a + b);  // x becomes 7
size_t bytes = sizeof(double);  // 8 bytes`,
      importantPoints: [
        '`sizeof` is a compile-time **operator**, not a library function.',
        'Comma `,` is commonly used in `for` loop headers: `for (i = 0, j = 10; i < j; i++, j--)`.',
      ],
    },
    {
      id: '3.6',
      code: '3.6',
      title: 'Evaluation and Type Conversion in Expressions',
      definition:
        'Expression evaluation follows operator precedence, associativity, and automatic type promotion rules so mixed-type expressions convert narrower types to wider types before computing.',
      explanation: `- **Type Promotion Hierarchy:** \`char / short -> int -> unsigned int -> long -> float -> double\`.
- Example: In \`int a = 5; float b = 2.0; a / b\`, \`a\` is promoted to \`5.0\`, so the result is \`2.5\`.
- When assigning a \`float\` to an \`int\` (\`int k = 7.9;\`), the decimal part is truncated (\`k = 7\`).`,
      importantPoints: [
        'Integer divided by integer (`7 / 2`) always produces an integer (`3`).',
        'Use `(float)a / b` whenever decimal precision is needed.',
      ],
    },
    {
      id: '3.7',
      code: '3.7',
      title: 'Operator Precedence and Associativity',
      definition:
        'Precedence determines which operator runs first when different operators appear together. Associativity determines the direction (left-to-right or right-to-left) when operators have equal precedence.',
      explanation: `### Simplified Precedence Table (Highest to Lowest)
| Priority | Operators | Associativity |
| :---: | :--- | :--- |
| **1 (Highest)** | \`()\`, \`[]\`, \`.\`, \`->\` | Left to Right |
| **2** | Unary: \`++\`, \`--\`, \`!\`, \`~\`, \`(type)\`, \`sizeof\`, \`*\`, \`&\` | **Right to Left** |
| **3** | Multiplicative: \`*\`, \`/\`, \`%\` | Left to Right |
| **4** | Additive: \`+\`, \`-\` | Left to Right |
| **5** | Relational: \`<\`, \`<=\`, \`>\`, \`>=\`, then \`==\`, \`!=\` | Left to Right |
| **6** | Bitwise \`&\`, then \`^\`, then \`|\` | Left to Right |
| **7** | Logical \`&&\`, then \`||\` | Left to Right |
| **8** | Conditional \`?:\` | **Right to Left** |
| **9** | Assignment \`=\`, \`+=\`, \`-=\`, etc. | **Right to Left** |
| **10 (Lowest)** | Comma \`,\` | Left to Right |`,
      numericalWalkthrough: {
        title: 'Step-by-Step Expression Evaluation',
        formula: 'z = 10 + 4 * 3 / 2 > 14 && !0',
        symbols: ['Precedence order here: `!` > `* /` > `+` > `>` > `&&` > `=`'],
        exampleProblem: 'Evaluate `int z = 10 + 4 * 3 / 2 > 14 && !0;`',
        steps: [
          'Unary `!0` evaluates first: `!0` = `1`.',
          '`*` and `/` (equal precedence, Left-to-Right): `4 * 3 = 12`, then `12 / 2 = 6`.',
          'Addition `+`: `10 + 6 = 16`.',
          'Relational `>`: `16 > 14` = `1` (True).',
          'Logical `&&`: `1 && 1` = `1`. Assignment sets `z = 1`.',
        ],
        finalAnswer: '`z = 1`.',
      },
      importantPoints: [
        'Only **Unary**, **Conditional (`?:`)**, and **Assignment (`=`, `+=`)** operators associate Right-to-Left; all other common operators associate Left-to-Right.',
        'When unsure in an exam or program, use parentheses `()` to make order explicit.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch3-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 3 · 3.1 & 3.7 Operator Precedence and Associativity',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 (Q3), 2081 Baishakh CT 101 (Q3), and repeatedly in CT 401 (2082 Baishakh, 2080 Bhadra, 2079 Bhadra, 2072 Kartik).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Chaitra Q3(2+3)',
          'CT 101: 2081 Baishakh Q3(3)',
          'CT 401: 2082 Baishakh Q3a',
          'CT 401: 2080 Bhadra Q2a',
          'CT 401: 2079 Bhadra Q9a',
        ],
        appearancesSummary: 'Verified in 2 New-Course papers & 4+ CT 401 sessions',
      },
      question: 'Define operators and expressions in C. Explain operator precedence and associativity with a step-by-step evaluation example.',
      answerMarkdown: `**Definitions:**
- **Operator:** A symbol that tells the compiler to perform a mathematical, relational, or logical operation (\`+\`, \`*\`, \`&&\`).
- **Expression:** A valid combination of operands and operators that evaluates to a single value (e.g., \`a + b * 2\`).
- **Precedence:** Rules determining **which operator executes first** when operators of different priority appear together (e.g., \`*\` runs before \`+\`).
- **Associativity:** Rules determining the **direction of evaluation** (Left-to-Right or Right-to-Left) when operators share the **same precedence** (e.g., \`*\` and \`/\` run Left-to-Right; \`=\` runs Right-to-Left).

**Example Expression:** \`int x = 10 + 12 / 3 * 2 - 4;\`
1. \`/\` and \`*\` have higher precedence than \`+\` and \`-\`, and associate **Left-to-Right**:
   - \`12 / 3 = 4\` → \`10 + 4 * 2 - 4\`
   - \`4 * 2 = 8\` → \`10 + 8 - 4\`
2. \`+\` and \`-\` have equal precedence and associate **Left-to-Right**:
   - \`10 + 8 = 18\` → \`18 - 4 = 14\`
3. Assignment \`=\` stores \`14\` into \`x\`.`,
    },
    {
      id: 'ch3-b-1',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 3 · 3.3 & 3.4 Increment/Decrement & Ternary Trace',
      importanceReason:
        'Asked as a full 4-mark code-tracing question in 2081 Kartik CT 101 Q3.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Kartik Q3(4)'],
        appearancesSummary: 'Asked in 2081 Kartik CT 101 (4 Marks)',
      },
      question: 'What is the final value of `c`, `d`, `e`, and `f` in the following code?\n```c\nint a = 2, b = 3;\nc = a++ - ++b + ++a;\nd = ++c * b--;\ne = (c > d) ? a : b;\nf = e++;\n```',
      answerMarkdown: `**Important C Standard Note:** In strict ISO C (GCC/Clang), modifying the same variable \`a\` twice in one expression (\`a++ ... ++a\`) is *undefined behavior*. Below is the standard **left-to-right exam trace** expected in IOE marking schemes:

1. **\`c = a++ - ++b + ++a;\`** (Start: \`a = 2, b = 3\`):
   - \`a++\` uses \`2\`, then \`a\` becomes \`3\`.
   - \`++b\` increments \`b\` to \`4\`, uses \`4\`.
   - \`++a\` increments \`a\` from \`3\` to \`4\`, uses \`4\`.
   - \`c = 2 - 4 + 4 = 2\`. *(Now \`a = 4, b = 4, c = 2\`)*
2. **\`d = ++c * b--;\`**:
   - \`++c\` makes \`c = 3\`, uses \`3\`.
   - \`b--\` uses \`4\`, then \`b\` becomes \`3\`.
   - \`d = 3 * 4 = 12\`. *(Now \`a = 4, b = 3, c = 3, d = 12\`)*
3. **\`e = (c > d) ? a : b;\`**:
   - Is \`3 > 12\`? False → selects \`b\`, so \`e = 3\`.
4. **\`f = e++;\`**:
   - Uses current \`e = 3\`, then \`e\` becomes \`4\`. So \`f = 3\`.

**Final Values:** \`c = 3\`, \`d = 12\`, \`e = 4\`, \`f = 3\`.`,
    },
    {
      id: 'ch3-b-2',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'High',
      marks: '2–4 Marks',
      chapterTopic: 'Ch. 3 · 3.3 Prefix vs. Postfix Increment',
      importanceReason:
        'Asked directly in 2082 Kartik ENCT 101 Q3.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q3(1+3)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (4 Marks)',
      },
      question: 'What is an operator in C? Explain the difference between prefix (`++x`) and postfix (`x++`) increment operators with examples.',
      answerMarkdown: `An **operator** is a symbol that instructs the compiler to perform a specific arithmetic, relational, or logical computation on operands.

| Feature | Prefix Increment (\`++x\`) | Postfix Increment (\`x++\`) |
| :--- | :--- | :--- |
| **Order of Action** | Increments \`x\` **first**, then uses the new value | Uses current \`x\` **first**, then increments \`x\` |
| **Example (\`x = 5\`)** | \`y = ++x;\` → \`x = 6, y = 6\` | \`y = x++;\` → \`y = 5, x = 6\` |`,
    },
    {
      id: 'ch3-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: '2 Marks',
      priority: 'High',
      marks: '2 Marks',
      chapterTopic: 'Ch. 3 · 3.3 Shorthand Operators',
      importanceReason:
        'Asked in two New-Course papers: 2081 Chaitra Q5 and 2081 Baishakh Q3.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q5(2)', 'CT 101: 2081 Baishakh Q3(1)'],
        appearancesSummary: 'Verified in 2 New-Course papers',
      },
      question: 'What is a shorthand operator in C? Explain with examples.',
      answerMarkdown: `A **shorthand (compound assignment) operator** combines a binary arithmetic or bitwise operator with assignment (\`=\`) to update a variable concisely: \`var op= expr;\` is equivalent to \`var = var op (expr);\`.

- \`sum += 10;\` ≡ \`sum = sum + 10;\`
- \`x *= 2 + 1;\` ≡ \`x = x * (2 + 1);\`
- \`n /= 10;\` ≡ \`n = n / 10;\``,
    },
    {
      id: 'ch3-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: 'Programming',
      priority: 'Medium',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 3 · 3.4 Conditional (Ternary) Operator',
      importanceReason:
        'Tested in CT 401 (2078 Bhadra Q2a, 2076 Ashwin Q2b, 2073 Chaitra Q3b) and syllabus topic 3.4.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2078 Bhadra Q2a', 'CT 401: 2076 Ashwin Q2b', 'CT 401: 2073 Chaitra Q3b'],
        appearancesSummary: 'Repeated in CT 401; core syllabus 3.4',
      },
      question: 'Write a C program to find the smallest among three integers entered by the user using only the conditional (`?:`) operator.',
      programmingSolution: {
        concept:
          'Nest two ternary operators `cond ? expr1 : expr2` to compare `a`, `b`, and `c` without an `if-else` block.',
        program: `#include <stdio.h>

int main() {
    int a, b, c, min;
    printf("Enter three integers: ");
    scanf("%d %d %d", &a, &b, &c);

    min = (a < b) ? ((a < c) ? a : c) : ((b < c) ? b : c);
    printf("Smallest = %d\\n", min);
    return 0;
}`,
        output: `Enter three integers: 18 7 25
Smallest = 7`,
        explanation:
          'If `a < b` is true, it compares `a` with `c`; otherwise it compares `b` with `c`. The smaller value is assigned to `min`.',
        examTip:
          'Keep parentheses around the inner ternary `(a < c) ? a : c` so the nested logic is easy for the examiner to read.',
      },
    },
    {
      id: 'ch3-d-1',
      tier: 'D. Additional Practice Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 3 · 3.4 Bitwise vs. Logical Operators',
      importanceReason:
        'Tests binary bit-level evaluation prescribed in topic 3.4 to prevent confusing `&` with `&&`.',
      question: 'If `int a = 6, b = 3;`, evaluate `a & b`, `a | b`, `a << 1`, and `a && b`.',
      answerMarkdown: `In 4-bit binary: \`6 = 0110\`, \`3 = 0011\`.
- \`a & b\` (bitwise AND) = \`0010\` = **2**
- \`a | b\` (bitwise OR) = \`0111\` = **7**
- \`a << 1\` (left shift by 1) = \`1100\` = **12**
- \`a && b\` (logical AND) = **1** (both non-zero/true)`,
    },
  ],
};
