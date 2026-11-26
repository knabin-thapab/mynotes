import { TextbookChapter } from '../../types/textbook';

export const chapter8: TextbookChapter = {
  id: 'chapter-8',
  number: 8,
  title: 'Structures',
  hours: 5,
  priority: 'High',
  priorityRationale:
    '5 of 45 lecture hours + Lab 9; appeared in 5/5 (100%) ENCT 101 papers (4–6 marks) and 30/30 CT 401 papers, almost always testing an array of structures passed to a function or filtered by a condition.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '30 / 30 papers (100%)',
    typicalMarks: '4–6 Marks (ENCT 101) · 6–8 Marks (CT 401)',
    repeatedTopics: [
      'Array of structures passed to a user-defined function (find topper, maxPrice, filter marks/salary)',
      'Nested structure with declaration and member access example',
      'Sorting an array of structures by marks or salary',
      'Adding two distances (feet/inches) or complex numbers using struct + function',
      'Array vs. Structure and dot (.) vs. arrow (->) operators',
    ],
    prepareFirst: [
      'Struct Student / BOOK array passed to function (2082 Chaitra Q9, 2081 Kartik Q8, 2081 Baishakh Q8)',
      'Array of struct Employee filtering salary > 50,000 (2081 Chaitra Q10)',
      'Nested structure with syntax & example (2082 Kartik Q10, CT 401 2083 Baishakh Q6a)',
    ],
    lowerPriorityTopics: [
      'Self-referential pointers in struct (rare in 1st-semester coding; 2-line definition is sufficient)',
    ],
  },
  summary:
    'Covers defining structures, declaring/initializing/accessing members, arrays of structures, arrays/pointers inside structures, nested structures, and passing/returning structures in functions.',
  topics: [
    {
      id: '8.1',
      code: '8.1',
      title: 'Defining a Structure',
      definition:
        'A structure (`struct`) is a user-defined heterogeneous data type that groups variables of different data types (e.g., `int`, `float`, `char[]`) under one single name.',
      explanation: `### Array vs. Structure
| Basis | Array | Structure (\`struct\`) |
| :--- | :--- | :--- |
| **Data Types** | Homogeneous (all same type) | **Heterogeneous** (mixed types allowed) |
| **Element Access** | Index (\`arr[0]\`) | Member name (\`s.roll\`) |
| **Memory** | Continuous elements | Total size ≥ sum of member sizes |`,
      syntax: `struct Student {
    int roll;
    char name[40];
    float marks;
};   // Note the semicolon ; after closing brace!`,
      importantPoints: [
        'Defining `struct Student { ... };` only creates a blueprint—no RAM is allocated until a variable is declared.',
        'Always put a semicolon `;` after the closing brace `}`.',
      ],
    },
    {
      id: '8.2',
      code: '8.2',
      title: 'Declaring and Accessing Structure Elements',
      definition:
        'Structure variables are declared using `struct TagName varName;`, and individual members are accessed using the dot operator (`.`) for normal variables or arrow operator (`->`) for structure pointers.',
      syntax: `struct Student s1;
s1.roll = 12;                     // Dot operator (.)
scanf("%s %f", s1.name, &s1.marks);

struct Student *ptr = &s1;
printf("%d", ptr->roll);          // Arrow operator (->) same as (*ptr).roll`,
    },
    {
      id: '8.3',
      code: '8.3',
      title: 'Initializing Structure',
      definition:
        'Structure members can be initialized at declaration time by listing values inside `{ ... }` in the exact order of members defined in the `struct`.',
      syntax: `struct Student s1 = {101, "Aarav", 88.5};`,
      importantPoints: [
        'If fewer values are provided in `{ ... }`, remaining members automatically initialize to `0` (or `NULL`).',
        'One structure variable can be copied directly into another of the same type using `s2 = s1;`.',
      ],
    },
    {
      id: '8.4',
      code: '8.4',
      title: 'Array of Structure',
      definition:
        'An array of structures stores multiple records (e.g., 48 students or 100 employees) where each array element `s[i]` is a complete structure.',
      codeExamples: [
        {
          question: 'Write a C program using an array of structures to read `n` students’ roll number, name, and marks, and display students scoring ≥ 80.',
          concept:
            'Declare `struct Student s[50];`, read each student in a `for` loop (`s[i].roll`, `s[i].name`, `s[i].marks`), and filter with `if (s[i].marks >= 80)`.',
          program: `#include <stdio.h>

struct Student {
    int roll;
    char name[40];
    float marks;
};

int main() {
    struct Student s[50];
    int n, i;
    printf("Enter number of students: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Student %d (roll name marks): ", i + 1);
        scanf("%d %s %f", &s[i].roll, s[i].name, &s[i].marks);
    }

    printf("\\nDistinction Students (>= 80):\\n");
    for (i = 0; i < n; i++) {
        if (s[i].marks >= 80.0) {
            printf("%d\\t%s\\t%.2f\\n", s[i].roll, s[i].name, s[i].marks);
        }
    }
    return 0;
}`,
          output: `Enter number of students: 2
Student 1 (roll name marks): 101 Sita 86.5
Student 2 (roll name marks): 102 Hari 72.0

Distinction Students (>= 80):
101 Sita    86.50`,
          explanation:
            'Notice `&s[i].roll` and `&s[i].marks` use `&`, while `s[i].name` does not because `name` is already a `char` array.',
          examTip:
            'In exams, always define `struct` *above* `main()` and all user-defined functions so every function recognizes the structure type.',
        },
      ],
    },
    {
      id: '8.5',
      code: '8.5',
      title: 'Array as Member to Structure',
      definition:
        'A structure can contain 1D or 2D arrays as members—for example, `char name[40];` or `int marks[5];` to hold marks across 5 subjects for each student.',
      syntax: `struct Student {
    char name[40];
    int subMarks[5];
};
// Access 3rd subject mark of student s: s.subMarks[2]`,
    },
    {
      id: '8.6',
      code: '8.6',
      title: 'Pointer as Member to Structure',
      definition:
        'A structure can contain pointer members, including pointers to other data types (`char *title;`) or a **self-referential pointer** pointing to the same structure type (`struct Node *next;` used in linked lists).',
      syntax: `struct Node {
    int data;
    struct Node *next;   // Self-referential pointer
};`,
    },
    {
      id: '8.7',
      code: '8.7',
      title: 'Structure as a Member to Structure (Nested Structure)',
      definition:
        'A nested structure places one structure variable inside another structure (for example, `struct Date dob;` inside `struct Student`).',
      syntax: `struct Date {
    int day, month, year;
};

struct Employee {
    int id;
    struct Date joinDate;
};
// Access year: emp.joinDate.year`,
      importantPoints: [
        'The inner structure (`Date`) must be defined *before* the outer structure (`Employee`).',
        'Access nested fields by chaining dot operators from outer to inner (`emp.joinDate.month`).',
      ],
    },
    {
      id: '8.8',
      code: '8.8',
      title: 'Passing and Returning Structures to/from Function',
      definition:
        'Structures can be passed to functions either **by value** (sends a copy), **by pointer/reference** (fast, avoids copying large records and allows modification), or **returned** directly from a function.',
      importantPoints: [
        'Passing an array of structures `void process(struct Student s[], int n)` passes the base address automatically—fast and avoids copying.',
        'A function can return a single `struct` (e.g., `struct Student findTopper(...)`) back to `main()`.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch8-b-1',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 8 · 8.4 & 8.8 Struct Array Passed to UDF Returning Topper',
      importanceReason:
        'Asked in the most recent Regular exam (2082 Chaitra ENCT 101 Q9, 6 marks) combining array of structures, passing array to function, and returning topper struct to main().',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Q9(6)'],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 Regular Paper',
      },
      question:
        'Write a C program to define a structure `Student` having data members `NAME`, `CRN`, and `TOTAL_MARKS`. Input details of 48 students inside `main()`, pass the array to a user-defined function to find the topper student, and display the topper details from `main()`.',
      programmingSolution: {
        concept:
          'Define `struct Student` globally. Read 48 student records into `struct Student s[48]` inside `main()`, pass `s` and `48` to `findTopper()`, which scans for the highest `TOTAL_MARKS` and returns that `struct Student` back to `main()`.',
        program: `#include <stdio.h>
#define N 48

struct Student {
    char NAME[50];
    int CRN;
    float TOTAL_MARKS;
};

struct Student findTopper(struct Student s[], int n) {
    int i, maxIdx = 0;
    for (i = 1; i < n; i++) {
        if (s[i].TOTAL_MARKS > s[maxIdx].TOTAL_MARKS) {
            maxIdx = i;
        }
    }
    return s[maxIdx];
}

int main() {
    struct Student s[N], topper;
    int i;

    for (i = 0; i < N; i++) {
        printf("Student %d (Name CRN Total_Marks): ", i + 1);
        scanf("%s %d %f", s[i].NAME, &s[i].CRN, &s[i].TOTAL_MARKS);
    }

    topper = findTopper(s, N);

    printf("\\n--- Topper Student ---\\n");
    printf("Name        : %s\\n", topper.NAME);
    printf("CRN         : %d\\n", topper.CRN);
    printf("Total Marks : %.2f\\n", topper.TOTAL_MARKS);
    return 0;
}`,
        output: `Student 1 (Name CRN Total_Marks): Aarav 101 512.5
Student 2 (Name CRN Total_Marks): Sita 102 548.0
... (up to 48 students)

--- Topper Student ---
Name        : Sita
CRN         : 102
Total Marks : 548.00`,
        explanation:
          '`findTopper` starts assuming `s[0]` (`maxIdx = 0`) is the topper, compares `s[i].TOTAL_MARKS` against `s[maxIdx].TOTAL_MARKS`, and returns the winning `struct Student` record to `main()` for printing.',
        examTip:
          'Notice the exact exam requirement: **input in `main()`** and **display in `main()`**! Do not print inside `findTopper()`—return `s[maxIdx]` instead.',
      },
    },
    {
      id: 'ch8-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Very High',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 8 · 8.7 Nested Structure',
      importanceReason:
        'Asked in 2082 Kartik ENCT 101 Q10 and repeatedly in CT 401 (2083 Baishakh, 2082 Baishakh, 2081 Bhadra, 2078 Kartik, 2075 Chaitra).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q10(4)',
          'CT 401: 2083 Baishakh Q6a',
          'CT 401: 2082 Baishakh Q8',
          'CT 401: 2081 Bhadra Q8',
          'CT 401: 2078 Kartik Q9',
        ],
        appearancesSummary: 'Verified in 2082 Kartik ENCT 101 & 5 CT 401 papers',
      },
      question: 'What is a nested structure? Explain with a complete example in C.',
      answerMarkdown: `**Definition:** A **nested structure** is a structure that contains another structure variable as one of its members (structure within a structure).

**Key Rules:**
- **Declaration Order:** The inner structure must be defined *before* the outer structure (or defined directly inside it).
- **Member Access:** Chain dot (\`.\`) operators from outer variable to inner member: \`outerVar.innerVar.field\`.

**Complete Example:**
\`\`\`c
#include <stdio.h>

struct Date {
    int day, month, year;
};

struct Student {
    int roll;
    char name[30];
    struct Date dob;   // Nested structure member
};

int main() {
    struct Student s = {101, "Nabin", {15, 4, 2005}};
    printf("Roll: %d\\n", s.roll);
    printf("Name: %s\\n", s.name);
    printf("DOB : %02d-%02d-%d\\n", s.dob.day, s.dob.month, s.dob.year);
    return 0;
}
\`\`\`
**Expected Output:**
\`\`\`text
Roll: 101
Name: Nabin
DOB : 15-04-2005
\`\`\``,
    },
    {
      id: 'ch8-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 8 · 8.1 & 8.4 Array of Structures Filtering',
      importanceReason:
        'Asked in 2081 Chaitra ENCT 101 Q10 (1+4) and frequently in CT 401 for filtering records by salary or marks.',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2081 Chaitra Q10(1+4)',
          'CT 401: 2080 Bhadra Q6b',
          'CT 401: 2076 Chaitra Q7',
        ],
        appearancesSummary: 'Verified in 2081 Chaitra ENCT 101 & CT 401',
      },
      question:
        'Define structure with its syntax. Write a C program to create a structure named `Employee` with members `name`, `address`, and `salary`, read details of 5 employees, and display the details of employees earning more than 50,000 using an array of structures.',
      programmingSolution: {
        concept:
          '**Definition & Syntax:** A `struct` groups variables of different data types under one name:\n`struct Tag { type1 m1; type2 m2; };`\nUse `struct Employee e[5];`, read 5 records in a loop, and print only those where `e[i].salary > 50000`.',
        program: `#include <stdio.h>

struct Employee {
    char name[40];
    char address[50];
    float salary;
};

int main() {
    struct Employee e[5];
    int i;

    for (i = 0; i < 5; i++) {
        printf("Employee %d (name address salary): ", i + 1);
        scanf("%s %s %f", e[i].name, e[i].address, &e[i].salary);
    }

    printf("\\nEmployees with Salary > 50000:\\n");
    for (i = 0; i < 5; i++) {
        if (e[i].salary > 50000.0) {
            printf("%s\\t%s\\t%.2f\\n", e[i].name, e[i].address, e[i].salary);
        }
    }
    return 0;
}`,
        output: `Employee 1 (name address salary): Ramesh Pokhara 62000
Employee 2 (name address salary): Sita Lalitpur 45000
Employee 3 (name address salary): Bikash Biratnagar 55000
Employee 4 (name address salary): Anita Patan 48000
Employee 5 (name address salary): Kiran Dharan 71000

Employees with Salary > 50000:
Ramesh  Pokhara     62000.00
Bikash  Biratnagar  55000.00
Kiran   Dharan      71000.00`,
        explanation:
          '`&` is omitted before `e[i].name` and `e[i].address` because `char` arrays automatically pass their base address to `scanf()`, while `&e[i].salary` needs `&`.',
        examTip:
          'Do not forget the `(1 mark)` definition + syntax part at the top of your answer before writing the code!',
      },
    },
    {
      id: 'ch8-b-2',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 8 · 8.8 Passing Structure to Function (50 Students > 24)',
      importanceReason:
        'Asked in 2081 Kartik CT 101 Q8 (1+5 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Kartik Q8(1+5)'],
        appearancesSummary: 'Verified in 2081 Kartik CT 101',
      },
      question:
        'How can a structure be passed to a function? Write a C program to read `name`, `roll`, `section`, and `marks` of 50 students and display the details of students who scored more than 24 marks.',
      programmingSolution: {
        concept:
          'A structure can be passed to a function **by value** (`void show(struct Student s)`), **by pointer** (`void show(struct Student *p)`), or as an **array of structures** (`void filter(struct Student s[], int n)`).',
        program: `#include <stdio.h>
#define N 50

struct Student {
    char name[40];
    int roll;
    char section;
    float marks;
};

void displayPassed(struct Student s[], int n) {
    int i;
    printf("\\nStudents scoring > 24 marks:\\n");
    for (i = 0; i < n; i++) {
        if (s[i].marks > 24.0) {
            printf("Name: %s | Roll: %d | Sec: %c | Marks: %.2f\\n",
                   s[i].name, s[i].roll, s[i].section, s[i].marks);
        }
    }
}

int main() {
    struct Student s[N];
    int i;

    for (i = 0; i < N; i++) {
        printf("Student %d (name roll section marks): ", i + 1);
        scanf("%s %d %c %f", s[i].name, &s[i].roll, &s[i].section, &s[i].marks);
    }

    displayPassed(s, N);
    return 0;
}`,
        output: `Student 1 (name roll section marks): Rohan 12 A 41.5
Student 2 (name roll section marks): Mina 13 B 21.0
... (up to 50 students)

Students scoring > 24 marks:
Name: Rohan | Roll: 12 | Sec: A | Marks: 41.50`,
        explanation:
          'Notice `" %c"` or `scanf("%s %d %c %f", ...)`: leaving a space after `%d` skips whitespace before reading the single character `section`.',
        examTip:
          'Using `" %c"` (or space before `%c` inside `"%s %d %c %f"`) prevents `scanf` from reading leftover spaces as the section letter.',
      },
    },
    {
      id: 'ch8-b-3',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 8 · 8.8 Struct BOOK maxPrice() Function',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q8 (6 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Baishakh Q8(6)'],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101',
      },
      question:
        'Write a C program to define a structure `BOOK` with members `Name` and `Price`. Input records of 10 books in `main()` and pass the entire structure array to a user-defined function `maxPrice()` to display the record with the maximum price.',
      programmingSolution: {
        concept:
          'Read 10 `struct BOOK` elements in `main()`, pass the array `b` and size `10` to `void maxPrice(struct BOOK b[], int n)`, track `maxIdx`, and display `b[maxIdx]`.',
        program: `#include <stdio.h>
#define N 10

struct BOOK {
    char Name[50];
    float Price;
};

void maxPrice(struct BOOK b[], int n) {
    int i, maxIdx = 0;
    for (i = 1; i < n; i++) {
        if (b[i].Price > b[maxIdx].Price) {
            maxIdx = i;
        }
    }
    printf("\\nBook with Maximum Price:\\n");
    printf("Name : %s\\nPrice: %.2f\\n", b[maxIdx].Name, b[maxIdx].Price);
}

int main() {
    struct BOOK b[N];
    int i;

    for (i = 0; i < N; i++) {
        printf("Book %d (Name Price): ", i + 1);
        scanf("%s %f", b[i].Name, &b[i].Price);
    }

    maxPrice(b, N);
    return 0;
}`,
        output: `Book 1 (Name Price): C_Primer 650
Book 2 (Name Price): Let_Us_C 480
... (up to 10 books)

Book with Maximum Price:
Name : C_Primer
Price: 650.00`,
        explanation:
          'Passing `b` passes the entire array of 10 `BOOK` structs by reference (base address), avoiding memory duplication.',
        examTip:
          'Always match exact member names requested in the question (`Name` and `Price`, or `NAME`, `CRN`, `TOTAL_MARKS`).',
      },
    },
    {
      id: 'ch8-a-3',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '6–8 Marks',
      chapterTopic: 'Ch. 8 · 8.4 Sorting Array of Structures',
      importanceReason:
        'Classic CT 401 question repeated across 2083 Baishakh Q6b (100 Person records by salary), 2082 Baishakh Q8 (Student by marks), 2073 Chaitra Q7, and 2069 Chaitra Q6.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2083 Baishakh Q6b',
          'CT 401: 2082 Baishakh Q8',
          'CT 401: 2073 Chaitra Q7',
          'CT 401: 2069 Chaitra Q6',
        ],
        appearancesSummary: 'Verified in 4 CT 401 sessions (including 2083 & 2082)',
      },
      question:
        'Write a C program using an array of structures (`Person` with `name`, `id`, `salary`) to read `n` records and sort them in descending order of salary.',
      programmingSolution: {
        concept:
          'Use Bubble Sort on `struct Person p[]`. Compare `p[j].salary < p[j + 1].salary` and swap whole structures in one line using `temp = p[j];`.',
        program: `#include <stdio.h>

struct Person {
    int id;
    char name[40];
    float salary;
};

int main() {
    struct Person p[100], temp;
    int n, i, j;

    printf("Enter number of records: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Person %d (id name salary): ", i + 1);
        scanf("%d %s %f", &p[i].id, p[i].name, &p[i].salary);
    }

    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (p[j].salary < p[j + 1].salary) {
                temp = p[j];
                p[j] = p[j + 1];
                p[j + 1] = temp;
            }
        }
    }

    printf("\\nSorted by Salary (Descending):\\n");
    for (i = 0; i < n; i++) {
        printf("%d\\t%s\\t%.2f\\n", p[i].id, p[i].name, p[i].salary);
    }
    return 0;
}`,
        output: `Enter number of records: 3
Person 1 (id name salary): 101 Hari 45000
Person 2 (id name salary): 102 Gita 68000
Person 3 (id name salary): 103 Ram 52000

Sorted by Salary (Descending):
102 Gita    68000.00
103 Ram     52000.00
101 Hari    45000.00`,
        explanation:
          'In C, assigning `temp = p[j]` copies all fields (`id`, `name`, `salary`) together, so you do not need `strcpy()` for each member during sorting.',
        examTip:
          'For alphabetical sorting by `name`, replace the `if` condition with `if (strcmp(p[j].name, p[j + 1].name) > 0)`.',
      },
    },
    {
      id: 'ch8-a-4',
      tier: 'A. Repeated Verified Past Question',
      category: 'Long Answer',
      priority: 'High',
      marks: '6–8 Marks',
      chapterTopic: 'Ch. 8 · 8.8 Adding Distances (Feet/Inches) via Structure & Function',
      importanceReason:
        'Repeated CT 401 question (2082 Shrawan Q6, 2075 Ashwin Q6, 2074 Ashwin Q7, 2068 Shrawan Q6) testing structure return from functions.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2082 Shrawan Q6',
          'CT 401: 2075 Ashwin Q6',
          'CT 401: 2074 Ashwin Q7',
          'CT 401: 2068 Shrawan Q6',
        ],
        appearancesSummary: 'Verified in 4 CT 401 sessions (including 2082 Shrawan)',
      },
      question:
        'Write a C program to add two distances (in feet and inches) using a structure and a user-defined function that returns the resulting structure.',
      programmingSolution: {
        concept:
          'Since 12 inches = 1 foot, add inches first, carry extra feet via `res.feet = a.feet + b.feet + res.inches / 12;`, and keep remainder `res.inches %= 12;`.',
        program: `#include <stdio.h>

struct Distance {
    int feet;
    int inches;
};

struct Distance addDistance(struct Distance d1, struct Distance d2) {
    struct Distance res;
    res.inches = d1.inches + d2.inches;
    res.feet = d1.feet + d2.feet + (res.inches / 12);
    res.inches = res.inches % 12;
    return res;
}

int main() {
    struct Distance a, b, sum;
    printf("Enter 1st distance (feet inches): ");
    scanf("%d %d", &a.feet, &a.inches);
    printf("Enter 2nd distance (feet inches): ");
    scanf("%d %d", &b.feet, &b.inches);

    sum = addDistance(a, b);
    printf("Total Distance = %d feet %d inches\\n", sum.feet, sum.inches);
    return 0;
}`,
        output: `Enter 1st distance (feet inches): 5 9
Enter 2nd distance (feet inches): 3 8
Total Distance = 9 feet 5 inches`,
        explanation:
          '9 + 8 = 17 inches = 1 foot 5 inches. Adding 1 carry foot to 5 + 3 gives 9 feet 5 inches.',
        examTip:
          'If asked to add two **complex numbers** (`real`, `imag`) instead, simply write `res.real = a.real + b.real; res.imag = a.imag + b.imag;` with no carry step!',
      },
    },
    {
      id: 'ch8-a-5',
      tier: 'A. Repeated Verified Past Question',
      category: '2 Marks',
      priority: 'High',
      marks: '2–4 Marks',
      chapterTopic: 'Ch. 8 · 8.1 & 8.2 Array vs Structure & Dot vs Arrow',
      importanceReason:
        'Repeated short theory questions across CT 401 (2081 Bhadra Q8, 2074 Chaitra Q6a, 2072 Kartik Q6b, 2072 Chaitra Q6a).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2081 Bhadra Q8',
          'CT 401: 2074 Chaitra Q6a',
          'CT 401: 2072 Kartik Q6b',
          'CT 401: 2072 Chaitra Q6a',
        ],
        appearancesSummary: 'Verified in 4 CT 401 sessions',
      },
      question:
        'Differentiate between: (a) Array and Structure, and (b) Dot (`.`) operator and Arrow (`->`) operator.',
      answerMarkdown: `### (a) Array vs. Structure
| Basis | Array | Structure (\`struct\`) |
| :--- | :--- | :--- |
| **Data Types** | **Homogeneous** (all elements same type) | **Heterogeneous** (members can differ) |
| **Access Method** | Index (\`arr[0]\`) | Member name (\`s.roll\`) |
| **Keyword** | No special keyword | Uses \`struct\` keyword |

### (b) Dot (\`.\`) vs. Arrow (\`->\`) Operator
- **Dot (\`.\`) Operator:** Accesses members through a **normal structure variable** (e.g., \`s1.roll = 10;\`).
- **Arrow (\`->\`) Operator:** Accesses members through a **pointer to a structure** (e.g., \`ptr->roll = 10;\`, which means \`(*ptr).roll = 10;\`).`,
    },
  ],
};
