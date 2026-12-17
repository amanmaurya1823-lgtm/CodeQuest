const mongoose = require("mongoose");
require("dotenv").config();

const Concept = require("./models/Concept");
const Quiz = require("./models/Quiz");

const seedQuiz = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const quizData = [
      {
        conceptTitle: "Introduction to Java",
        quizTitle: "Introduction to Java Quiz",

        questions: [
          {
            question: "What is Java?",
            options: [
              "A programming language",
              "A database",
              "An operating system",
              "A web browser",
            ],
            correctAnswer: 0,
            explanation:
              "Java is a high-level, object-oriented programming language.",
            points: 10,
          },

          {
            question:
              "Which keyword is used to create a class in Java?",
            options: [
              "function",
              "class",
              "struct",
              "object",
            ],
            correctAnswer: 1,
            explanation:
              "The class keyword is used to define a class in Java.",
            points: 10,
          },

          {
            question:
              "Which method is the entry point of a Java program?",
            options: [
              "start()",
              "run()",
              "main()",
              "execute()",
            ],
            correctAnswer: 2,
            explanation:
              "The main() method is the entry point of a Java program.",
            points: 10,
          },

          {
            question:
              "Which symbol is used to end a statement in Java?",
            options: [
              ".",
              ":",
              ";",
              ",",
            ],
            correctAnswer: 2,
            explanation:
              "A semicolon is used to terminate most Java statements.",
            points: 10,
          },

          {
            question:
              "Which of the following is used to print output in Java?",
            options: [
              "console.log()",
              "System.out.println()",
              "print()",
              "echo()",
            ],
            correctAnswer: 1,
            explanation:
              "System.out.println() is used to print output in Java.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Variables",
        quizTitle: "Variables Quiz",

        questions: [
          {
            question: "What is a variable?",
            options: [
              "A named memory location",
              "A programming language",
              "A loop",
              "A class only",
            ],
            correctAnswer: 0,
            explanation:
              "A variable is a named memory location used to store a value.",
            points: 10,
          },

          {
            question:
              "Which is a correct way to declare an integer variable?",
            options: [
              "integer age = 20;",
              "int age = 20;",
              "age int = 20;",
              "var int age;",
            ],
            correctAnswer: 1,
            explanation:
              "The correct Java syntax is int age = 20;.",
            points: 10,
          },

          {
            question:
              "Which part tells Java what type of data a variable stores?",
            options: [
              "Variable name",
              "Data type",
              "Operator",
              "Comment",
            ],
            correctAnswer: 1,
            explanation:
              "The data type specifies the type of value stored by a variable.",
            points: 10,
          },

          {
            question:
              "What is the value of age after this statement: int age = 20;?",
            options: [
              "10",
              "0",
              "20",
              "30",
            ],
            correctAnswer: 2,
            explanation:
              "The variable age is assigned the value 20.",
            points: 10,
          },

          {
            question:
              "Can the value of a variable be changed during program execution?",
            options: [
              "Yes",
              "No",
              "Only in comments",
              "Only in classes",
            ],
            correctAnswer: 0,
            explanation:
              "A normal variable can be assigned a new value.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Data Types",
        quizTitle: "Data Types Quiz",

        questions: [
          {
            question: "Which data type is used to store whole numbers?",
            options: [
              "int",
              "double",
              "char",
              "boolean",
            ],
            correctAnswer: 0,
            explanation:
              "The int data type is commonly used for whole numbers.",
            points: 10,
          },

          {
            question: "Which data type stores true or false?",
            options: [
              "int",
              "char",
              "boolean",
              "double",
            ],
            correctAnswer: 2,
            explanation:
              "The boolean data type stores true or false values.",
            points: 10,
          },

          {
            question: "Which data type stores a single character?",
            options: [
              "String",
              "char",
              "int",
              "boolean",
            ],
            correctAnswer: 1,
            explanation:
              "The char data type stores a single character.",
            points: 10,
          },

          {
            question:
              "Which data type can store decimal numbers such as 99.50?",
            options: [
              "boolean",
              "char",
              "double",
              "int",
            ],
            correctAnswer: 2,
            explanation:
              "double is commonly used to store decimal values.",
            points: 10,
          },

          {
            question: "Which of these is a primitive data type?",
            options: [
              "int",
              "String",
              "Scanner",
              "Student",
            ],
            correctAnswer: 0,
            explanation:
              "int is one of Java's primitive data types.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Operators",
        quizTitle: "Operators Quiz",

        questions: [
          {
            question: "Which operator is used for addition?",
            options: [
              "+",
              "-",
              "*",
              "/",
            ],
            correctAnswer: 0,
            explanation:
              "The + operator performs addition.",
            points: 10,
          },

          {
            question: "Which operator checks equality?",
            options: [
              "=",
              "==",
              "!=",
              ">",
            ],
            correctAnswer: 1,
            explanation:
              "The == operator compares two values for equality.",
            points: 10,
          },

          {
            question: "What is the result of 10 + 5?",
            options: [
              "5",
              "10",
              "15",
              "50",
            ],
            correctAnswer: 2,
            explanation:
              "The addition of 10 and 5 is 15.",
            points: 10,
          },

          {
            question:
              "Which operator is used for logical AND?",
            options: [
              "||",
              "&&",
              "!",
              "==",
            ],
            correctAnswer: 1,
            explanation:
              "The && operator represents logical AND.",
            points: 10,
          },

          {
            question:
              "Which operator increases a value by one?",
            options: [
              "--",
              "++",
              "+=",
              "**",
            ],
            correctAnswer: 1,
            explanation:
              "The ++ operator increments a value by one.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Conditional Statements",
        quizTitle: "Conditional Statements Quiz",

        questions: [
          {
            question:
              "Which statement is used to check a condition?",
            options: [
              "if",
              "for",
              "class",
              "import",
            ],
            correctAnswer: 0,
            explanation:
              "The if statement is used to execute code when a condition is true.",
            points: 10,
          },

          {
            question:
              "Which block executes when the if condition is false?",
            options: [
              "if",
              "else",
              "for",
              "try",
            ],
            correctAnswer: 1,
            explanation:
              "The else block executes when the if condition is false.",
            points: 10,
          },

          {
            question:
              "Which statement is useful for multiple fixed choices?",
            options: [
              "switch",
              "while",
              "break",
              "new",
            ],
            correctAnswer: 0,
            explanation:
              "switch is useful when selecting between multiple fixed choices.",
            points: 10,
          },

          {
            question:
              "What will be printed if marks = 75 and the condition is marks >= 40?",
            options: [
              "Fail",
              "Error",
              "Pass",
              "Nothing",
            ],
            correctAnswer: 2,
            explanation:
              "75 is greater than or equal to 40, so Pass is printed.",
            points: 10,
          },

          {
            question:
              "Which keyword provides another condition after if?",
            options: [
              "else if",
              "otherwise",
              "repeat",
              "case if",
            ],
            correctAnswer: 0,
            explanation:
              "else if allows another condition to be checked.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Loops",
        quizTitle: "Loops Quiz",

        questions: [
          {
            question: "What is the purpose of a loop?",
            options: [
              "To repeat code",
              "To create a class",
              "To import a package",
              "To create a variable only",
            ],
            correctAnswer: 0,
            explanation:
              "Loops are used to execute a block of code repeatedly.",
            points: 10,
          },

          {
            question:
              "Which loop is commonly used when the number of repetitions is known?",
            options: [
              "for",
              "if",
              "switch",
              "class",
            ],
            correctAnswer: 0,
            explanation:
              "A for loop is commonly used when the number of repetitions is known.",
            points: 10,
          },

          {
            question:
              "Which loop checks its condition before execution?",
            options: [
              "while",
              "do-while",
              "switch",
              "class",
            ],
            correctAnswer: 0,
            explanation:
              "The while loop checks its condition before executing the body.",
            points: 10,
          },

          {
            question:
              "Which loop executes at least once?",
            options: [
              "for",
              "while",
              "do-while",
              "if",
            ],
            correctAnswer: 2,
            explanation:
              "The do-while loop executes its body before checking the condition.",
            points: 10,
          },

          {
            question:
              "How many times does this loop run? for(int i=1; i<=5; i++)",
            options: [
              "3",
              "4",
              "5",
              "6",
            ],
            correctAnswer: 2,
            explanation:
              "The values are 1, 2, 3, 4 and 5, so it runs five times.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "Arrays",
        quizTitle: "Arrays Quiz",

        questions: [
          {
            question: "What is an array?",
            options: [
              "A collection of values of the same type",
              "A loop",
              "A class only",
              "A condition",
            ],
            correctAnswer: 0,
            explanation:
              "An array stores multiple values of the same data type.",
            points: 10,
          },

          {
            question:
              "What is the index of the first element in a Java array?",
            options: [
              "0",
              "1",
              "-1",
              "10",
            ],
            correctAnswer: 0,
            explanation:
              "Java array indexing starts at 0.",
            points: 10,
          },

          {
            question:
              "Which is a correct array declaration?",
            options: [
              "int[] numbers;",
              "array int numbers;",
              "numbers int[];",
              "int numbers array;",
            ],
            correctAnswer: 0,
            explanation:
              "int[] numbers; is a valid Java array declaration.",
            points: 10,
          },

          {
            question:
              "What is stored at numbers[0] for int[] numbers = {10,20,30}?",
            options: [
              "10",
              "20",
              "30",
              "0",
            ],
            correctAnswer: 0,
            explanation:
              "The first element is stored at index 0.",
            points: 10,
          },

          {
            question:
              "Can the size of a normal Java array change after creation?",
            options: [
              "Yes",
              "No",
              "Only automatically",
              "Only inside a loop",
            ],
            correctAnswer: 1,
            explanation:
              "A normal Java array has a fixed size after creation.",
            points: 10,
          },
        ],
      },

      {
        conceptTitle: "OOP Basics",
        quizTitle: "OOP Basics Quiz",

        questions: [
          {
            question: "What is a class?",
            options: [
              "A blueprint for creating objects",
              "A loop",
              "A data type only",
              "An operator",
            ],
            correctAnswer: 0,
            explanation:
              "A class is a blueprint or template for creating objects.",
            points: 10,
          },

          {
            question: "What is an object?",
            options: [
              "An instance of a class",
              "A keyword",
              "A loop",
              "A package",
            ],
            correctAnswer: 0,
            explanation:
              "An object is an instance of a class.",
            points: 10,
          },

          {
            question:
              "Which keyword is used to create an object?",
            options: [
              "class",
              "new",
              "object",
              "create",
            ],
            correctAnswer: 1,
            explanation:
              "The new keyword is used to create an object.",
            points: 10,
          },

          {
            question:
              "Which method can define an action performed by an object?",
            options: [
              "A method",
              "A comment",
              "A package",
              "An import",
            ],
            correctAnswer: 0,
            explanation:
              "Methods define actions or behavior in a class.",
            points: 10,
          },

          {
            question:
              "What does OOP stand for?",
            options: [
              "Object-Oriented Programming",
              "Open Operating Program",
              "Object Output Process",
              "Online Object Program",
            ],
            correctAnswer: 0,
            explanation:
              "OOP stands for Object-Oriented Programming.",
            points: 10,
          },
        ],
      },
    ];

    for (const quizDataItem of quizData) {
      const concept = await Concept.findOne({
        title: quizDataItem.conceptTitle,
      });

      if (!concept) {
        console.log(
          `Concept not found: ${quizDataItem.conceptTitle}`
        );
        continue;
      }

      // Remove old quiz for this concept
      await Quiz.deleteMany({
        concept: concept._id,
      });

      // Calculate total points automatically
      const totalPoints = quizDataItem.questions.reduce(
        (total, question) =>
          total + (question.points || 0),
        0
      );

      // Create quiz
      const quiz = await Quiz.create({
        concept: concept._id,
        title: quizDataItem.quizTitle,
        questions: quizDataItem.questions,
        totalPoints,
      });

      console.log(
        `Quiz created: ${quiz.title} | ${quiz.totalPoints} points`
      );
    }

    console.log("All Java quizzes inserted successfully");

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedQuiz();