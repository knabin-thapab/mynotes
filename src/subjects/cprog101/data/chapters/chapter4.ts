import { TextbookChapter } from '../../types/textbook';

export const chapter4: TextbookChapter = {
  id: 'chapter-4',
  number: 4,
  title: 'Input and Output',
  hours: 3,
  priority: 'Medium',
  priorityRationale:
    '3 of 45 lecture hours (with Lab 2); appeared in 5/5 (100%) ENCT 101 papers (3–4 marks each), testing formatted vs. unformatted I/O and printf() control-string output tracing.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '22 / 30 papers (73%)',
    typicalMarks: '3–4 Marks (ENCT 101)',
    repeatedTopics: [
      'Formatted vs. unformatted I/O functions',
      'printf() control string (flags, field width, precision) output tracing',
      'getchar() / putchar() and gets() / puts() behavior',
      'Why & is not used in scanf("%s", str) and why gets() cannot read numeric data directly',
    ],
    prepareFirst: [
      'printf() flags/width/precision tracing: %08.2f, %-9.5f (2081 Kartik Q4, 2081 Chaitra Q3, 2081 Baishakh Q4)',
      'Formatted vs. unformatted I/O table (2082 Chaitra Q4, CT 401 2082 Baishakh Q4, 2078 Bhadra Q3)',
      'getchar() & putchar() usage + gets() limitation for numbers (2082 Kartik Q4, 2081 Kartik Q4)',
    ],
    lowerPriorityTopics: [
      'Non-standard Turbo C getch() / getche() — know 1-line difference from getchar(), prefer standard C',
    ],
  },
  summary:
    'Covers formatted I/O (printf, scanf, control strings, flags, field width, precision) and unformatted character/string I/O (getchar, putchar, gets, puts, fgets).',
  topics: [
    {
      id: '4.1',
      code: '4.1',
      title: 'Introduction to Data I/O in C',
      definition:
        'Input/Output (I/O) in C uses standard library functions in `<stdio.h>` to read data from standard input (`stdin`, keyboard) and display results to standard output (`stdout`, screen).',
      explanation: `C classifies console I/O into two types:
| Type | Meaning | Functions |
| :--- | :--- | :--- |
| **Formatted I/O** | Uses format specifiers (\`%d\`, \`%f\`, \`%s\`) to control exact layout and data types | \`printf()\`, \`scanf()\` |
| **Unformatted I/O** | Reads/writes raw characters or strings directly without format specifiers | \`getchar()\`, \`putchar()\`, \`fgets()\`, \`puts()\` |`,
      importantPoints: [
        'C has no built-in keywords for input or output—every I/O operation is a function call from `<stdio.h>`.',
        'Unformatted functions are faster and simpler for pure character/string I/O.',
      ],
    },
    {
      id: '4.2.1',
      code: '4.2.1',
      title: 'Unformatted Character I/O',
      definition:
        'Unformatted character I/O functions read or print a single character at a time without conversion specifiers, using `getchar()` and `putchar()` in standard C (or `getch()` / `getche()` in legacy Turbo C).',
      explanation: `| Function | Header | Echoes on Screen? | Waits for Enter? |
| :--- | :---: | :---: | :---: |
| \`getchar()\` | \`<stdio.h>\` | Yes | Yes |
| \`putchar(ch)\` | \`<stdio.h>\` | Prints \`ch\` | — |
| \`getch()\` *(non-standard)* | \`<conio.h>\` | No | No |
| \`getche()\` *(non-standard)* | \`<conio.h>\` | Yes | No |`,
      codeExamples: [
        {
          question: 'Write a C program to read a single character using `getchar()` and display it with `putchar()`.',
          concept:
            '`getchar()` returns the character read (as an `int` ASCII value) after Enter is pressed, and `putchar(ch)` displays that character.',
          program: `#include <stdio.h>

int main() {
    int ch;
    printf("Enter a character: ");
    ch = getchar();

    printf("You entered: ");
    putchar(ch);
    putchar('\\n');
    return 0;
}`,
          output: `Enter a character: K
You entered: K`,
          explanation:
            '`ch` is declared as `int` so it can safely store any character as well as `EOF` (`-1`). `putchar()` outputs one character at a time.',
          examTip:
            'In IOE exams, clearly distinguish **`getchar()`** (waits for Enter, `<stdio.h>`) from **`getch()`** (does NOT wait for Enter and hides input, `<conio.h>`).',
        },
      ],
    },
    {
      id: '4.2.2',
      code: '4.2.2',
      title: 'Unformatted String I/O',
      definition:
        'Unformatted string I/O functions read and print an entire line of characters (including spaces) at once, using `fgets()` / `gets()` for input and `puts()` for output.',
      explanation: `- **\`gets(str)\`:** Legacy function that reads a full line of characters into a \`char\` array until Enter. **Cannot** read numeric (\`int\`/\`float\`) variables directly—it always stores ASCII text, and is unsafe against buffer overflow (removed in C11).
- **\`fgets(str, size, stdin)\`:** Safe modern replacement that limits input to \`size - 1\` characters.
- **\`puts(str)\`:** Prints the string and automatically adds a newline (\`\\n\`) at the end.`,
      importantPoints: [
        '`scanf("%s", str)` stops reading at the first space, whereas `gets()` / `fgets()` reads spaces too.',
        '`puts()` automatically prints a newline; `printf("%s", str)` does not.',
      ],
    },
    {
      id: '4.3.1',
      code: '4.3.1',
      title: 'Control String (Flags, Field Width, Precision, and Specifier)',
      definition:
        'A format specifier (control string) inside `printf()` or `scanf()` defines how binary data in memory is formatted into human-readable text or parsed from keyboard input.',
      explanation: `### General Format in \`printf()\`
\`%[flags][width][.precision]specifier\`

| Part | Purpose | Example | Output |
| :--- | :--- | :--- | :--- |
| **Specifier** | Data type (\`%d\`, \`%f\`, \`%lf\`, \`%c\`, \`%s\`, \`%x\`) | \`printf("%d", 42)\` | \`42\` |
| **Field Width** | Minimum columns reserved (right-aligned by default) | \`printf("%5d", 42)\` | \`   42\` |
| **Left Align (\`-\`)** | Flag to left-justify inside field width | \`printf("%-5d", 42)\` | \`42   \` |
| **Zero Pad (\`0\`)** | Flag to pad leading spaces with zeros | \`printf("%05d", 42)\` | \`00042\` |
| **Precision (\`.p\`)** | Decimal places for floats; max chars for strings | \`printf("%.2f", 3.146)\` | \`3.15\` |`,
      numericalWalkthrough: {
        title: 'Tracing Formatted Output Width and Precision',
        formula: '%w.pf   and   %w.ps',
        symbols: [
          '`w`: total minimum character width (spaces added on left unless `-` flag is used)',
          '`p`: digits after decimal point (for `%f`) or max characters printed (for `%s`)',
        ],
        exampleProblem: 'Predict the output of `printf("|%7.2f|%-6.3s|", 12.3456, "Nepal");`',
        steps: [
          '`%7.2f` rounds `12.3456` to `12.35` (5 chars) and pads 2 spaces on the left: `  12.35`.',
          '`%-6.3s` takes the first 3 chars `"Nep"` and pads 3 spaces on the right: `Nep   `.',
        ],
        finalAnswer: '`|  12.35|Nep   |`',
      },
      importantPoints: [
        'For `double`: `printf()` accepts `%f` or `%lf`, whereas `scanf()` **requires `%lf`** (using `%f` in `scanf` for `double` gives garbage!).',
      ],
    },
    {
      id: '4.3.2',
      code: '4.3.2',
      title: 'Formatted I/O (scanf() and printf())',
      definition:
        '`printf()` writes formatted output to the screen, while `scanf()` reads formatted input from the keyboard and stores values at the memory addresses given by `&`.',
      syntax: `printf("format string", var1, var2);
scanf("format string", &var1, &var2);   // & = address-of operator`,
      codeExamples: [
        {
          question: 'Write a C program to read a student’s roll number, section character, and percentage marks, and print them neatly formatted.',
          concept:
            'Uses `scanf()` with `&` for scalar variables and a leading space before `%c` (`" %c"`) to skip any leftover newline (`\\n`) in the input buffer.',
          program: `#include <stdio.h>

int main() {
    int roll;
    char section;
    float marks;

    printf("Enter roll, section, and marks: ");
    scanf("%d %c %f", &roll, &section, &marks);

    printf("Roll: %03d | Section: %c | Marks: %.2f%%\\n", roll, section, marks);
    return 0;
}`,
          output: `Enter roll, section, and marks: 7 B 86.456
Roll: 007 | Section: B | Marks: 86.46%`,
          explanation:
            '1. `" %c"` (space before `%c`) skips whitespace and the Enter key pressed after `%d`.\n2. `%03d` prints `7` as `007`, `%.2f` rounds marks to 2 decimals, and `%%` prints a literal `%` sign.',
          examTip:
            'Always pass `&variable` to `scanf()` for `int`, `float`, `double`, and `char`, EXCEPT strings (`char name[30]`), because an array name already represents its starting address (`scanf("%s", name)`).',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'ch4-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 4 · 4.1–4.3 Formatted vs. Unformatted I/O',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 Q4 and repeatedly in CT 401 (2082 Baishakh, 2078 Bhadra, 2076 Ashwin, 2072 Kartik).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Chaitra Q4(4)',
          'CT 401: 2082 Baishakh Q4',
          'CT 401: 2078 Bhadra Q3',
          'CT 401: 2076 Ashwin Q2a',
        ],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 & 4+ CT 401 sessions',
      },
      question: 'Write the differences between formatted and unformatted I/O functions in C-programming with examples.',
      answerMarkdown: `| Basis | Formatted I/O | Unformatted I/O |
| :--- | :--- | :--- |
| **Control String** | Uses format specifiers (\`%d\`, \`%f\`, \`%c\`, \`%s\`) | No format specifiers used |
| **Data Types** | Works with all basic types (\`int\`, \`float\`, \`char\`, strings) | Works only with **characters and strings** |
| **Layout Control** | Supports field width, alignment, and decimal precision | Prints raw characters/strings directly |
| **Speed** | Slightly slower (parsing/formatting overhead) | Faster and simpler |
| **Functions** | \`printf()\`, \`scanf()\`, \`fprintf()\`, \`fscanf()\` | \`getchar()\`, \`putchar()\`, \`fgets()\`, \`puts()\` |`,
    },
    {
      id: 'ch4-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 4 · 4.3.1 Control String (Flags, Width & Precision)',
      importanceReason:
        'Tested in 3 New-Course papers (2081 Chaitra Q3, 2081 Kartik Q4, 2081 Baishakh Q4) plus CT 401 (2080 Bhadra, 2079 Bhadra, 2078 Bhadra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2081 Chaitra Q3(4)',
          'CT 101: 2081 Kartik Q4(2)',
          'CT 101: 2081 Baishakh Q4(3)',
          'CT 401: 2080 Bhadra Q2b',
        ],
        appearancesSummary: 'Verified in 3 New-Course papers & CT 401',
      },
      question: 'Explain `flags` and `precision` in `printf()` control strings. Write the exact output and explanation of:\n```c\nfloat f = 12.8763;\nprintf("%08.2f", f);\nprintf("\\n%-9.5f", f);\n```',
      answerMarkdown: `**Control String Syntax:** \`%[flags][width][.precision]specifier\`
- **Flags:** Modify alignment or padding: \`-\` (left-align), \`0\` (zero-pad leading space), \`+\` (always show \`+\` or \`-\` sign).
- **Precision (\`.p\`):** For \`%f\`, sets the exact number of digits after the decimal point (rounds automatically); for \`%s\`, sets maximum characters printed.

**Output of the Given Code:**
\`\`\`text
00012.88
12.87630 
\`\`\`

**Explanation:**
1. **\`"%08.2f"\`:** Rounds \`12.8763\` to 2 decimal places (\`12.88\`, which is 5 characters). Total width is \`8\`, and flag \`0\` pads 3 leading zeros on the left → \`00012.88\`.
2. **\`"\\n%-9.5f"\`:** Prints a newline, then formats \`12.8763\` with 5 decimal places (\`12.87630\`, which is 8 characters). Total width is \`9\`, and flag \`-\` left-aligns it with 1 trailing space on the right.`,
    },
    {
      id: 'ch4-b-1',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 4 · 4.2.2 gets() Limitation with Numeric Data',
      importanceReason:
        'Asked directly in 2082 Kartik ENCT 101 Q4.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q4(2)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (2 Marks)',
      },
      question: 'Can we use the `gets()` function to input numeric data? Explain.',
      answerMarkdown: `**No, not directly.**
- \`gets(str)\` is an unformatted **string** input function—it reads characters from the keyboard and stores them as an ASCII character array (\`char[]\`) terminated by \`'\\0'\`.
- It cannot store values directly into \`int\` or \`float\` variables. (If a user types \`"123"\` into \`gets(str)\`, it is stored as text characters \`'1','2','3'\`, which would require explicit conversion like \`atoi(str)\` before arithmetic.)`,
    },
    {
      id: 'ch4-b-2',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 4 · 4.2.1 getchar() and putchar()',
      importanceReason:
        'Asked in 2081 Kartik CT 101 Q4 and CT 401 (2083 Baishakh, 2075 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['CT 101: 2081 Kartik Q4(2)', 'CT 401: 2083 Baishakh Q2b', 'CT 401: 2075 Chaitra Q2b'],
        appearancesSummary: 'Verified in 2081 Kartik CT 101 & CT 401',
      },
      question: 'What is the use of `getchar()` and `putchar()` functions in C? Write their syntax.',
      answerMarkdown: `- **\`getchar()\`:** Reads a single character from standard input (\`stdin\`) after pressing Enter and returns its ASCII value as an \`int\`.
  - *Syntax:* \`int ch = getchar();\`
- **\`putchar()\`:** Prints a single character to standard output (\`stdout\`).
  - *Syntax:* \`putchar(ch);\``,
    },
    {
      id: 'ch4-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 4 · 4.3.2 scanf() Address Rule & Space Handling',
      importanceReason:
        'Verified in CT 401 (2069 Ashad Q2) and directly prevents the #1 beginner scanf bug.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2069 Ashad Q2'],
        appearancesSummary: 'Verified in CT 401 2069 Ashad; key Lab 2 rule',
      },
      question: 'In `scanf("%s", str);`, why is `&` not used, and can it read a string containing spaces?',
      answerMarkdown: `1. **Why no \`&\`:** \`scanf()\` requires a memory address. For a string \`char str[50];\`, the array name \`str\` already evaluates to the base address of \`&str[0]\`.
2. **Can it read spaces?** **No.** \`%s\` stops reading at the first whitespace (space, tab, or newline). To read spaces, use \`fgets(str, sizeof(str), stdin);\` or \`scanf(" %[^\\n]", str);\`.`,
    },
  ],
};
