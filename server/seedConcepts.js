const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./models/Course");
const Concept = require("./models/Concept");

const MONGO_URI = process.env.MONGO_URI;

const seedConcepts = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected");

    // Find the Java course
    const javaCourse = await Course.findOne({
      title: "Java Programming",
    });

    if (!javaCourse) {
      console.log("Java course not found");
      process.exit(1);
    }

    // Java concepts
    const concepts = [
      {
        course: javaCourse._id,
        title: "Introduction to Java",
        description:
          "Learn what Java is, its features, and how Java programs work.",

        content:
          "Java is a high-level, object-oriented programming language. It is widely used for developing desktop applications, web applications, mobile applications, and enterprise software. Java follows the principle of Write Once, Run Anywhere because Java programs run on the Java Virtual Machine (JVM).",

        syntax:
          'public class Main {\n    public static void main(String[] args) {\n        // Java code\n    }\n}',

        example:
          'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',

        output:
          "Hello, Java!",

        keyPoints: [
          "Java is a high-level programming language.",
          "Java is object-oriented.",
          "Java programs run using the JVM.",
          "Java is platform independent.",
          "The main() method is the starting point of a Java program.",
        ],

        order: 1,
      },

      {
        course: javaCourse._id,
        title: "Variables",
        description:
          "Learn how to store and use data using variables in Java.",

        content:
          "A variable is a named memory location used to store a value. Every variable in Java has a data type, a name, and a value. The value of a variable can be changed during program execution.",

        syntax:
          "dataType variableName = value;",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        System.out.println(age);\n    }\n}',

        output:
          "20",

        keyPoints: [
          "A variable stores a value.",
          "Every variable has a data type.",
          "A variable must have a valid name.",
          "The value of a variable can be changed.",
          "Example: int age = 20;",
        ],

        order: 2,
      },

      {
        course: javaCourse._id,
        title: "Data Types",
        description:
          "Learn primitive and non-primitive data types in Java.",

        content:
          "Data types specify what type of value a variable can store. Java data types are mainly divided into primitive and non-primitive types. Primitive types include int, float, double, char, boolean, byte, short, and long.",

        syntax:
          "dataType variableName = value;",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        double price = 99.50;\n        char grade = \'A\';\n        boolean passed = true;\n\n        System.out.println(age);\n        System.out.println(price);\n        System.out.println(grade);\n        System.out.println(passed);\n    }\n}',

        output:
          "20\n99.5\nA\ntrue",

        keyPoints: [
          "Data types define the type of data stored.",
          "Primitive types store simple values.",
          "Common types are int, double, char, and boolean.",
          "String is a commonly used non-primitive type.",
          "Choosing the correct data type helps manage data properly.",
        ],

        order: 3,
      },

      {
        course: javaCourse._id,
        title: "Operators",
        description:
          "Learn arithmetic, relational, logical, and other operators.",

        content:
          "Operators are symbols used to perform operations on values and variables. Java provides arithmetic, relational, logical, assignment, increment, decrement, and other operators.",

        syntax:
          "operand operator operand",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = 5;\n\n        System.out.println(a + b);\n        System.out.println(a - b);\n        System.out.println(a * b);\n        System.out.println(a > b);\n    }\n}',

        output:
          "15\n5\n50\ntrue",

        keyPoints: [
          "Arithmetic operators perform mathematical operations.",
          "Relational operators compare values.",
          "Logical operators combine conditions.",
          "Assignment operators assign values.",
          "Increment and decrement operators change a value by one.",
        ],

        order: 4,
      },

      {
        course: javaCourse._id,
        title: "Conditional Statements",
        description:
          "Learn how to make decisions using if, else, and switch.",

        content:
          "Conditional statements are used to make decisions in a program. Java provides if, if-else, else-if, and switch statements. The program executes different code depending on whether a condition is true or false.",

        syntax:
          "if (condition) {\n    // statements\n} else {\n    // statements\n}",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        int marks = 75;\n\n        if (marks >= 40) {\n            System.out.println("Pass");\n        } else {\n            System.out.println("Fail");\n        }\n    }\n}',

        output:
          "Pass",

        keyPoints: [
          "if is used to test a condition.",
          "else executes when the if condition is false.",
          "else-if can test multiple conditions.",
          "switch is useful for multiple fixed choices.",
          "Conditional statements control program flow.",
        ],

        order: 5,
      },

      {
        course: javaCourse._id,
        title: "Loops",
        description:
          "Learn how to repeat tasks using for, while, and do-while loops.",

        content:
          "Loops are used to execute a block of code repeatedly. Java provides for, while, and do-while loops. A loop continues until its condition becomes false.",

        syntax:
          "for (initialization; condition; update) {\n    // statements\n}",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}',

        output:
          "1\n2\n3\n4\n5",

        keyPoints: [
          "Loops repeat a block of code.",
          "for loop is commonly used when the number of repetitions is known.",
          "while loop checks the condition before execution.",
          "do-while loop executes at least once.",
          "Loops reduce repeated code.",
        ],

        order: 6,
      },

      {
        course: javaCourse._id,
        title: "Arrays",
        description:
          "Learn how to store and work with multiple values in Java.",

        content:
          "An array is a collection of elements of the same data type stored under one variable name. Array elements are accessed using an index. The index of the first element is 0.",

        syntax:
          "dataType[] arrayName = {value1, value2, value3};",

        example:
          'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n\n        System.out.println(numbers[0]);\n        System.out.println(numbers[1]);\n        System.out.println(numbers[2]);\n    }\n}',

        output:
          "10\n20\n30",

        keyPoints: [
          "An array stores multiple values of the same type.",
          "Array indexing starts from 0.",
          "The size of an array is fixed after creation.",
          "Elements are accessed using an index.",
          "Arrays are useful for storing collections of values.",
        ],

        order: 7,
      },

      {
        course: javaCourse._id,
        title: "OOP Basics",
        description:
          "Learn classes, objects, and the basic principles of OOP.",

        content:
          "Object-Oriented Programming (OOP) is a programming approach based on objects and classes. A class is a blueprint for creating objects. An object is an instance of a class. Java uses OOP concepts to organize programs into reusable components.",

        syntax:
          "class ClassName {\n    // variables\n    // methods\n}",

        example:
          'class Student {\n    String name = "Aman";\n\n    void display() {\n        System.out.println(name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.display();\n    }\n}',

        output:
          "Aman",

        keyPoints: [
          "A class is a blueprint for objects.",
          "An object is an instance of a class.",
          "Methods define actions performed by objects.",
          "OOP helps organize and reuse code.",
          "Java is an object-oriented programming language.",
        ],

        order: 8,
      },
    ];

    // Remove old Java concepts only
    // Update existing concepts or create them if they don't exist
    const updatedConcepts = [];

    for (const conceptData of concepts) {
      const existingConcept = await Concept.findOne({
        course: javaCourse._id,
        order: conceptData.order,
      });

      if (existingConcept) {
        existingConcept.title = conceptData.title;
        existingConcept.description = conceptData.description;
        existingConcept.content = conceptData.content;
        existingConcept.syntax = conceptData.syntax;
        existingConcept.example = conceptData.example;
        existingConcept.output = conceptData.output;
        existingConcept.keyPoints = conceptData.keyPoints;

        await existingConcept.save();

        updatedConcepts.push(existingConcept);
      } else {
        const newConcept = await Concept.create(conceptData);

        updatedConcepts.push(newConcept);
      }
    }

    // Update course concept references
    javaCourse.concepts = updatedConcepts.map(
      (concept) => concept._id
    );

    await javaCourse.save();

    console.log("Java concepts updated successfully");

    console.log(
      updatedConcepts.map((concept) => concept.title)
    );

    console.log("Java concepts inserted successfully");

    console.log(
      insertedConcepts.map((concept) => concept.title)
    );

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedConcepts();