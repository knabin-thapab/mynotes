import { TextbookChapter } from '../../types/textbook';

export const chapter7: TextbookChapter = {
  id: 'chapter-7',
  number: 7,
  title: 'User-defined Functions',
  hours: 6,
  priority: 'Very High',
  priorityRationale:
    '6 of 45 lecture hours + Lab 8; appeared in 5/5 (100%) ENCT 101 papers (5–10 marks/paper) and 30/30 CT 401 papers, consistently testing recursion, storage classes, scope rules, and UDF design.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '30 / 30 papers (100%)',
    typicalMarks: '5–10 Marks per paper (ENCT 101)',
    repeatedTopics: [
      'Recursive functions: GCD/HCF & LCM, Nth Fibonacci, x^y without pow(), Factorial',
      'Storage classes (auto, register, static, extern) & static variable output tracing',
      'Iteration vs. Recursion comparison',
      'Function prototype necessity, actual vs. formal parameters, 4 function categories',
      'Call by Value vs. Call by Reference (swap / passing arrays)',
    ],
    prepareFirst: [
      'Recursive GCD(x, y) and LCM (2082 Chaitra Q8, 2081 Baishakh Q7b)',
      'Recursive Nth Fibonacci term (2082 Kartik Q6, CT 401 2082 Baishakh Q6b, 2081 Bhadra Q7)',
      'Storage classes (register/static/scope rules) & static main() recursion trace (2082 Chaitra Q8, 2081 Chaitra Q8, 2081 Kartik Q7b, 2081 Baishakh Q7b)',
      'Iteration vs. Recursion (2082 Chaitra Q5a, CT 401 2076 Ashwin Q4b)',
    ],
    lowerPriorityTopics: [
      'Category-4 (no arg, return) vs Category-2 syntax memorization — easy once you understand the 4 combinations',
    ],
  },
  summary:
    'Covers functions, advantages, prototype/definition/parameters, storage classes (auto, register, static, extern), scope rules, 4 function categories, recursion, call by value/reference, and passing arrays/strings.',
  topics: [
    {
      id: '7.1',
      code: '7.1',
      title: 'Introduction to Function',
      definition:
        'A function is a self-contained block of code designed to perform a specific task. C supports **library functions** (predefined like `printf()`, `sqrt()`) and **user-defined functions** (written by the programmer).',
      importantPoints: [
        'Every C program has at least one function: `main()`.',
        'A function runs only when it is called.',
      ],
    },
    {
      id: '7.2',
      code: '7.2',
      title: 'Advantages of Function',
      definition:
        'Functions break a large program into small, reusable, modular subprograms, making code easier to write, test, and maintain.',
      importantPoints: [
        '**Reusability:** Write once and call many times without duplicating code.',
        '**Modularity:** Large problems divide cleanly into independent tasks.',
        '**Easier Debugging:** Errors are isolated inside small individual functions.',
        '**Teamwork:** Different engineers can write and test separate functions.',
      ],
    },
    {
      id: '7.3.1',
      code: '7.3.1',
      title: 'Elements of User-Defined Function: Function Definition',
      definition:
        'The function definition contains the actual body of the function—its return type, name, parameter list, and statements inside `{ ... }`.',
      syntax: `return_type function_name(parameter_list) {
    // body statements
    return value;
}`,
    },
    {
      id: '7.3.2',
      code: '7.3.2',
      title: 'Elements of User-Defined Function: Function Prototype',
      definition:
        'A function prototype (declaration) informs the compiler before `main()` about the function’s name, return type, and parameter types.',
      syntax: `int add(int a, int b);  // Prototype ends with semicolon ;`,
      importantPoints: [
        'If a user-defined function is written *below* `main()`, its prototype must appear *above* `main()`.',
        'Without a prototype, the compiler cannot check argument count or data type mismatches at the call site.',
      ],
    },
    {
      id: '7.3.3',
      code: '7.3.3',
      title: 'Elements of User-Defined Function: Function Parameters',
      definition:
        'Parameters act as communication channels passing input data into a function.',
      explanation: `| Parameter Type | Where It Appears | Example |
| :--- | :--- | :--- |
| **Actual Parameters (Arguments)** | Inside the function **call** in caller | \`sum = add(x, y);\` |
| **Formal Parameters** | Inside the function **header/definition** | \`int add(int a, int b)\` |`,
      importantPoints: [
        'Number, order, and data types of actual arguments must match formal parameters.',
      ],
    },
    {
      id: '7.4',
      code: '7.4',
      title: 'Storage Class',
      definition:
        'A storage class defines four attributes of a variable: where it is stored (RAM vs CPU register), its default initial value, its scope (visibility), and its lifetime.',
      explanation: `| Storage Class | Keyword | Storage | Default Initial Value | Scope | Lifetime |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Automatic** | \`auto\` | RAM (Stack) | **Garbage** | Local to block | Until block ends |
| **Register** | \`register\` | CPU Register | **Garbage** | Local to block | Until block ends |
| **Static** | \`static\` | RAM (Data) | **0** | Local (or file) | **Entire program** |
| **External** | \`extern\` | RAM (Data) | **0** | Global (all files) | **Entire program** |`,
      importantPoints: [
        'A `static` local variable remembers its value across multiple function calls because it is initialized only once.',
        'A `register` variable requests fast CPU register storage (often used for loop counters) and cannot have its address taken with `&`.',
      ],
    },
    {
      id: '7.5',
      code: '7.5',
      title: 'Scope Rules',
      definition:
        'Scope defines the region of a program where a variable is accessible: **Local variables** (declared inside a function/block) are visible only inside it, while **Global variables** (declared outside all functions) are visible throughout the file.',
      importantPoints: [
        'If a local and global variable share the same name inside a function, the **local variable shadows (takes priority over)** the global variable.',
        'A `static` global variable has **file scope** (visible only inside that `.c` file).',
      ],
    },
    {
      id: '7.6.1',
      code: '7.6.1',
      title: 'Category 1: Functions with No Arguments and No Return Values',
      definition:
        'Neither receives parameters from the caller nor returns any value (`void func(void)`).',
      syntax: `void greet(void) {
    printf("Welcome to C!\\n");
}`,
    },
    {
      id: '7.6.2',
      code: '7.6.2',
      title: 'Category 2: Functions with Arguments and No Return Values',
      definition:
        'Receives data via parameters from the caller and processes/prints it directly without returning a value (`void func(int x)`).',
      syntax: `void printSquare(int n) {
    printf("Square = %d\\n", n * n);
}`,
    },
    {
      id: '7.6.3',
      code: '7.6.3',
      title: 'Category 3: Functions with Arguments and Return Values',
      definition:
        'Receives arguments, computes a result, and sends it back using `return`—the cleanest and most reusable design.',
      syntax: `int multiply(int a, int b) {
    return a * b;
}`,
    },
    {
      id: '7.6.4',
      code: '7.6.4',
      title: 'Category 4: Functions with No Arguments and Return Values',
      definition:
        'Takes no arguments (often reads input internally) and sends back a value to the caller (`int func(void)`).',
      syntax: `int readPositive(void) {
    int n;
    scanf("%d", &n);
    return n;
}`,
    },
    {
      id: '7.7',
      code: '7.7',
      title: 'Recursive Functions',
      definition:
        'Recursion is a technique where a function calls itself directly or indirectly until a terminating **base case** is reached.',
      numericalWalkthrough: {
        title: 'Recursion Trace: Factorial of 4 (`fact(4)`)',
        formula: 'n! = 1              (if n = 0 or 1)\nn! = n × (n - 1)!   (if n > 1)',
        symbols: [
          '`n == 0 || n == 1`: Base case that stops recursion',
          '`n * fact(n - 1)`: Recursive step reducing problem size',
        ],
        exampleProblem: 'Trace `fact(4)` step by step.',
        steps: [
          '`fact(4)` = `4 * fact(3)`',
          '`fact(3)` = `3 * fact(2)`',
          '`fact(2)` = `2 * fact(1)`',
          '`fact(1)` hits base case and returns `1`.',
          'Unwinding: `2 * 1 = 2` -> `3 * 2 = 6` -> `4 * 6 = 24`.',
        ],
        finalAnswer: '`24`.',
      },
      importantPoints: [
        'Always write the **Base Case** at the very top of any recursive function to prevent stack overflow.',
      ],
    },
    {
      id: '7.8',
      code: '7.8',
      title: 'Function Call by Value and Reference',
      definition:
        'In **Call by Value**, copies of actual arguments are passed so changes inside the function do not affect the caller’s variables. In **Call by Reference**, memory addresses (`&`) are passed to pointers (`*`) so changes modify the original variables.',
      explanation: `| Feature | Call by Value | Call by Reference (Address) |
| :--- | :--- | :--- |
| **What is Passed** | Copy of variable value | Memory address (\`&var\`) |
| **Formal Parameter** | Normal variable (\`int x\`) | Pointer (\`int *x\`) |
| **Original Modified?** | **No** | **Yes** |`,
    },
    {
      id: '7.9',
      code: '7.9',
      title: 'Passing Array and String to Function',
      definition:
        'When an array or string is passed to a function in C, its base address is automatically passed (by reference), so the function can read or modify the original array elements.',
      syntax: `void display(int arr[], int n);   // or void display(int *arr, int n);
void countVowels(char str[]);     // String needs no size parameter (stops at '\\0')`,
      importantPoints: [
        'Always pass array size `n` separately for numeric arrays because `sizeof(arr)` inside the function gives only the pointer size, not the full array size.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch7-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 7 · 7.7 Recursive GCD (HCF) and LCM',
      importanceReason:
        'Asked in two recent New-Course papers: 2082 Chaitra ENCT 101 Q8 (GCD + LCM) and 2081 Baishakh CT 101 Q7b (HCF).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Q8(4)', 'CT 101: 2081 Baishakh Q7b(4)'],
        appearancesSummary: 'Verified in 2 New-Course papers (2082 Chaitra & 2081 Baishakh)',
      },
      question: 'Write a C program to find the Greatest Common Divisor (GCD / HCF) of two positive integers `x` and `y` (`x > y`) using a recursive function, and use it to compute their LCM.',
      programmingSolution: {
        concept:
          'Using Euclid’s algorithm: `gcd(a, b) = a` if `b == 0`, otherwise `gcd(b, a % b)`. Then `lcm = (x * y) / g`.',
        program: `#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0)
        return a;
    return gcd(b, a % b);
}

int main() {
    int x, y, g, lcm;
    printf("Enter two positive integers (x > y): ");
    scanf("%d %d", &x, &y);

    g = gcd(x, y);
    lcm = (x * y) / g;

    printf("GCD = %d\\n", g);
    printf("LCM = %d\\n", lcm);
    return 0;
}`,
        output: `Enter two positive integers (x > y): 36 24
GCD = 12
LCM = 72`,
        explanation:
          '`gcd(36, 24)` → `gcd(24, 12)` → `gcd(12, 0)` → returns `12`. Then `lcm = (36 × 24) / 12 = 72`.',
        examTip:
          'Even if a user enters `x < y` (like `24, 36`), `gcd(24, 36)` calls `gcd(36, 24)` on the very first step—Euclid’s formula handles both orders automatically!',
      },
    },
    {
      id: 'ch7-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–6 Marks',
      chapterTopic: 'Ch. 7 · 7.7 Recursive Nth Fibonacci Term / Series',
      importanceReason:
        'Asked in 2082 Kartik ENCT 101 Q6 and repeatedly in CT 401 (2082 Baishakh Q6b, 2081 Bhadra Q7).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q6(1+4)',
          'CT 401: 2082 Baishakh Q6b',
          'CT 401: 2081 Bhadra Q7',
        ],
        appearancesSummary: 'Verified in 2082 Kartik ENCT 101 & CT 401',
      },
      question: 'What is the necessity of function prototyping? Write a C program to find the N-th term of a Fibonacci series using recursion.',
      programmingSolution: {
        concept:
          '**Function Prototype Necessity:** Declares the function’s return type and parameter types before `main()` so the compiler can validate calls to functions defined later. For Fibonacci (`0, 1, 1, 2, 3, ...`), `fib(1)=0`, `fib(2)=1`, and `fib(n) = fib(n-1) + fib(n-2)`.',
        program: `#include <stdio.h>

int fib(int n);   // Function prototype

int main() {
    int n;
    printf("Enter N (1-based term position): ");
    scanf("%d", &n);

    printf("Term %d = %d\\n", n, fib(n));
    return 0;
}

int fib(int n) {
    if (n <= 1) return 0;
    if (n == 2) return 1;
    return fib(n - 1) + fib(n - 2);
}`,
        output: `Enter N (1-based term position): 7
Term 7 = 8`,
        explanation:
          'With 1-based terms (`0, 1, 1, 2, 3, 5, 8`), `fib(1) = 0`, `fib(2) = 1`, and `fib(7) = 8`. (If 0-indexed `fib(0)=0, fib(1)=1`, `fib(6)=8`.)',
        examTip:
          'State whether your base cases treat `0` as the 1st term (`n == 1 -> 0`) or 0th term (`n == 0 -> 0`) so there is zero ambiguity.',
      },
    },
    {
      id: 'ch7-a-3',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '3–5 Marks',
      chapterTopic: 'Ch. 7 · 7.4 & 7.5 Storage Classes, Scope Rules & static Trace',
      importanceReason:
        'Tested in 4 out of 5 ENCT 101 papers: 2082 Chaitra Q8 (storage classes & scope), 2081 Chaitra Q8 (static main() trace), 2081 Kartik Q7b (register), and 2081 Baishakh Q7b (register).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: [
          'ENCT 101: 2082 Chaitra Q8(3)',
          'ENCT 101: 2081 Chaitra Q8(2)',
          'CT 101: 2081 Kartik Q7b(1)',
          'CT 101: 2081 Baishakh Q7b(1)',
        ],
        appearancesSummary: 'Verified in 4/5 New-Course papers',
      },
      question: 'Discuss storage classes and scope rules in C. Also trace the output of the following code using the concept of `static` storage class:\n```c\n#include <stdio.h>\nint main() {\n    static int a = 5;\n    printf("Value of a is: %d\\n", a);\n    a = a + 10;\n    if (a < 20)\n        main();\n    return 0;\n}\n```',
      answerMarkdown: `**Storage Classes in C** define a variable's memory location, default value, scope, and lifetime:
| Keyword | Storage | Default Value | Scope | Lifetime |
| :--- | :---: | :---: | :--- | :--- |
| **\`auto\`** | Stack RAM | Garbage | Local to block | Until block ends |
| **\`register\`** | CPU Register | Garbage | Local to block | Until block ends |
| **\`static\`** | Data RAM | \`0\` | Local (or file if global) | **Entire program** |
| **\`extern\`** | Data RAM | \`0\` | Global (multi-file) | **Entire program** |

**Scope Rules:**
- **Block/Local Scope:** Declared inside \`{ }\` or a function; accessible only there (shadows global variables of the same name).
- **File/Global Scope:** Declared outside all functions; accessible to all functions below it in the file.

**Output of the Code:**
\`\`\`text
Value of a is: 5
Value of a is: 15
\`\`\`
**Why:** \`static int a = 5;\` is initialized **only once** and persists across recursive calls to \`main()\`. Call 1 prints \`5\` and updates \`a = 15\` (\`15 < 20\` is true → calls \`main()\`). Call 2 prints \`15\` and updates \`a = 25\` (\`25 < 20\` is false → terminates).`,
    },
    {
      id: 'ch7-a-4',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 7 · 7.7 Iteration vs. Recursion',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 Q5a and CT 401 (2076 Ashwin Q4b, 2067 Ashwin Q4).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['ENCT 101: 2082 Chaitra Q5a(4)', 'CT 401: 2076 Ashwin Q4b', 'CT 401: 2067 Ashwin Q4'],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 & CT 401',
      },
      question: 'Compare iteration and recursion. Which one is more efficient and why?',
      answerMarkdown: `| Basis | Iteration (\`for\`, \`while\`) | Recursion (Self-calling function) |
| :--- | :--- | :--- |
| **Mechanism** | Repeats block using loop condition | Function calls itself until base case |
| **Termination** | Loop condition becomes false | Base case returns without recursing |
| **Memory Usage** | **Low** (constant stack space) | **High** (new stack frame per call) |
| **Execution Speed** | **Faster** (no function-call overhead) | Slower (call/return overhead) |
| **Failure Risk** | Infinite loop (CPU hangs) | **Stack overflow** crash |

**Which is More Efficient and Why?**
**Iteration is more efficient** in both **time** and **memory** because it executes within a single function frame without pushing return addresses and local variables onto the call stack on every step (recursion is mainly preferred when code clarity for trees/divide-and-conquer matters).`,
    },
    {
      id: 'ch7-a-5',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 7 · 7.7 Recursive Power x^y Without pow()',
      importanceReason:
        'Asked in 2081 Kartik CT 101 Q7b and CT 401 (2081 Baishakh Q4, 2069 Chaitra Q4a).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['CT 101: 2081 Kartik Q7b(4)', 'CT 401: 2081 Baishakh Q4', 'CT 401: 2069 Chaitra Q4a'],
        appearancesSummary: 'Verified in 2081 Kartik CT 101 & 2 CT 401 papers',
      },
      question: 'Write a C program to evaluate xʸ using recursion and WITHOUT using `pow()`, where `x` and `y` are positive integers.',
      programmingSolution: {
        concept: 'Base case: `x⁰ = 1`. Recursive step: `xʸ = x × x^(y - 1)`.',
        program: `#include <stdio.h>

long power(int x, int y) {
    if (y == 0)
        return 1;
    return x * power(x, y - 1);
}

int main() {
    int x, y;
    printf("Enter base x and exponent y: ");
    scanf("%d %d", &x, &y);

    printf("%d^%d = %ld\\n", x, y, power(x, y));
    return 0;
}`,
        output: `Enter base x and exponent y: 2 5
2^5 = 32`,
        explanation: '`power(2, 5)` evaluates `2 * power(2, 4)` ... down to `power(2, 0) = 1`, multiplying back up to `32`.',
        examTip: 'Use `long` return type so powers like `3^12` do not overflow 16-bit `int`.',
      },
    },
    {
      id: 'ch7-b-1',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 7 · 7.6.3 UDF Reverse of Number (Arguments & Return Value)',
      importanceReason:
        'Asked in two New-Course papers: 2081 Chaitra Q8 (`FindRev()`) and 2081 Baishakh Q7a.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q8(4)', 'CT 101: 2081 Baishakh Q7a(4)'],
        appearancesSummary: 'Verified in 2 New-Course papers',
      },
      question: 'Write a C program that reads an integer `N` in `main()`, computes its reverse in a user-defined function `FindRev(int n)` (with arguments and return value), and displays the reversed number from `main()`.',
      programmingSolution: {
        concept: 'Pass `N` by value to `int FindRev(int n)`, extract digits with `n % 10`, build `rev`, and `return rev;` back to `main()`.',
        program: `#include <stdio.h>

int FindRev(int n) {
    int rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return rev;
}

int main() {
    int N, reversed;
    printf("Enter an integer N: ");
    scanf("%d", &N);

    reversed = FindRev(N);
    printf("Reverse of %d = %d\\n", N, reversed);
    return 0;
}`,
        output: `Enter an integer N: 4582
Reverse of 4582 = 2854`,
        explanation: 'All input and printing happen in `main()`, while `FindRev` cleanly performs only the reversal calculation.',
        examTip: 'Never print the result inside `FindRev()` when the prompt explicitly says "display the reverse from `main()`".',
      },
    },
    {
      id: 'ch7-b-2',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 7 · 7.6.4 Happy Number (Return Type, No Arguments)',
      importanceReason:
        'Asked directly in 2081 Kartik CT 101 Q7a testing Category 4 function (`int func(void)`).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Kartik Q7a(4)'],
        appearancesSummary: 'Asked in 2081 Kartik CT 101 (4 Marks)',
      },
      question: 'Write a C program to check whether a number entered by the user is a Happy Number using a function with **return type and no arguments** (`int isHappy(void)`). *(Hint: 203 -> 2²+0²+3² = 13 -> 1²+3² = 10 -> 1²+0² = 1.)*',
      programmingSolution: {
        concept:
          'A function with no arguments and a return value reads `n` inside the function, repeatedly replaces `n` with the sum of squares of its digits until `n == 1` (happy) or `n == 4` (unhappy cycle), and returns `1` or `0`.',
        program: `#include <stdio.h>

int isHappy(void) {
    int n, sum, d;
    printf("Enter a positive number: ");
    scanf("%d", &n);

    while (n != 1 && n != 4) {
        sum = 0;
        while (n > 0) {
            d = n % 10;
            sum += d * d;
            n /= 10;
        }
        n = sum;
    }
    return (n == 1);
}

int main() {
    if (isHappy())
        printf("Happy Number!\\n");
    else
        printf("NOT a Happy Number.\\n");
    return 0;
}`,
        output: `Enter a positive number: 203
Happy Number!`,
        explanation: 'Every unhappy positive integer eventually enters the cycle containing `4` (4->16->37->58->89->145->42->20->4), so `while (n != 1 && n != 4)` always terminates.',
        examTip: 'Pay attention to the function category requested: "return type and no arguments" means `int isHappy(void)` reads input inside itself and returns `1` or `0`.',
      },
    },
    {
      id: 'ch7-a-6',
      tier: 'A. Repeated Verified Past Question',
      category: 'Long Answer',
      priority: 'Very High',
      marks: '5–6 Marks',
      chapterTopic: 'Ch. 7 · 7.8 Call by Value vs. Call by Reference',
      importanceReason:
        'One of the most repeated CT 401 questions (2082 Shrawan, 2081 Bhadra, 2080 Bhadra, 2075 Ashwin, 2073 Chaitra, 2072 Chaitra, 2070 Chaitra, 2069 Ashad) and core Lab 8 topic.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2082 Shrawan Q4a', 'CT 401: 2081 Bhadra Q12i', 'CT 401: 2080 Bhadra Q6a'],
        appearancesSummary: 'Verified in 8+ CT 401 papers; core Lab 8 requirement',
      },
      question: 'Differentiate between Call by Value and Call by Reference with a complete C program to swap two numbers.',
      programmingSolution: {
        concept:
          '**Call by Value** passes copies of variables (originals remain unchanged). **Call by Reference** passes memory addresses (`&x, &y`) to pointer parameters (`int *a, int *b`) so dereferencing modifies the original variables.',
        program: `#include <stdio.h>

void swapByValue(int a, int b) {
    int t = a; a = b; b = t;
}

void swapByRef(int *a, int *b) {
    int t = *a; *a = *b; *b = t;
}

int main() {
    int x = 10, y = 25;
    swapByValue(x, y);
    printf("After Call by Value: x=%d, y=%d\\n", x, y);

    swapByRef(&x, &y);
    printf("After Call by Ref:   x=%d, y=%d\\n", x, y);
    return 0;
}`,
        output: `After Call by Value: x=10, y=25
After Call by Ref:   x=25, y=10`,
        explanation: '`swapByValue` swaps only local copies. `swapByRef` dereferences `&x` and `&y` via `*a` and `*b` to swap the actual variables in `main()`.',
        examTip: 'Include both functions in one program so the examiner immediately sees the contrast in output.',
      },
    },
    {
      id: 'ch7-a-7',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 7 · 7.7 Recursive Factorial',
      importanceReason:
        'Repeated in CT 401 (2082 Shrawan Q4b) and essential Lab 8 recursion baseline.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2082 Shrawan Q4b'],
        appearancesSummary: 'Verified in CT 401 2082 Shrawan & Lab 8',
      },
      question: 'Write a C program to display the factorial of an integer entered by the user using recursion.',
      programmingSolution: {
        concept: 'Base case: `fact(0) = fact(1) = 1`. Recursive step: `n * fact(n - 1)`.',
        program: `#include <stdio.h>

long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    int n;
    printf("Enter a non-negative integer: ");
    scanf("%d", &n);

    if (n < 0) printf("Factorial undefined for negative numbers.\\n");
    else printf("%d! = %ld\\n", n, fact(n));
    return 0;
}`,
        output: `Enter a non-negative integer: 5
5! = 120`,
        explanation: 'Recursive calls unwind from `fact(1) = 1` back up to `5 * 24 = 120`.',
        examTip: 'Guard against negative input (`n < 0`) to avoid infinite recursion.',
      },
    },
    {
      id: 'ch7-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: 'Programming',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 7 · 7.9 Passing 1D Array to Function',
      importanceReason:
        'Verified in CT 401 (2081 Bhadra Q5, 2076 Chaitra Q6, 2075 Chaitra Q5a) and covers syllabus 7.9.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2081 Bhadra Q5', 'CT 401: 2076 Chaitra Q6', 'CT 401: 2075 Chaitra Q5a'],
        appearancesSummary: 'Verified in 3+ CT 401 papers; syllabus 7.9',
      },
      question: 'Write a C program that passes a 1D integer array to a user-defined function to find both the largest and smallest elements and displays them in `main()`.',
      programmingSolution: {
        concept:
          'Arrays pass by base address automatically, while two scalar results (`max` and `min`) are returned via pointer parameters (`int *max, int *min`).',
        program: `#include <stdio.h>

void findMinMax(int a[], int n, int *min, int *max) {
    int i;
    *min = *max = a[0];
    for (i = 1; i < n; i++) {
        if (a[i] < *min) *min = a[i];
        if (a[i] > *max) *max = a[i];
    }
}

int main() {
    int a[50], n, i, min, max;
    printf("Enter n: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    findMinMax(a, n, &min, &max);
    printf("Smallest = %d, Largest = %d\\n", min, max);
    return 0;
}`,
        output: `Enter n: 5
14 7 42 19 3
Smallest = 3, Largest = 42`,
        explanation: 'Passing `&min` and `&max` lets one function update both values in `main()`.',
        examTip: 'Always pass the array size `n` as a separate parameter.',
      },
    },
    {
      id: 'ch7-d-1',
      tier: 'D. Additional Practice Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 7 · 7.3.3 Actual vs. Formal Parameters',
      importanceReason: 'Verifies clean parameter terminology from syllabus 7.3.3 (CT 401 2078 Kartik Q6, 2075 Chaitra Q4b).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2078 Kartik Q6', 'CT 401: 2075 Chaitra Q4b'],
        appearancesSummary: 'Verified in CT 401; syllabus 7.3.3',
      },
      question: 'Differentiate between actual parameters and formal parameters with an example.',
      answerMarkdown: `- **Actual Parameters (Arguments):** Values or variables passed inside the **function call** (e.g., \`sum(x, y)\`).
- **Formal Parameters:** Local variables declared in the **function header/definition** to receive copies or addresses of actual arguments (e.g., \`int sum(int a, int b)\`).`,
    },
  ],
};
