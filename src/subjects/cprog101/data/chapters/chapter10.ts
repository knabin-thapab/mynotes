import { TextbookChapter } from '../../types/textbook';

export const chapter10: TextbookChapter = {
  id: 'chapter-10',
  number: 10,
  title: 'Recent Trends in Programming',
  hours: 2,
  priority: 'Low',
  priorityRationale:
    '2 of 45 lecture hours (smallest mark share: 2–4 marks per paper, no lab), yet appeared in 5/5 (100%) ENCT 101 papers as the closing question—making its 4 concise topics extremely high ROI for quick marks.',
  pastPaperStats: {
    enct101Frequency: '5 / 5 papers (100%)',
    ct401Frequency: '0 / 30 papers (0% — replaced FORTRAN from CT 401)',
    typicalMarks: '2–4 Marks (ENCT 101 Final Question)',
    repeatedTopics: [
      'Shortcomings of Procedure-Oriented Programming (POP) & POP vs. OOP',
      'Key features/pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction)',
      'Class and Object definitions with example',
      'Comparing a recent programming language (Python/C++) with C',
    ],
    prepareFirst: [
      'POP shortcomings & POP vs OOP comparison (2081 Chaitra Q12, 2081 Baishakh Q10)',
      'Any two OOP features: Encapsulation & Inheritance (2082 Kartik Q12)',
      'Class & Object with short example (2081 Kartik Q10)',
    ],
    lowerPriorityTopics: [
      'Deep C++ syntax (constructors, operator overloading, virtual functions — NOT in ENCT 101)',
    ],
  },
  summary:
    'Covers Object-Oriented Programming (OOP) fundamentals, definitions of Class, Method, and Object, POP vs OOP comparison, and comparing modern languages (Python/C++) with C.',
  topics: [
    {
      id: '10.1',
      code: '10.1',
      title: 'Introduction to Object-Oriented Programming (OOP)',
      definition:
        'Object-Oriented Programming (OOP) is a programming paradigm that organizes software around **objects**—bundles combining data (attributes) and behavior (methods)—rather than standalone functions acting on separate data.',
      explanation: `### Four Core Pillars of OOP
1. **Encapsulation:** Wrapping data and functions together into a single unit (class) and hiding internal details (data hiding via \`private\`).
2. **Abstraction:** Showing only essential features while hiding complex internal workings.
3. **Inheritance:** Allowing a new class (child/derived) to reuse properties and methods of an existing class (parent/base).
4. **Polymorphism:** Allowing one function name or operator to behave differently based on context (e.g., function overloading, overriding).`,
      importantPoints: [
        'OOP solves the security and maintenance problems of large procedural programs where global data can be modified accidentally by any function.',
      ],
    },
    {
      id: '10.2',
      code: '10.2',
      title: 'Definitions of Class, Method and Object in OOP',
      definition:
        'A **Class** is a user-defined blueprint specifying data members and functions. An **Object** is a real runtime instance created from a class. A **Method** is a function defined inside a class that operates on the object’s data.',
      codeExamples: [
        {
          question: 'Write a simple C++ program demonstrating a `Student` class with data members, a method, and an object.',
          concept:
            'In C++, `class Student` acts like a `struct` with built-in member functions (`display()`) and access specifiers (`private`, `public`).',
          language: 'cpp',
          program: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    int roll;
    string name;
public:
    void setData(int r, string n) {
        roll = r;
        name = n;
    }
    void display() {
        cout << "Roll: " << roll << ", Name: " << name << endl;
    }
};

int main() {
    Student s1;
    s1.setData(101, "Anil");
    s1.display();
    return 0;
}`,
          output: `Roll: 101, Name: Anil`,
          explanation:
            '`Student` is the **class**, `s1` is an **object**, and `setData()` / `display()` are **methods** accessed via `s1.display()`.',
          examTip:
            'Remember the simple analogy: **Class = Blueprint (no RAM)**, **Object = Actual Building (occupies RAM)**.',
        },
      ],
    },
    {
      id: '10.3',
      code: '10.3',
      title: 'Difference Between Procedure-Oriented and OOP',
      definition:
        'Procedure-Oriented Programming (POP) follows a top-down approach focused on functions, whereas Object-Oriented Programming (OOP) follows a bottom-up approach focused on data security and objects.',
      explanation: `| Basis | Procedure-Oriented (POP) | Object-Oriented (OOP) |
| :--- | :--- | :--- |
| **Focus** | Functions / Algorithms | **Data** & Objects |
| **Approach** | **Top-Down** | **Bottom-Up** |
| **Data Security** | Less secure (global data shared openly) | High security (data hiding via \`private\`) |
| **Code Reuse** | Limited (via function calls) | High (via **Inheritance**) |
| **Communication** | Function calls | Message passing between objects |
| **Examples** | **C**, Pascal | **C++**, Java, Python, C# |`,
    },
    {
      id: '10.4',
      code: '10.4',
      title: 'Overview of Other High-Level Programming Languages',
      definition:
        'Modern software engineering selects specialized high-level languages alongside C depending on performance, platform, web, or AI requirements.',
      explanation: `| Language | Primary Paradigm | Common Engineering Uses |
| :--- | :--- | :--- |
| **C++** | Multi-paradigm (OOP + C speed) | Game engines, system software, competitive coding |
| **Python** | Interpreted, OOP/Scripting | AI/Machine Learning, data science, automation |
| **Java** | Compiled to JVM bytecode, OOP | Enterprise backends, Android apps |
| **JavaScript / TypeScript** | Event-driven, Functional/OOP | Web frontends & Node.js servers |
| **Rust / Go** | Modern Systems Languages | Memory-safe OS tools, cloud servers |`,
      importantPoints: [
        'Despite newer languages, C remains the core language for embedded systems, OS kernels, and learning computer architecture.',
      ],
    },
  ],
  questions: [
    {
      id: 'ch10-a-1',
      tier: 'A. Repeated Verified Past Question',
      category: '5 Marks',
      priority: 'High',
      marks: '3–4 Marks',
      chapterTopic: 'Ch. 10 · 10.1 & 10.3 POP Shortcomings & POP vs OOP',
      importanceReason:
        'Asked in both 2081 Chaitra ENCT 101 Q12 (3 marks) and 2081 Baishakh CT 101 Q10 (1+3 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2081 Chaitra Q12(3)', 'CT 101: 2081 Baishakh Q10(1+3)'],
        appearancesSummary: 'Verified in 2 ENCT 101 papers',
      },
      question:
        'What are the shortcomings of Procedure-Oriented Programming (POP)? Differentiate between Procedure-Oriented Programming (POP) and Object-Oriented Programming (OOP).',
      answerMarkdown: `### Shortcomings of Procedure-Oriented Programming (POP)
- **Poor Data Security:** Global data is openly accessible and can be modified accidentally by any function.
- **Hard to Model Real-World Entities:** Separates data from the functions acting on it.
- **Poor Scalability & Reuse:** Large codebases become difficult to maintain without inheritance or encapsulation.

### POP vs. OOP Comparison
| Basis | Procedure-Oriented (POP) | Object-Oriented (OOP) |
| :--- | :--- | :--- |
| **Main Focus** | Functions / Algorithms | **Data** & Objects |
| **Design Approach** | **Top-Down** | **Bottom-Up** |
| **Data Security** | Weak (open global data) | Strong (data hiding via \`private\`) |
| **Code Reusability** | Low | High (via **Inheritance**) |
| **Examples** | C, Pascal | C++, Java, Python |`,
    },
    {
      id: 'ch10-b-1',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'Medium',
      marks: '4 Marks',
      chapterTopic: 'Ch. 10 · 10.4 Recent Programming Language vs C',
      importanceReason:
        'Asked in the most recent 2082 Chaitra ENCT 101 Q11 (4 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Chaitra Q11(4)'],
        appearancesSummary: 'Verified in 2082 Chaitra ENCT 101 Regular Paper',
      },
      question:
        'Compare any recent programming language (such as Python) with C, listing its advantages and limitations compared to C.',
      answerMarkdown: `**Comparison: Python vs. C**

| Feature | C | Python |
| :--- | :--- | :--- |
| **Translation** | **Compiled** directly to machine code | **Interpreted** line by line |
| **Typing** | Statically typed (\`int x = 5;\`) | Dynamically typed (\`x = 5\`) |
| **Paradigm** | Procedural (POP) | Multi-paradigm (OOP, Scripting, Functional) |
| **Memory Handling** | Manual (\`malloc\`/\`free\`, pointers) | Automatic garbage collection |

**Advantages of Python over C:**
1. **Shorter, Readable Code:** Tasks needing 20 lines in C take 3–5 lines in Python (no semicolons or manual variable types).
2. **Automatic Memory Management:** Eliminates pointer crashes and memory leaks.
3. **Rich Libraries & OOP:** Built-in support for AI/ML, web servers, and Object-Oriented Programming.

**Limitations of Python compared to C:**
1. **Slower Execution Speed:** Interpreted Python runs significantly slower than compiled C.
2. **Higher Memory Usage & Weak Hardware Access:** Cannot directly manipulate raw hardware registers or build OS kernels/embedded firmware as efficiently as C.`,
    },
    {
      id: 'ch10-b-2',
      tier: 'B. Recently Asked Question',
      category: '5 Marks',
      priority: 'Medium',
      marks: '3 Marks',
      chapterTopic: 'Ch. 10 · 10.1 Key Features of OOP',
      importanceReason:
        'Asked in 2082 Kartik ENCT 101 Q12 (3 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['ENCT 101: 2082 Kartik Q12(3)'],
        appearancesSummary: 'Verified in 2082 Kartik ENCT 101',
      },
      question:
        'Explain any two features of Object-Oriented Programming (OOP).',
      answerMarkdown: `Two core features of OOP are **Encapsulation** and **Inheritance** (you may also write **Polymorphism** or **Abstraction**):

1. **Encapsulation:**
   - Wrapping data (variables) and methods (functions) together into a single unit called a **class**.
   - Protects internal data from accidental outside modification by using \`private\` access control (data hiding).

2. **Inheritance:**
   - The mechanism by which a new class (**derived/child class**) acquires the properties and methods of an existing class (**base/parent class**).
   - Promotes **code reusability** and reduces duplication (e.g., \`Student\` and \`Teacher\` inherit common fields from \`Person\`).

*(Quick extra notes if asked for others: **Polymorphism** means "many forms"—one function or operator behaving differently depending on inputs; **Abstraction** means showing only essential details while hiding complex internal implementation.)*`,
    },
    {
      id: 'ch10-b-3',
      tier: 'B. Recently Asked Question',
      category: '2 Marks',
      priority: 'Medium',
      marks: '2 Marks',
      chapterTopic: 'Ch. 10 · 10.2 Class and Object with Example',
      importanceReason:
        'Asked directly in 2081 Kartik CT 101 Q10 (2 marks).',
      verifiedSource: {
        curriculum: 'ENCT 101',
        sessions: ['CT 101: 2081 Kartik Q10(2)'],
        appearancesSummary: 'Verified in 2081 Kartik CT 101',
      },
      question: 'Define `Class` and `Object` in OOP with a suitable example.',
      answerMarkdown: `- **Class:** A user-defined blueprint or template that groups data members (attributes) and member functions (methods). Defining a class allocates **no RAM**.
- **Object:** A real runtime variable/instance created from a class. Creating an object allocates **actual RAM**.

*(Memory trick: **Class** is the architectural house plan; **Object** is the physical house built from that plan.)*

**Example (C++):**
\`\`\`cpp
class Student {
public:
    int roll;
    void show() { cout << roll; }
};

int main() {
    Student s1;   // s1 is an Object of Class Student
    s1.roll = 10;
    s1.show();
    return 0;
}
\`\`\``,
    },
  ],
};
