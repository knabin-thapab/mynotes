import { TextbookChapter } from '../../types/textbook';

export const chapter6: TextbookChapter = {
  id: 'chapter-6',
  number: 6,
  title: 'Array and Pointer',
  hours: 7,
  priority: 'Very High',
  priorityRationale:
    '7 of 45 lecture hours + Labs 5, 6, and 7; carries the highest mark share in ENCT 101 (10–14 marks/paper across 5/5 papers) and appeared in 30/30 CT 401 papers.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100% — 2 to 3 questions per paper)',
    ct401Frequency: '30 / 30 papers (100%)',
    typicalMarks: '10–14 Marks per paper (ENCT 101)',
    repeatedTopics: [
      'Manual string operations WITHOUT <string.h> (reverse/palindrome, copy, concatenate)',
      '2D NxN matrix operations (sum of diagonals, largest on principal diagonal, replace diagonal with min, transpose)',
      '1D array sorting (ascending) & finding 2nd highest / largest even-odd',
      'Pointer arithmetic & array-pointer relationship (sum/average/display via pointers)',
      'Void pointer, bad/dangling pointer, NULL pointer, and <string.h> functions',
    ],
    prepareFirst: [
      'String reverse & palindrome without <string.h> (2082 Chaitra Q6, CT 401 2082 Shrawan, 2078 Bhadra)',
      'Manual string copy & concatenation without <string.h> (2081 Chaitra Q7, 2081 Kartik Q6b, 2081 Baishakh Q6b)',
      'Square matrix diagonal operations (2082 Chaitra Q7, 2082 Kartik Q7, 2081 Kartik Q6a)',
      '1D sorting + 2nd highest (2081 Chaitra Q6, CT 401 2080 Baishakh Q5a) & pointer arithmetic / array-pointer relationship',
    ],
    lowerPriorityTopics: [
      '3D multidimensional array syntax (only know validity like int marks[3][2][3]; from 2082 Kartik Q7)',
    ],
  },
  summary:
    'Covers 1D, 2D, and multidimensional arrays, strings and <string.h> functions, pointer declaration, void/bad/NULL pointers, pointer arithmetic, and pointer-array relationship.',
  topics: [
    {
      id: '6.1',
      code: '6.1',
      title: 'Introduction to an Array',
      definition:
        'An array is a fixed-size, contiguous collection of homogeneous elements (all of the same data type) stored under a single variable name and accessed using an index starting from 0.',
      importantPoints: [
        'All elements must share the same data type (`int`, `float`, `char`).',
        'Array indices run from **`0` to `size - 1`** (e.g., `int a[5]` has `a[0]` through `a[4]`).',
        'Elements sit side-by-side in continuous RAM locations.',
      ],
    },
    {
      id: '6.2',
      code: '6.2',
      title: 'One-Dimensional Array',
      definition:
        'A one-dimensional (1D) array is a linear list of elements accessed by a single index: `data_type array_name[size];`.',
      syntax: `int marks[5] = {78, 85, 90, 66, 92};`,
      numericalWalkthrough: {
        title: '1D Array Memory Address Calculation',
        formula: 'Address(A[i]) = Base + i × sizeof(type)',
        symbols: [
          '`Base`: starting address of `A[0]` in RAM',
          '`i`: element index (`0, 1, 2, ...`)',
          '`sizeof(type)`: bytes per element (`4` for `int`)',
        ],
        exampleProblem: 'If `int a[10]` starts at address `1000` (`sizeof(int) = 4`), find address of `a[6]`.',
        steps: [
          'Substitute `Base = 1000`, `i = 6`, `sizeof(int) = 4`.',
          '`Address(a[6]) = 1000 + 6 * 4 = 1000 + 24`.',
        ],
        finalAnswer: '`1024`.',
      },
      importantPoints: [
        'In Bubble Sort, outer loop runs `n - 1` passes and inner loop runs `j < n - 1 - i` to avoid out-of-bounds access.',
        'After ascending Bubble Sort on `n` distinct elements, `a[n - 2]` holds the **2nd highest** element.',
      ],
    },
    {
      id: '6.3',
      code: '6.3',
      title: 'Two-Dimensional Array',
      definition:
        'A two-dimensional (2D) array stores data in a table (matrix) of rows and columns using two indices: `type arr[rows][cols];`.',
      syntax: `int mat[2][3] = { {1, 2, 3}, {4, 5, 6} };`,
      importantPoints: [
        'Primary (principal) diagonal elements satisfy `i == j` (`a[0][0]`, `a[1][1]`, ..., `a[n-1][n-1]`).',
        'Secondary diagonal elements in an n × n matrix satisfy `i + j == n - 1`.',
        'Matrix multiplication A(r₁ × c₁) × B(r₂ × c₂) is valid only when `c1 == r2`.',
      ],
    },
    {
      id: '6.4',
      code: '6.4',
      title: 'Multidimensional Array',
      definition:
        'A multidimensional array has three or more dimensions (e.g., `int marks[3][2][3];`), representing tables of matrices stored sequentially in row-major order.',
      importantPoints: [
        'Total elements = product of all dimension sizes (e.g., `int marks[3][2][3];` is **valid** and holds `3 * 2 * 3 = 18` integers).',
        'In C, arrays are stored in **row-major order** (last index changes fastest in memory).',
      ],
    },
    {
      id: '6.5',
      code: '6.5',
      title: 'Introduction to String',
      definition:
        'In C, a string is a 1D `char` array terminated by a special null character `\'\\0\'` (ASCII 0).',
      syntax: `char city[10] = "Pokhara";  // Occupies 8 bytes: P o k h a r a \\0`,
      importantPoints: [
        'Always declare size at least `length + 1` to leave room for `\'\\0\'`.',
        'String functions stop reading as soon as they encounter `\'\\0\'`.',
        '`scanf("%s", str)` reads up to the first space; `fgets(str, sizeof(str), stdin)` reads spaces too.',
      ],
    },
    {
      id: '6.6',
      code: '6.6',
      title: 'String Handling Functions',
      definition:
        'The `<string.h>` header provides standard library functions to measure, copy, join, and compare null-terminated strings.',
      explanation: `| Function | Purpose | Example / Return |
| :--- | :--- | :--- |
| \`strlen(s)\` | Length excluding \`'\\0'\` | \`strlen("IOE")\` → \`3\` |
| \`strcpy(dest, src)\` | Copies \`src\` into \`dest\` | \`strcpy(b, a)\` |
| \`strcat(dest, src)\` | Appends \`src\` to end of \`dest\` | \`"Hi " + "C"\` → \`"Hi C"\` |
| \`strcmp(s1, s2)\` | Compares alphabetically (ASCII) | \`0\` if equal, \`<0\` if \`s1 < s2\`, \`>0\` if \`s1 > s2\` |
| \`strrev(s)\` *(non-standard)* | Reverses \`s\` in place (Turbo C/MinGW) | Not in ISO C; write a loop in GCC |`,
    },
    {
      id: '6.7',
      code: '6.7',
      title: 'Definition of a Pointer (Null, Void & Bad Pointers)',
      definition:
        'A pointer is a special variable that stores the memory address of another variable rather than a direct data value.',
      explanation: `### Special Pointer Types *(Tested in ENCT 101)*
- **Null Pointer (\`NULL\`):** A pointer explicitly assigned \`NULL\` (address \`0\`) meaning it points to nothing valid.
- **Void (Generic) Pointer (\`void *p\`):** A pointer with no associated data type; it can hold the address of any type (\`int\`, \`float\`, \`char\`), but **must be type-cast** (e.g., \`*(int *)p\`) before dereferencing.
- **Bad / Wild / Dangling Pointer:** An uninitialized pointer holding a random garbage address (wild pointer), or a pointer referencing memory that has already been freed or gone out of scope (dangling pointer). Dereferencing a bad pointer causes undefined behavior or crashes.`,
      importantPoints: [
        '**`&` (Address-of operator):** Gives the RAM address of a variable (`&x`).',
        '**`*` (Dereference / Indirection operator):** Accesses the value stored at the address held by a pointer (`*p`).',
      ],
    },
    {
      id: '6.8',
      code: '6.8',
      title: 'Pointer Declaration',
      definition:
        'A pointer is declared as `data_type *ptr_name;`, where `data_type` tells the compiler the type of variable `ptr_name` points to (not the pointer’s own size).',
      syntax: `int x = 25;
int *p = &x;      // p holds address of x; *p gives 25`,
      importantPoints: [
        'Initialize unused pointers to `NULL` (`int *p = NULL;`) to avoid wild/bad pointers.',
        'The data type of a pointer (`int *`, `float *`) tells the compiler how many bytes to read on `*p` and how many bytes to step on `p++`.',
      ],
    },
    {
      id: '6.9',
      code: '6.9',
      title: 'Pointer Arithmetic',
      definition:
        'Pointer arithmetic moves a pointer forward or backward in memory scaled automatically by the byte size of its base data type.',
      numericalWalkthrough: {
        title: 'Scaled Pointer Increment (`p + k`)',
        formula: 'New Address = Old Address + k × sizeof(type)',
        symbols: [
          '`k`: integer offset added to pointer `p`',
          '`sizeof(type)`: bytes of base type (`4` for `int`, `1` for `char`, `8` for `double`)',
        ],
        exampleProblem: 'If `int *p` holds address `2000` (`sizeof(int) = 4`), what is `p + 3`?',
        steps: [
          'Multiply offset by size of `int`: `3 * 4 = 12` bytes.',
          'Add to base address: `2000 + 12 = 2012`.',
        ],
        finalAnswer: '`2012` (moves 3 integers forward, NOT 3 bytes).',
      },
      importantPoints: [
        'Valid operations: `p++`, `p--`, `p + n`, `p - n`, and `p1 - p2` (elements between two pointers in the same array).',
        'Adding or multiplying two pointers (`p1 + p2`, `p1 * p2`) is **illegal** in C.',
      ],
    },
    {
      id: '6.10',
      code: '6.10',
      title: 'Relationship Between Pointer and Arrays',
      definition:
        'An array name acts as a constant pointer to its first element (`arr == &arr[0]`), so `*(arr + i)` is completely equivalent to `arr[i]`.',
      importantPoints: [
        'Golden rule: **`arr[i] == *(arr + i)`** and **`&arr[i] == (arr + i)`**.',
        '`arr++` is invalid (array name is a constant address), whereas `p++` on `int *p = arr;` is valid.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch6-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '5–6 Marks',
      chapterTopic: 'Ch. 6 · 6.5 String Reverse & Palindrome Without Library Functions',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 Q6 and repeatedly in CT 401 (2082 Shrawan, 2082 Baishakh, 2081 Bhadra, 2078 Bhadra, 2074 Ashwin).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Chaitra Q6(5)',
          'CT 401: 2082 Shrawan Q5a',
          'CT 401: 2078 Bhadra Q4b',
          'CT 401: 2074 Ashwin Q5b',
        ],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 & 4+ CT 401 sessions',
      },
      question: 'Write a C program to print the reverse of a given string and check whether the string is a palindrome or not WITHOUT using library functions (`<string.h>`).',
      programmingSolution: {
        concept:
          'Find the length `len` manually by counting until `\'\\0\'`, build `rev[]` backward from `len - 1` down to `0`, and check if `str[i] == str[len - 1 - i]` for all `i < len / 2`.',
        program: `#include <stdio.h>

int main() {
    char str[100], rev[100];
    int i, len = 0, isPalin = 1;

    printf("Enter a string: ");
    scanf("%s", str);

    // 1. Manual string length
    while (str[len] != '\\0') {
        len++;
    }

    // 2. Manual reverse
    for (i = 0; i < len; i++) {
        rev[i] = str[len - 1 - i];
    }
    rev[len] = '\\0';

    // 3. Palindrome check
    for (i = 0; i < len / 2; i++) {
        if (str[i] != str[len - 1 - i]) {
            isPalin = 0;
            break;
        }
    }

    printf("Reversed string: %s\\n", rev);
    if (isPalin)
        printf("%s is a Palindrome.\\n", str);
    else
        printf("%s is NOT a Palindrome.\\n", str);

    return 0;
}`,
        output: `Enter a string: level
Reversed string: level
level is a Palindrome.`,
        explanation:
          'Counting until `str[len] != \'\\0\'` replaces `strlen()`. Always terminate `rev[len] = \'\\0\'` so `printf("%s", rev)` stops cleanly.',
        examTip:
          'Never include `<string.h>` or call `strlen()` / `strrev()` when the question states **"without using library functions"**!',
      },
    },
    {
      id: 'ch6-b-1',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 6 · 6.3 Sum of Diagonal Elements of Square Matrix',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 Q7; diagonal matrix problems appeared in 3/5 ENCT 101 papers (2082 Chaitra, 2082 Kartik, 2081 Kartik).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Q7(5)'],
        appearancesSummary: 'Asked in 2082 Chaitra ENCT 101 Regular (5 Marks)',
      },
      question: 'Write a C program to compute the sum of the diagonal elements of a square matrix of order `n`.',
      programmingSolution: {
        concept:
          'In an `n × n` matrix, primary (main) diagonal elements have `i == j`, and secondary diagonal elements have `i + j == n - 1`. If `n` is odd, the center element `a[n/2][n/2]` lies on both diagonals.',
        program: `#include <stdio.h>

int main() {
    int a[10][10], n, i, j;
    int primarySum = 0, secondarySum = 0;

    printf("Enter order n of square matrix: ");
    scanf("%d", &n);

    printf("Enter %d x %d matrix elements:\\n", n, n);
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    for (i = 0; i < n; i++) {
        primarySum += a[i][i];
        secondarySum += a[i][n - 1 - i];
    }

    printf("Primary diagonal sum = %d\\n", primarySum);
    printf("Secondary diagonal sum = %d\\n", secondarySum);
    return 0;
}`,
        output: `Enter order n of square matrix: 3
Enter 3 x 3 matrix elements:
1 2 3
4 5 6
7 8 9
Primary diagonal sum = 15
Secondary diagonal sum = 15`,
        explanation:
          'A single loop `i = 0..n-1` visits `a[i][i]` (1+5+9=15) and `a[i][n-1-i]` (3+5+7=15) in `O(n)` time.',
        examTip:
          'Printing both primary and secondary diagonal sums clearly covers any ambiguity in "diagonal elements".',
      },
    },
    {
      id: 'ch6-b-2',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '5–7 Marks',
      chapterTopic: 'Ch. 6 · 6.3 & 6.4 Replace Primary Diagonal with Minimum + 3D Array Validity',
      importanceReason:
        'Asked directly in 2082 Kartik ENCT 101 Q7 (and similar principal-diagonal max in 2081 Kartik Q6a).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q7(5+2)', 'CT 101: 2081 Kartik Q6a(4)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (7 Marks total)',
      },
      question: 'Write a C program that reads a matrix of size `N × N`, replaces the elements of the primary diagonal by the minimum value of the entered matrix, and displays the resultant matrix. Also justify whether `int marks[3][2][3];` is valid.',
      programmingSolution: {
        concept:
          'First find `min = a[0][0]` across the whole `N × N` matrix; then loop `i = 0..N-1` and assign `a[i][i] = min;` before printing.',
        program: `#include <stdio.h>

int main() {
    int a[10][10], n, i, j, min;
    printf("Enter order N: ");
    scanf("%d", &n);

    printf("Enter %d x %d matrix:\\n", n, n);
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    min = a[0][0];
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            if (a[i][j] < min)
                min = a[i][j];

    for (i = 0; i < n; i++)
        a[i][i] = min;

    printf("Resultant matrix (min = %d):\\n", min);
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) printf("%d\\t", a[i][j]);
        printf("\\n");
    }
    return 0;
}`,
        output: `Enter order N: 3
Enter 3 x 3 matrix:
5 8 2
4 9 6
7 3 1
Resultant matrix (min = 1):
1   8   2
4   1   6
7   3   1`,
        explanation:
          '`min` starts at `a[0][0]` and scans every element. Then `a[i][i] = min` updates only primary diagonal elements (`i == j`).\n\n**3D Array Validity (`int marks[3][2][3];`):** **Yes, completely valid!** It declares a 3-dimensional integer array with `3 * 2 * 3 = 18` contiguous integers (3 tables, each of 2 rows and 3 columns).',
        examTip:
          'Never initialize `min = 0;`—what if all matrix elements are positive? Always initialize `min = a[0][0];`.',
      },
    },
    {
      id: 'ch6-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 6 · 6.2 1D Array Sorting & 2nd Highest Element',
      importanceReason:
        'Asked in 2081 Chaitra ENCT 101 Q6 and CT 401 (2081 Bhadra Q5, 2080 Baishakh Q5a, 2075 Ashwin Q4b).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2081 Chaitra Q6(1+4)',
          'CT 401: 2081 Bhadra Q5',
          'CT 401: 2080 Baishakh Q5a',
        ],
        appearancesSummary: 'Verified in 2081 Chaitra ENCT 101 & multiple CT 401 papers',
      },
      question: 'Define array index. Write a C program that reads `N` elements of a 1D array, sorts the array in ascending order, displays the sorted elements, and prints the 2nd highest element.',
      programmingSolution: {
        concept:
          'An **array index** is the integer position (`0` to `N-1`) identifying an element. After sorting ascending with Bubble Sort, the largest element is at `a[N - 1]` and the 2nd highest is at `a[N - 2]` (or scan backward to skip duplicates).',
        program: `#include <stdio.h>

int main() {
    int a[50], n, i, j, temp;
    printf("Enter N (N >= 2): ");
    scanf("%d", &n);

    printf("Enter %d integers: ", n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
        }
    }

    printf("Sorted array: ");
    for (i = 0; i < n; i++) printf("%d ", a[i]);

    printf("\\nSecond highest = %d\\n", a[n - 2]);
    return 0;
}`,
        output: `Enter N (N >= 2): 5
Enter 5 integers: 24 10 48 35 19
Sorted array: 10 19 24 35 48
Second highest = 35`,
        explanation:
          'Bubble Sort places elements in ascending order (`a[0] <= a[1] <= ... <= a[n-1]`), so `a[n - 2]` holds the 2nd largest element.',
        examTip:
          'Remember `j < n - 1 - i` in Bubble Sort so `a[j + 1]` never goes past index `n - 1`.',
      },
    },
    {
      id: 'ch6-a-3',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4 Marks',
      chapterTopic: 'Ch. 6 · 6.5 Manual String Copy Without Library Functions',
      importanceReason:
        'Asked in 2081 Chaitra ENCT 101 Q7, 2081 Kartik CT 101 Q6b, and CT 401 (2080 Baishakh Q5b).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2081 Chaitra Q7(1+3)',
          'CT 101: 2081 Kartik Q6b(4)',
          'CT 401: 2080 Baishakh Q5b',
        ],
        appearancesSummary: 'Verified in 2 New-Course papers & CT 401',
      },
      question: 'Which `<string.h>` function reverses a string? Write a C program to copy the content of one string variable to another string variable WITHOUT using string handling functions.',
      programmingSolution: {
        concept:
          '`strrev()` (in legacy compilers) reverses a string. To copy `src` to `dest` manually, loop character by character until `\'\\0\'` and append `\'\\0\'` to `dest`.',
        program: `#include <stdio.h>

int main() {
    char src[100], dest[100];
    int i = 0;

    printf("Enter a string: ");
    fgets(src, sizeof(src), stdin);

    while (src[i] != '\\0') {
        dest[i] = src[i];
        i++;
    }
    dest[i] = '\\0';

    printf("Copied string: %s", dest);
    return 0;
}`,
        output: `Enter a string: IOE Pulchowk
Copied string: IOE Pulchowk`,
        explanation:
          'Each character `src[i]` is copied to `dest[i]` until the null terminator `\'\\0\'` is reached, and then `dest[i] = \'\\0\'` closes the destination string.',
        examTip:
          'Forgetting `dest[i] = \'\\0\';` after the loop is the #1 mistake—without it, `printf` prints garbage characters after the copied text.',
      },
    },
    {
      id: 'ch6-a-4',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '4–6 Marks',
      chapterTopic: 'Ch. 6 · 6.5 Manual String Concatenation Without <string.h>',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q6b and CT 401 (2080 Bhadra Q7).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['CT 101: 2081 Baishakh Q6b(4)', 'CT 401: 2080 Bhadra Q7'],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101 & CT 401 2080 Bhadra',
      },
      question: 'Write a C program to concatenate two strings without using string handling functions.',
      programmingSolution: {
        concept:
          'Move index `i` to the end (`\'\\0\'`) of the first string `s1`, then copy each character of `s2` starting at `s1[i]`, and terminate with `\'\\0\'`.',
        program: `#include <stdio.h>

int main() {
    char s1[200], s2[100];
    int i = 0, j = 0;

    printf("Enter first string: ");
    scanf("%s", s1);
    printf("Enter second string: ");
    scanf("%s", s2);

    while (s1[i] != '\\0') i++;

    while (s2[j] != '\\0') {
        s1[i] = s2[j];
        i++;
        j++;
    }
    s1[i] = '\\0';

    printf("Concatenated string: %s\\n", s1);
    return 0;
}`,
        output: `Enter first string: Computer
Enter second string: Science
Concatenated string: ComputerScience`,
        explanation:
          'The first `while` stops at `s1[i] == \'\\0\'`. The second `while` overwrites that `\'\\0\'` with `s2[0]` onward and writes a fresh `\'\\0\'` at the end.',
        examTip: 'Ensure `s1` is declared large enough (`s1[200]`) to hold both strings combined.',
      },
    },
    {
      id: 'ch6-b-3',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 6 · 6.5 & 6.6 String as Array + 4 <string.h> Functions',
      importanceReason:
        'Asked directly in 2082 Kartik ENCT 101 Q8.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q8(1+4)'],
        appearancesSummary: 'Asked in 2082 Kartik ENCT 101 (5 Marks)',
      },
      question: 'Can a string be an array? Justify. Write the syntax and example of any 4 string handling functions defined under `<string.h>`.',
      answerMarkdown: `**Can a String Be an Array?**
**Yes.** In C, there is no separate \`string\` primitive type—a string **is** a 1-dimensional \`char\` array terminated by the null character \`'\\0'\` (e.g., \`char s[] = "IOE";\` has 4 bytes: \`'I','O','E','\\0'\`).

**Four \`<string.h>\` Functions:**
| Function | Syntax | Example & Result |
| :--- | :--- | :--- |
| **\`strlen()\`** | \`size_t strlen(const char *s);\` | \`strlen("Nepal")\` → \`5\` |
| **\`strcpy()\`** | \`char *strcpy(char *dest, const char *src);\` | \`strcpy(b, "IOE");\` copies \`"IOE"\` into \`b\` |
| **\`strcat()\`** | \`char *strcat(char *dest, const char *src);\` | \`strcat(a, b);\` appends \`b\` to end of \`a\` |
| **\`strcmp()\`** | \`int strcmp(const char *s1, const char *s2);\` | \`strcmp("abc", "abc")\` → \`0\` (equal) |`,
    },
    {
      id: 'ch6-a-5',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '2–4 Marks',
      chapterTopic: 'Ch. 6 · 6.9 Pointer Arithmetic',
      importanceReason:
        'Asked in 2082 Kartik ENCT 101 Q9, 2081 Kartik CT 101 Q6c, and CT 401 (2082 Shrawan Q7a, 2081 Bhadra Q9, 2081 Baishakh Q6, 2080 Baishakh Q7).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q9(4)',
          'CT 101: 2081 Kartik Q6c(2)',
          'CT 401: 2082 Shrawan Q7a',
          'CT 401: 2081 Bhadra Q9',
        ],
        appearancesSummary: 'Verified in 2 New-Course papers & 4+ CT 401 papers',
      },
      question: 'Explain pointer arithmetic in C with a suitable program/example.',
      answerMarkdown: `**Pointer Arithmetic** means adding or subtracting integers to/from a pointer to move across memory locations. Movements are automatically scaled by \`sizeof(base_type)\`:

\`New Address = Old Address + k × sizeof(type)\`

- **Valid operations:** \`p++\`, \`p--\`, \`p + k\`, \`p - k\`, \`p1 - p2\` (number of elements between pointers in the same array), and relational comparisons (\`p1 < p2\`).
- **Invalid operations:** \`p1 + p2\`, \`p1 * p2\`, \`p1 / p2\`.

\`\`\`c
#include <stdio.h>
int main() {
    int a[3] = {10, 20, 30};
    int *p = a;             // points to a[0]
    printf("%d\\n", *p);     // 10
    p++;                    // advances by sizeof(int) = 4 bytes to a[1]
    printf("%d\\n", *p);     // 20
    printf("%d\\n", *(p+1)); // 30 (a[2])
    return 0;
}
\`\`\``,
    },
    {
      id: 'ch6-a-6',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '3–5 Marks',
      chapterTopic: 'Ch. 6 · 6.10 Array-Pointer Relationship (Read & Average / Display)',
      importanceReason:
        'Asked in 2081 Chaitra ENCT 101 Q9, 2081 Baishakh CT 101 Q6c, and CT 401 (2083 Baishakh Q7b, 2078 Bhadra Q7, 2071 Chaitra Q7).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2081 Chaitra Q9(3)',
          'CT 101: 2081 Baishakh Q6c(3)',
          'CT 401: 2083 Baishakh Q7b',
          'CT 401: 2078 Bhadra Q7',
        ],
        appearancesSummary: 'Verified in 2 New-Course papers & CT 401',
      },
      question: 'Write a C program to read marks secured by 10 students in a subject and display the average marks using the relationship between array and pointer.',
      programmingSolution: {
        concept:
          'An array name `marks` decays to `&marks[0]`. Using pointer `float *p = marks;`, element `i` is read at address `(p + i)` and dereferenced as `*(p + i)`.',
        program: `#include <stdio.h>

int main() {
    float marks[10], sum = 0.0, *p = marks;
    int i;

    printf("Enter marks of 10 students:\\n");
    for (i = 0; i < 10; i++) {
        scanf("%f", (p + i));
        sum += *(p + i);
    }

    printf("Average marks = %.2f\\n", sum / 10.0);
    return 0;
}`,
        output: `Enter marks of 10 students:
70 80 75 90 85 60 78 82 88 92
Average marks = 80.00`,
        explanation:
          '`(p + i)` is equivalent to `&marks[i]`, and `*(p + i)` is equivalent to `marks[i]`.',
        examTip:
          'State explicitly in your answer: **`arr[i] == *(arr + i)`** and **`&arr[i] == (arr + i)`**.',
      },
    },
    {
      id: 'ch6-b-4',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'High',
      marks: '2 Marks',
      chapterTopic: 'Ch. 6 · 6.7 Void and Bad Pointers',
      importanceReason:
        'Asked directly in 2081 Chaitra ENCT 101 Regular Q9 (and void/null pointers in CT 401 2078 Kartik, 2075 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['ENCT 101: 2081 Chaitra Q9(2)', 'CT 401: 2078 Kartik Q8a', 'CT 401: 2075 Chaitra Q7b'],
        appearancesSummary: 'Asked in 2081 Chaitra ENCT 101 & CT 401',
      },
      question: 'What are void pointers and bad pointers in C? Give short examples.',
      answerMarkdown: `- **Void Pointer (Generic Pointer):** A pointer declared as \`void *p;\` that can hold the address of any data type (\`int\`, \`float\`, \`char\`). It cannot be dereferenced directly—it must first be type-cast:
  \`\`\`c
  int x = 10;
  void *p = &x;
  printf("%d", *(int *)p);  // Type-cast to (int *) before *
  \`\`\`
- **Bad Pointer (Wild / Dangling Pointer):** A pointer that does not point to a valid memory object—either an **uninitialized pointer** (\`int *p;\` holding a garbage address) or a **dangling pointer** pointing to memory that was freed or went out of scope. Dereferencing it causes crashes or undefined behavior. Always initialize pointers to \`NULL\`.`,
    },
    {
      id: 'ch6-b-5',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 6 · 6.2 Largest Element in 1D Array (Even/Odd Check)',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q6a and CT 401 (2082 Shrawan Q5b largest & smallest).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: ['CT 101: 2081 Baishakh Q6a(4)', 'CT 401: 2082 Shrawan Q5b'],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101 & CT 401',
      },
      question: 'Write a C program to read `n` elements of a 1D array, find the largest element, and check whether the largest element is even or odd.',
      programmingSolution: {
        concept:
          'Initialize `max = a[0]`, scan `i = 1..n-1` updating `if (a[i] > max) max = a[i];`, then test `max % 2 == 0`.',
        program: `#include <stdio.h>

int main() {
    int a[50], n, i, max;
    printf("Enter n: ");
    scanf("%d", &n);

    printf("Enter %d integers: ", n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);

    max = a[0];
    for (i = 1; i < n; i++) {
        if (a[i] > max) max = a[i];
    }

    printf("Largest = %d (%s)\\n", max, (max % 2 == 0) ? "Even" : "Odd");
    return 0;
}`,
        output: `Enter n: 5
Enter 5 integers: 12 45 7 38 19
Largest = 45 (Odd)`,
        explanation: 'Initializing `max = a[0]` works correctly even if all numbers are negative.',
        examTip: 'Always initialize `max = a[0]`, never `max = 0`.',
      },
    },
    {
      id: 'ch6-a-7',
      tier: 'A. Repeated Verified Past Question',
      category: 'Long Answer',
      priority: 'Very High',
      marks: '6–8 Marks',
      chapterTopic: 'Ch. 6 · 6.3 Matrix Multiplication (2D Array)',
      importanceReason:
        'Classic high-mark 2D array problem repeatedly tested in CT 401 (2078 Kartik, 2076 Ashwin, 2068 Chaitra) and Lab 5.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2078 Kartik Q8b', 'CT 401: 2076 Ashwin Q5', 'CT 401: 2068 Chaitra Q5'],
        appearancesSummary: 'Repeated in CT 401 (6–8 Marks) & Lab 5',
      },
      question: 'Write a C program to multiply two matrices of dimensions `m × n` and `p × q` after checking compatibility.',
      programmingSolution: {
        concept:
          'Matrix multiplication `C = A × B` is possible only if `n == p`. Element `c[i][j]` is the dot product of row `i` of `A` and column `j` of `B`.',
        program: `#include <stdio.h>

int main() {
    int a[10][10], b[10][10], c[10][10];
    int m, n, p, q, i, j, k;

    printf("Enter rows & cols of A: ");
    scanf("%d %d", &m, &n);
    printf("Enter rows & cols of B: ");
    scanf("%d %d", &p, &q);

    if (n != p) {
        printf("Matrix multiplication not possible!\\n");
        return 1;
    }

    printf("Enter matrix A:\\n");
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++) scanf("%d", &a[i][j]);

    printf("Enter matrix B:\\n");
    for (i = 0; i < p; i++)
        for (j = 0; j < q; j++) scanf("%d", &b[i][j]);

    for (i = 0; i < m; i++) {
        for (j = 0; j < q; j++) {
            c[i][j] = 0;
            for (k = 0; k < n; k++) {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }

    printf("Product Matrix:\\n");
    for (i = 0; i < m; i++) {
        for (j = 0; j < q; j++) printf("%d\\t", c[i][j]);
        printf("\\n");
    }
    return 0;
}`,
        output: `Enter rows & cols of A: 2 2
Enter rows & cols of B: 2 2
Enter matrix A:
1 2
3 4
Enter matrix B:
5 6
7 8
Product Matrix:
19  22
43  50`,
        explanation:
          'Checking `if (n != p)` prevents invalid multiplication, and setting `c[i][j] = 0;` clears garbage values before accumulating `a[i][k] * b[k][j]`.',
        examTip: 'Always set `c[i][j] = 0` right before the `k` loop!',
      },
    },
    {
      id: 'ch6-a-8',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 6 · 6.3 Matrix Transpose',
      importanceReason:
        'Repeated in CT 401 (2082 Baishakh Q7a, 2081 Baishakh Q10, 2080 Baishakh Q7, 2069 Chaitra Q5) and Lab 5.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2082 Baishakh Q7a', 'CT 401: 2081 Baishakh Q10', 'CT 401: 2080 Baishakh Q7'],
        appearancesSummary: 'Verified in 4+ CT 401 papers; core Lab 5 matrix task',
      },
      question: 'Write a C program to read an `m × n` matrix and display its transpose.',
      programmingSolution: {
        concept: 'Transpose swaps rows and columns: `t[j][i] = a[i][j]`, resulting in an `n × m` matrix.',
        program: `#include <stdio.h>

int main() {
    int a[10][10], t[10][10], m, n, i, j;
    printf("Enter rows and cols: ");
    scanf("%d %d", &m, &n);

    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++) scanf("%d", &a[i][j]);

    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++) t[j][i] = a[i][j];

    printf("Transpose (%d x %d):\\n", n, m);
    for (i = 0; i < n; i++) {
        for (j = 0; j < m; j++) printf("%d\\t", t[i][j]);
        printf("\\n");
    }
    return 0;
}`,
        output: `Enter rows and cols: 2 3
1 2 3
4 5 6
Transpose (3 x 2):
1   4
2   5
3   6`,
        explanation: 'Printing loops run `i < n` and `j < m` because the transposed matrix has `n` rows and `m` columns.',
        examTip: 'Swap the loop bounds (`n` rows, `m` cols) when printing `t[i][j]` for non-square matrices.',
      },
    },
    {
      id: 'ch6-c-1',
      tier: 'C. High-Probability Syllabus Question',
      category: 'Programming',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 6 · 6.10 Sorting Array Using Pointer',
      importanceReason:
        'Verified in CT 401 (2082 Baishakh Q9b) and directly tests pointer arithmetic + Bubble Sort (Lab 7).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2082 Baishakh Q9b'],
        appearancesSummary: 'Verified in CT 401 2082 Baishakh & Lab 7',
      },
      question: 'Write a C program to sort `n` integers entered by the user in ascending order using pointers.',
      programmingSolution: {
        concept: 'Replace `a[j]` and `a[j+1]` with `*(p + j)` and `*(p + j + 1)` using `int *p = a;`.',
        program: `#include <stdio.h>

int main() {
    int a[50], n, i, j, temp;
    int *p = a;

    printf("Enter n: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", p + i);

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (*(p + j) > *(p + j + 1)) {
                temp = *(p + j);
                *(p + j) = *(p + j + 1);
                *(p + j + 1) = temp;
            }
        }
    }

    printf("Sorted: ");
    for (i = 0; i < n; i++) printf("%d ", *(p + i));
    return 0;
}`,
        output: `Enter n: 4
40 10 30 20
Sorted: 10 20 30 40`,
        explanation: 'Pointer arithmetic `(p + j)` accesses the `j`-th element cleanly without `[]` brackets.',
        examTip: 'Even `scanf("%d", p + i)` needs no `&` because `p + i` is already an address.',
      },
    },
    {
      id: 'ch6-d-1',
      tier: 'D. Additional Practice Question',
      category: 'Programming',
      priority: 'Medium',
      marks: '5 Marks',
      chapterTopic: 'Ch. 6 · 6.5 & 6.6 Vowel/Consonant/Digit/Space Counter',
      importanceReason: 'Directly prescribed in ENCT 101 Lab 6 for character array traversal.',
      question: 'Write a C program to read a line of text and count the number of vowels, consonants, digits, and spaces.',
      programmingSolution: {
        concept: 'Loop `i` until `str[i] == \'\\0\'` and classify each character using `tolower()` / ASCII ranges.',
        program: `#include <stdio.h>
#include <ctype.h>

int main() {
    char s[200];
    int i, v = 0, c = 0, d = 0, sp = 0;

    printf("Enter a sentence: ");
    fgets(s, sizeof(s), stdin);

    for (i = 0; s[i] != '\\0'; i++) {
        char ch = tolower(s[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') v++;
        else if (ch >= 'a' && ch <= 'z') c++;
        else if (ch >= '0' && ch <= '9') d++;
        else if (ch == ' ') sp++;
    }

    printf("Vowels=%d, Consonants=%d, Digits=%d, Spaces=%d\\n", v, c, d, sp);
    return 0;
}`,
        output: `Enter a sentence: IOE 2082 Exam
Vowels=4, Consonants=3, Digits=4, Spaces=2`,
        explanation: '`fgets()` reads spaces too (unlike `scanf("%s")`). Checking vowels before `a..z` separates vowels from consonants.',
        examTip: 'Use `fgets()` whenever reading a full sentence with spaces.',
      },
    },
  ],
};
