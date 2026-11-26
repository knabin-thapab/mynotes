import { TextbookChapter } from '../../types/textbook';

export const chapter9: TextbookChapter = {
  id: 'chapter-9',
  number: 9,
  title: 'File Management',
  hours: 4,
  priority: 'High',
  priorityRationale:
    '4 of 45 lecture hours + Lab 10; appeared in 5/5 (100%) ENCT 101 papers (5–6 marks each) and 30/30 CT 401 papers, making it one of the most predictable 5–6 mark sections on the exam.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '30 / 30 papers (100%)',
    typicalMarks: '5–6 Marks (ENCT 101) · 6–8 Marks (CT 401)',
    repeatedTopics: [
      'File opening modes ("r", "w", "a", "r+", "w+", "a+") & significance of FILE pointer',
      'Copying contents of source.txt to destination.txt',
      'Text file vs. Binary file comparison',
      'Writing/reading student, employee, or vehicle records to .txt or .dat files',
      'Filtering records from file (salary > 50,000, odd/even separation)',
      'Random file access (fseek, ftell, rewind) & error handling',
    ],
    prepareFirst: [
      'File opening modes + copying source.txt to destination.txt (2082 Chaitra Q10, 2081 Kartik Q9, CT 401 2082 Baishakh Q10)',
      'Text vs Binary file + writing 5 students to student.txt (2082 Kartik Q11, CT 401 2081 Bhadra Q10)',
      'Writing string to test.txt and reading back (2081 Chaitra Q11) & struct VEHICLE to vehicle.dat (2081 Baishakh Q9)',
    ],
    lowerPriorityTopics: [
      'Complex random-update offset arithmetic if short on time (still memorize fseek/ftell/rewind definitions)',
    ],
  },
  summary:
    'Covers permanent file storage, text vs binary files, file opening modes, fopen/fclose, character/string/formatted/record file I/O, random access (fseek, ftell, rewind), and error handling.',
  topics: [
    {
      id: '9.1',
      code: '9.1',
      title: 'Introduction to File Management',
      definition:
        'A file is a collection of related data stored permanently on secondary storage (hard disk/SSD). File management in C uses a `FILE *` pointer from `<stdio.h>` to create, read, update, and close files.',
      importantPoints: [
        'Variables in RAM vanish when the program ends; files preserve data permanently.',
        '`FILE` is a predefined structure in `<stdio.h>` that tracks buffer state, current read/write position, and error/EOF flags.',
      ],
    },
    {
      id: '9.2',
      code: '9.2',
      title: 'Binary and Text File in C',
      definition:
        'A text file stores data as human-readable ASCII characters separated by newlines, whereas a binary file stores exact raw memory bytes (`0`s and `1`s) without translation.',
      explanation: `| Feature | Text File (\`.txt\`, \`.c\`) | Binary File (\`.bin\`, \`.dat\`) |
| :--- | :--- | :--- |
| **Storage Format** | Human-readable ASCII characters | Raw binary memory bytes |
| **Functions Used** | \`fprintf\`, \`fscanf\`, \`fgetc\`, \`fgets\` | \`fwrite\`, \`fread\` |
| **Modes** | \`"r"\`, \`"w"\`, \`"a"\`, \`"r+"\` | \`"rb"\`, \`"wb"\`, \`"ab"\`, \`"rb+"\` |
| **Speed & Size** | Slightly larger/slower (text conversion) | Faster & compact (no conversion) |`,
    },
    {
      id: '9.3',
      code: '9.3',
      title: 'File Opening Modes',
      definition:
        'The mode string passed to `fopen(filename, mode)` specifies whether the file is opened for reading, writing, appending, or both.',
      explanation: `| Mode | Purpose | If File Exists | If File Does Not Exist |
| :---: | :--- | :--- | :--- |
| **\`"r"\`** | Read only | Opens at start | Returns \`NULL\` |
| **\`"w"\`** | Write only | **Erases old contents!** | Creates new file |
| **\`"a"\`** | Append (add at end) | Preserves data, writes at end | Creates new file |
| **\`"r+"\`** | Read & Write | Opens at start (no erase) | Returns \`NULL\` |
| **\`"w+"\`** | Write & Read | **Erases old contents!** | Creates new file |
| **\`"a+"\`** | Read & Append | Reads anywhere, writes at end | Creates new file |

*(Add \`b\` like \`"rb"\`, \`"wb"\`, \`"ab"\` for binary files.)*`,
    },
    {
      id: '9.4',
      code: '9.4',
      title: 'Defining, Opening and Closing a File',
      definition:
        'Opening a file connects a `FILE *fp` pointer to a disk file using `fopen()`, and closing releases the file buffer safely using `fclose(fp)`.',
      syntax: `FILE *fp;
fp = fopen("data.txt", "w");
if (fp == NULL) {
    printf("Error opening file!\\n");
    return 1;
}
// ... read or write ...
fclose(fp);`,
      importantPoints: [
        'Always check `if (fp == NULL)` right after `fopen()` before reading or writing.',
        'Always call `fclose(fp)` to flush buffered output to disk.',
      ],
    },
    {
      id: '9.5.1',
      code: '9.5.1',
      title: 'File I/O: Character I/O (fputc(), fgetc())',
      definition:
        '`fputc(ch, fp)` writes one character to a file, and `fgetc(fp)` reads one character from a file, returning `EOF` when the end of the file is reached.',
      syntax: `int ch;
while ((ch = fgetc(src)) != EOF) {
    fputc(ch, dst);
}`,
      importantPoints: [
        'Declare `ch` as `int` (not `char`) because `EOF` is `-1` and `fgetc()` returns an `int`.',
        'Never write `while (!feof(fp))` before reading—it causes the last character or line to be processed twice.',
      ],
    },
    {
      id: '9.5.2',
      code: '9.5.2',
      title: 'File I/O: String I/O (fgets(), fputs())',
      definition:
        '`fputs(str, fp)` writes a string to a file, and `fgets(str, size, fp)` reads a line of up to `size - 1` characters (including spaces and newline) until `NULL` at end-of-file.',
      syntax: `fputs("IOE Engineering\\n", fp);
while (fgets(line, sizeof(line), fp) != NULL) {
    printf("%s", line);
}`,
    },
    {
      id: '9.5.3',
      code: '9.5.3',
      title: 'File I/O: Formatted I/O (fscanf(), fprintf())',
      definition:
        '`fprintf(fp, "format", ...)` writes formatted text (like `printf`) into a file, and `fscanf(fp, "format", ...)` reads formatted values (like `scanf`) from a file.',
      syntax: `fprintf(fp, "%s %d %.2f\\n", name, roll, marks);
while (fscanf(fp, "%s %d %f", name, &roll, &marks) == 3) {
    printf("%s %d %.2f\\n", name, roll, marks);
}`,
    },
    {
      id: '9.5.4',
      code: '9.5.4',
      title: 'File I/O: Record I/O (fwrite(), fread())',
      definition:
        '`fwrite()` and `fread()` transfer fixed-size blocks of raw bytes (commonly `struct` records) directly between RAM and binary files.',
      syntax: `fwrite(&s, sizeof(struct Student), 1, fp);  // Write 1 record
fread(&s, sizeof(struct Student), 1, fp);   // Read 1 record (returns 1 if success)`,
      importantPoints: [
        'Always open the file in binary mode (`"wb"`, `"rb"`, `"ab"`) when using `fwrite()` / `fread()`.',
        'Parameters in order: `(address_of_data, size_of_each_item, number_of_items, file_pointer)`.',
      ],
    },
    {
      id: '9.6',
      code: '9.6',
      title: 'Overview of Random File Access',
      definition:
        'Random access lets you jump directly to any byte position in a file without reading sequentially from the start, using `fseek()`, `ftell()`, and `rewind()`.',
      explanation: `| Function | Purpose |
| :--- | :--- |
| \`fseek(fp, offset, origin)\` | Moves file pointer by \`offset\` bytes from \`origin\` |
| \`ftell(fp)\` | Returns current byte offset from start (\`long\`) |
| \`rewind(fp)\` | Resets file pointer back to byte \`0\` (beginning) |

**Origins for \`fseek\`:** \`SEEK_SET\` (\`0\`, start of file), \`SEEK_CUR\` (\`1\`, current position), \`SEEK_END\` (\`2\`, end of file).`,
    },
    {
      id: '9.7',
      code: '9.7',
      title: 'Error Handling in File Operations',
      definition:
        'File error handling detects missing files, permission failures, read/write errors, and end-of-file conditions cleanly using `NULL` checks, `ferror(fp)`, `feof(fp)`, and `perror()`.',
      importantPoints: [
        '`if (fp == NULL)`: detects failure to open a file.',
        '`feof(fp)`: returns non-zero *after* a read hits end-of-file.',
        '`ferror(fp)`: returns non-zero if a hardware/stream read-write error occurred.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch9-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '5–6 Marks',
      chapterTopic: 'Ch. 9 · 9.3 & 9.5.1 File Modes, FILE Pointer & Copy source.txt to destination.txt',
      importanceReason:
        'Asked in 2082 Chaitra ENCT 101 Q10 (2+4), 2081 Kartik CT 101 Q9 (1+4), and CT 401 (2082 Baishakh Q10, 2074 Chaitra Q8, 2072 Chaitra Q7b).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Chaitra Q10(2+4)',
          'CT 101: 2081 Kartik Q9(1+4)',
          'CT 401: 2082 Baishakh Q10',
          'CT 401: 2074 Chaitra Q8',
        ],
        appearancesSummary: 'Verified in 2 ENCT 101 & multiple CT 401 papers',
      },
      question:
        'Explain any two file opening modes (and the significance of the `FILE` pointer). Write a C program to copy the contents of `"source.txt"` into `"destination.txt"`.',
      programmingSolution: {
        concept:
          '**Significance of `FILE *`:** `FILE` is a predefined structure in `<stdio.h>` that tracks the buffer, file position, and error flags; `FILE *fp` links our program to the OS file stream.\n**Two File Opening Modes:**\n- **`"r"` (Read):** Opens an existing text file for reading; returns `NULL` if missing.\n- **`"w"` (Write):** Creates a new text file for writing, or erases existing content if it already exists.',
        program: `#include <stdio.h>

int main() {
    FILE *src, *dst;
    int ch;

    src = fopen("source.txt", "r");
    if (src == NULL) {
        printf("Error: Cannot open source.txt!\\n");
        return 1;
    }

    dst = fopen("destination.txt", "w");
    if (dst == NULL) {
        printf("Error: Cannot create destination.txt!\\n");
        fclose(src);
        return 1;
    }

    while ((ch = fgetc(src)) != EOF) {
        fputc(ch, dst);
    }

    printf("File copied successfully from source.txt to destination.txt.\\n");
    fclose(src);
    fclose(dst);
    return 0;
}`,
        output: `File copied successfully from source.txt to destination.txt.`,
        explanation:
          '`fgetc(src)` returns the next character as an `int` (or `EOF = -1` at the end). Each character is immediately written to `dst` using `fputc(ch, dst)`. Both pointers are closed cleanly with `fclose()`.',
        examTip:
          'Never write `while (!feof(src))` before `fgetc()`—that causes an extra junk character (`ÿ`) at the end of `destination.txt`. Always use `while ((ch = fgetc(src)) != EOF)` and make `ch` an `int`.',
      },
    },
    {
      id: 'ch9-a-2',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'Very High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 9 · 9.2 & 9.5.3 Text vs Binary File & student.txt',
      importanceReason:
        'Asked in 2082 Kartik ENCT 101 Q11 (3+3) and repeated across CT 401 (2082 Baishakh Q10, 2081 Bhadra Q10, 2080 Baishakh Q8a, 2069 Chaitra Q8a).',
      verifiedSource: {
        curriculum: 'Both ENCT 101 & CT 401',
        sessions: [
          'ENCT 101: 2082 Kartik Q11(3+3)',
          'CT 401: 2082 Baishakh Q10',
          'CT 401: 2081 Bhadra Q10',
          'CT 401: 2080 Baishakh Q8a',
        ],
        appearancesSummary: 'Verified in 2082 Kartik ENCT 101 & 4 CT 401 papers',
      },
      question:
        'Differentiate between a text file and a binary file. Write a C program to enter `name`, `roll_number`, and `marks` of 5 students from the keyboard and write them into `"student.txt"`.',
      programmingSolution: {
        concept:
          '**Text File vs. Binary File:**\n- **Text File (`.txt`):** Stores human-readable ASCII characters; uses `"r"/"w"/"a"` modes and `fprintf`/`fscanf`; slightly larger and slower due to ASCII conversion.\n- **Binary File (`.dat`/`.bin`):** Stores raw memory bytes (`0`s and `1`s) as in RAM; uses `"rb"/"wb"/"ab"` modes and `fread`/`fwrite`; faster and more compact.',
        program: `#include <stdio.h>

struct Student {
    char name[40];
    int roll_number;
    float marks;
};

int main() {
    FILE *fp;
    struct Student s;
    int i;

    fp = fopen("student.txt", "w");
    if (fp == NULL) {
        printf("Cannot open student.txt!\\n");
        return 1;
    }

    for (i = 0; i < 5; i++) {
        printf("Student %d (name roll_number marks): ", i + 1);
        scanf("%s %d %f", s.name, &s.roll_number, &s.marks);
        fprintf(fp, "%s %d %.2f\\n", s.name, s.roll_number, s.marks);
    }

    fclose(fp);
    printf("All 5 student records saved to student.txt.\\n");
    return 0;
}`,
        output: `Student 1 (name roll_number marks): Aarav 1 88.5
Student 2 (name roll_number marks): Bina 2 91.0
Student 3 (name roll_number marks): Kiran 3 76.5
Student 4 (name roll_number marks): Nisha 4 82.0
Student 5 (name roll_number marks): Suman 5 79.5
All 5 student records saved to student.txt.`,
        explanation:
          'Opens `"student.txt"` in `"w"` text mode, reads each student’s `name`, `roll_number`, and `marks`, writes each record on its own line via `fprintf()`, and closes the file.',
        examTip:
          'Write the comparison in a 3-row table (`Storage`, `Functions`, `Modes & Speed`) to earn full 3 marks for the theory part quickly.',
      },
    },
    {
      id: 'ch9-b-1',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 9 · 9.3 & 9.5.2 Write String to test.txt and Read Back',
      importanceReason:
        'Asked in 2081 Chaitra ENCT 101 Q11 (2+3 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q11(2+3)'],
        appearancesSummary: 'Verified in 2081 Chaitra ENCT 101',
      },
      question:
        'Explain any two file opening modes in C. Write a C program to create a file named `"test.txt"`, write the text `"We are enjoying C-programming"` into it, and display the contents back onto the console screen.',
      programmingSolution: {
        concept:
          '**Modes:** `"w"` creates/overwrites a file for writing; `"r"` opens an existing file for reading (or use `"a"` to append at the end). First open in `"w"` mode, write via `fputs()`, close it, then reopen in `"r"` mode and print.',
        program: `#include <stdio.h>

int main() {
    FILE *fp;
    char text[100];

    fp = fopen("test.txt", "w");
    if (fp == NULL) {
        printf("Cannot create test.txt!\\n");
        return 1;
    }
    fputs("We are enjoying C-programming", fp);
    fclose(fp);

    fp = fopen("test.txt", "r");
    if (fp == NULL) {
        printf("Cannot read test.txt!\\n");
        return 1;
    }
    printf("File content: ");
    while (fgets(text, sizeof(text), fp) != NULL) {
        printf("%s", text);
    }
    printf("\\n");
    fclose(fp);
    return 0;
}`,
        output: `File content: We are enjoying C-programming`,
        explanation:
          'Closing `fp` after writing flushes the output buffer to disk so that reopening in `"r"` mode reads the complete string cleanly via `fgets()`.',
        examTip:
          'Always `fclose(fp)` between writing (`"w"`) and reading (`"r"`). Trying to read right after `"w"` without closing or reopening in `"w+"` + `rewind()` fails!',
      },
    },
    {
      id: 'ch9-b-2',
      tier: 'B. Recently Asked Question',
      category: 'Programming',
      priority: 'High',
      marks: '5 Marks',
      chapterTopic: 'Ch. 9 · 9.5.4 Modes w/a & Struct VEHICLE to vehicle.dat',
      importanceReason:
        'Asked in 2081 Baishakh CT 101 Q9 (1+4 marks) combining `"w"` vs `"a"` mode and writing struct records to `"vehicle.dat"`.',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Baishakh Q9(1+4)'],
        appearancesSummary: 'Verified in 2081 Baishakh CT 101',
      },
      question:
        'Explain the purpose of `"w"` and `"a"` modes in a text file. Define a structure `VEHICLE` with members `year` and `brandName`, read `n` records from the user, and write them to a file `"vehicle.dat"`.',
      programmingSolution: {
        concept:
          '**`"w"` vs `"a"`:** `"w"` creates a new file or **erases old contents** if the file exists; `"a"` (append) **preserves old contents** and writes new data at the end. Use `"wb"` with `fwrite()` for `.dat` binary records.',
        program: `#include <stdio.h>

struct VEHICLE {
    int year;
    char brandName[40];
};

int main() {
    FILE *fp;
    struct VEHICLE v;
    int n, i;

    fp = fopen("vehicle.dat", "wb");
    if (fp == NULL) {
        printf("Cannot open vehicle.dat!\\n");
        return 1;
    }

    printf("Enter number of vehicles: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        printf("Vehicle %d (year brandName): ", i + 1);
        scanf("%d %s", &v.year, v.brandName);
        fwrite(&v, sizeof(struct VEHICLE), 1, fp);
    }

    fclose(fp);
    printf("%d vehicle records written to vehicle.dat.\\n", n);
    return 0;
}`,
        output: `Enter number of vehicles: 2
Vehicle 1 (year brandName): 2022 Toyota
Vehicle 2 (year brandName): 2024 Honda
2 vehicle records written to vehicle.dat.`,
        explanation:
          '`fwrite(&v, sizeof(struct VEHICLE), 1, fp);` writes one complete `VEHICLE` struct block directly to `"vehicle.dat"` on each iteration.',
        examTip:
          'When a question asks for a `.dat` file with a `struct`, `"wb"` + `fwrite()` is the clean binary-record approach.',
      },
    },
    {
      id: 'ch9-a-3',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '6–8 Marks',
      chapterTopic: 'Ch. 9 · 9.5.3 Reading & Filtering Records from File',
      importanceReason:
        'Classic CT 401 file filtering question (2082 Shrawan Q8 employee.txt salary > 50000, 2078 Kartik Q10 manager, 2069 Ashad Q8 ioe.txt marks >= 40).',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2082 Shrawan Q8',
          'CT 401: 2078 Kartik Q10',
          'CT 401: 2069 Ashad Q8',
        ],
        appearancesSummary: 'Verified in 3 CT 401 sessions (including 2082 Shrawan)',
      },
      question:
        'Write a C program to read employee records (`name`, `post`, `salary`) from an existing file `"employee.txt"` and display only those employees whose salary is greater than 50,000.',
      programmingSolution: {
        concept:
          'Open `"employee.txt"` in `"r"` mode and read all 3 fields using `while (fscanf(fp, "%s %s %f", name, post, &salary) == 3)`. Print only when `salary > 50000`.',
        program: `#include <stdio.h>

int main() {
    FILE *fp;
    char name[40], post[40];
    float salary;

    fp = fopen("employee.txt", "r");
    if (fp == NULL) {
        printf("Cannot open employee.txt!\\n");
        return 1;
    }

    printf("Employees with Salary > 50000:\\n");
    while (fscanf(fp, "%s %s %f", name, post, &salary) == 3) {
        if (salary > 50000.0) {
            printf("%s\\t%s\\t%.2f\\n", name, post, salary);
        }
    }

    fclose(fp);
    return 0;
}`,
        output: `Employees with Salary > 50000:
Hari    Manager     65000.00
Sita    Engineer    58000.00`,
        explanation:
          'Checking `fscanf(...) == 3` guarantees the loop stops cleanly at end-of-file without printing a duplicate last line.',
        examTip:
          'If asked to match a string like `post == "manager"`, remember to use `#include <string.h>` and `strcmp(post, "manager") == 0`.',
      },
    },
    {
      id: 'ch9-a-4',
      tier: 'A. Repeated Verified Past Question',
      category: 'Programming',
      priority: 'High',
      marks: '6 Marks',
      chapterTopic: 'Ch. 9 · 9.5.3 Separating Odd & Even Numbers into Files',
      importanceReason:
        'Repeated CT 401 problem (2081 Bhadra Q10, 2074 Ashwin Q8b) testing multiple simultaneous output file pointers.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: ['CT 401: 2081 Bhadra Q10', 'CT 401: 2074 Ashwin Q8b'],
        appearancesSummary: 'Verified in 2081 Bhadra & 2074 Ashwin CT 401',
      },
      question:
        'Write a C program to read `n` integers from the user (or `"data.txt"`) and write odd numbers to `"ODD.txt"` and even numbers to `"EVEN.txt"`.',
      programmingSolution: {
        concept:
          'Open two `FILE *` pointers (`oddFp` and `evenFp`) in `"w"` mode. For each number `num`, write to `evenFp` if `num % 2 == 0`, else write to `oddFp`.',
        program: `#include <stdio.h>

int main() {
    FILE *oddFp, *evenFp;
    int n, i, num;

    oddFp = fopen("ODD.txt", "w");
    evenFp = fopen("EVEN.txt", "w");
    if (oddFp == NULL || evenFp == NULL) {
        printf("Error opening output files!\\n");
        return 1;
    }

    printf("How many integers? ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        scanf("%d", &num);
        if (num % 2 == 0)
            fprintf(evenFp, "%d\\n", num);
        else
            fprintf(oddFp, "%d\\n", num);
    }

    fclose(oddFp);
    fclose(evenFp);
    printf("Numbers separated into ODD.txt and EVEN.txt.\\n");
    return 0;
}`,
        output: `How many integers? 5
10 7 4 9 12
Numbers separated into ODD.txt and EVEN.txt.`,
        explanation:
          'Even numbers (`10, 4, 12`) go to `EVEN.txt` and odd numbers (`7, 9`) go to `ODD.txt`. Both streams are closed afterward.',
        examTip:
          'If reading from an existing `"data.txt"`, open `dataFp = fopen("data.txt", "r")` and loop `while (fscanf(dataFp, "%d", &num) == 1)`.',
      },
    },
    {
      id: 'ch9-a-5',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'Medium',
      marks: '4–5 Marks',
      chapterTopic: 'Ch. 9 · 9.6 & 9.7 Random File Access & Error Handling',
      importanceReason:
        'Asked in CT 401 (2080 Baishakh Q8a, 2078 Bhadra Q9b, 2069 Chaitra Q8b) and explicitly listed in ENCT 101 topics 9.6–9.7.',
      verifiedSource: {
        curriculum: 'CT 401',
        sessions: [
          'CT 401: 2080 Baishakh Q8a',
          'CT 401: 2078 Bhadra Q9b',
          'CT 401: 2069 Chaitra Q8b',
        ],
        appearancesSummary: 'Verified in 3 CT 401 sessions',
      },
      question:
        'Explain random file access functions `fseek()`, `ftell()`, and `rewind()` in C, along with basic file error-handling checks.',
      answerMarkdown: `### 1. Random File Access Functions
| Function | Syntax | Purpose |
| :--- | :--- | :--- |
| **\`fseek()\`** | \`fseek(fp, offset, origin);\` | Moves file pointer by \`offset\` bytes from \`origin\` (\`SEEK_SET\`=0 start, \`SEEK_CUR\`=1 current, \`SEEK_END\`=2 end). |
| **\`ftell()\`** | \`long pos = ftell(fp);\` | Returns the current byte position of the file pointer from the beginning. |
| **\`rewind()\`** | \`rewind(fp);\` | Resets the file pointer back to byte \`0\` (the start of the file). |

**Example:** Jump directly to the 3rd \`struct Student\` record in a binary file:
\`\`\`c
fseek(fp, 2 * sizeof(struct Student), SEEK_SET);
\`\`\`

### 2. File Error Handling
- **\`if (fp == NULL)\`:** Checked right after \`fopen()\` to verify the file exists / can be opened without crashing.
- **\`feof(fp)\`:** Returns non-zero *after* an attempt to read past the end of file.
- **\`ferror(fp)\`:** Returns non-zero if a read/write hardware or stream error occurs.`,
    },
  ],
};
