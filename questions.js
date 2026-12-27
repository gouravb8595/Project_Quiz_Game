export const quizQuestions = [
  // =========================
  // 1. VARIABLES
  // =========================
  {
    question:
      "Which keyword is used to declare a variable that can be reassigned?",
    answers: [
      { text: "const", correct: false },
      { text: "let", correct: true },
      { text: "static", correct: false },
      { text: "fixed", correct: false },
    ],
  },
  {
    question: "Which keyword prevents reassignment of a variable?",
    answers: [
      { text: "let", correct: false },
      { text: "var", correct: false },
      { text: "const", correct: true },
      { text: "change", correct: false },
    ],
  },
  {
    question:
      "What is the value of an uninitialized variable declared with let?",
    answers: [
      { text: "null", correct: false },
      { text: "0", correct: false },
      { text: "undefined", correct: true },
      { text: "false", correct: false },
    ],
  },
  {
    question: "Which keyword has function scope?",
    answers: [
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "var", correct: true },
      { text: "static", correct: false },
    ],
  },
  {
    question: "Can a const object have its properties changed?",
    answers: [
      { text: "No, never", correct: false },
      { text: "Yes", correct: true },
      { text: "Only once", correct: false },
      { text: "Only inside functions", correct: false },
    ],
  },
  {
    question:
      "What happens when you declare the same let variable twice in the same scope?",
    answers: [
      { text: "It gets overwritten", correct: false },
      { text: "JavaScript ignores it", correct: false },
      { text: "A SyntaxError occurs", correct: true },
      { text: "It becomes undefined", correct: false },
    ],
  },
  {
    question:
      "Which variable declaration is hoisted and initialized with undefined?",
    answers: [
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "var", correct: true },
      { text: "All declarations", correct: false },
    ],
  },
  {
    question: "What does reassignment mean?",
    answers: [
      { text: "Creating a new function", correct: false },
      { text: "Giving an existing variable a new value", correct: true },
      { text: "Deleting a variable", correct: false },
      { text: "Changing a data type permanently", correct: false },
    ],
  },

  // =========================
  // 2. DATA TYPES
  // =========================
  {
    question: "Which of these is NOT a primitive data type in JavaScript?",
    answers: [
      { text: "String", correct: false },
      { text: "Number", correct: false },
      { text: "Boolean", correct: false },
      { text: "Array", correct: true },
    ],
  },
  {
    question: "What does typeof 'Hello' return?",
    answers: [
      { text: "text", correct: false },
      { text: "string", correct: true },
      { text: "object", correct: false },
      { text: "character", correct: false },
    ],
  },
  {
    question: "What does typeof 100 return?",
    answers: [
      { text: "integer", correct: false },
      { text: "float", correct: false },
      { text: "number", correct: true },
      { text: "numeric", correct: false },
    ],
  },
  {
    question: "What does typeof true return?",
    answers: [
      { text: "boolean", correct: true },
      { text: "number", correct: false },
      { text: "string", correct: false },
      { text: "object", correct: false },
    ],
  },
  {
    question: "What does typeof null return in JavaScript?",
    answers: [
      { text: "null", correct: false },
      { text: "undefined", correct: false },
      { text: "object", correct: true },
      { text: "boolean", correct: false },
    ],
  },
  {
    question: "Which value represents the intentional absence of a value?",
    answers: [
      { text: "undefined", correct: false },
      { text: "null", correct: true },
      { text: "NaN", correct: false },
      { text: "false", correct: false },
    ],
  },
  {
    question: "What does NaN stand for?",
    answers: [
      { text: "Not a Number", correct: true },
      { text: "New Assigned Number", correct: false },
      { text: "Negative and Null", correct: false },
      { text: "Not an Array", correct: false },
    ],
  },
  {
    question: "What does typeof [] return?",
    answers: [
      { text: "array", correct: false },
      { text: "object", correct: true },
      { text: "list", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "Which function checks whether a value is an array?",
    answers: [
      { text: "Array.check()", correct: false },
      { text: "typeof()", correct: false },
      { text: "Array.isArray()", correct: true },
      { text: "isArrayType()", correct: false },
    ],
  },

  // =========================
  // 3. OPERATORS
  // =========================
  {
    question: "Which operator checks both value and data type?",
    answers: [
      { text: "==", correct: false },
      { text: "=", correct: false },
      { text: "===", correct: true },
      { text: "!=", correct: false },
    ],
  },
  {
    question: "What does the && operator represent?",
    answers: [
      { text: "OR", correct: false },
      { text: "AND", correct: true },
      { text: "NOT", correct: false },
      { text: "Assignment", correct: false },
    ],
  },
  {
    question: "What does the || operator represent?",
    answers: [
      { text: "AND", correct: false },
      { text: "NOT", correct: false },
      { text: "OR", correct: true },
      { text: "Equality", correct: false },
    ],
  },
  {
    question: "What does the ! operator do?",
    answers: [
      { text: "Adds two values", correct: false },
      { text: "Reverses a boolean value", correct: true },
      { text: "Compares two strings", correct: false },
      { text: "Assigns a value", correct: false },
    ],
  },
  {
    question: "What is the result of 10 % 3?",
    answers: [
      { text: "3", correct: false },
      { text: "1", correct: true },
      { text: "0", correct: false },
      { text: "2", correct: false },
    ],
  },
  {
    question: "What does the ++ operator do?",
    answers: [
      { text: "Decreases a value by one", correct: false },
      { text: "Increases a value by one", correct: true },
      { text: "Multiplies a value by two", correct: false },
      { text: "Converts a value to a string", correct: false },
    ],
  },
  {
    question: "What is the result of 5 + '5'?",
    answers: [
      { text: "10", correct: false },
      { text: "55", correct: true },
      { text: "25", correct: false },
      { text: "Error", correct: false },
    ],
  },
  {
    question: "What is the result of 10 - '5'?",
    answers: [
      { text: "105", correct: false },
      { text: "5", correct: true },
      { text: "NaN", correct: false },
      { text: "Error", correct: false },
    ],
  },

  // =========================
  // 4. CONDITIONALS
  // =========================
  {
    question:
      "Which statement is used to execute code when a condition is true?",
    answers: [
      { text: "for", correct: false },
      { text: "if", correct: true },
      { text: "switch only", correct: false },
      { text: "return", correct: false },
    ],
  },
  {
    question:
      "Which statement executes when all previous if conditions are false?",
    answers: [
      { text: "else", correct: true },
      { text: "break", correct: false },
      { text: "continue", correct: false },
      { text: "try", correct: false },
    ],
  },
  {
    question: "What does an if/else statement help us do?",
    answers: [
      { text: "Repeat code", correct: false },
      { text: "Make decisions", correct: true },
      { text: "Create arrays", correct: false },
      { text: "Import files", correct: false },
    ],
  },
  {
    question: "Which of these values is falsy?",
    answers: [
      { text: "[]", correct: false },
      { text: "{}", correct: false },
      { text: "0", correct: true },
      { text: "'Hello'", correct: false },
    ],
  },
  {
    question: "Which of these values is truthy?",
    answers: [
      { text: "0", correct: false },
      { text: "null", correct: false },
      { text: "undefined", correct: false },
      { text: "[]", correct: true },
    ],
  },
  {
    question: "What is the purpose of the switch statement?",
    answers: [
      { text: "To define variables", correct: false },
      { text: "To compare a value against multiple cases", correct: true },
      { text: "To create loops", correct: false },
      { text: "To create objects", correct: false },
    ],
  },
  {
    question: "What does the ternary operator use?",
    answers: [
      { text: "Only one condition", correct: false },
      { text: "Three operands", correct: true },
      { text: "Three functions", correct: false },
      { text: "Three loops", correct: false },
    ],
  },
  {
    question:
      "Which operator provides a value when the left side is null or undefined?",
    answers: [
      { text: "||", correct: false },
      { text: "&&", correct: false },
      { text: "??", correct: true },
      { text: "!", correct: false },
    ],
  },

  // =========================
  // 5. FUNCTIONS
  // =========================
  {
    question: "What is a function in JavaScript?",
    answers: [
      { text: "A reusable block of code", correct: true },
      { text: "A CSS selector", correct: false },
      { text: "An HTML element", correct: false },
      { text: "A data type only", correct: false },
    ],
  },
  {
    question: "Which keyword sends a value back from a function?",
    answers: [
      { text: "console", correct: false },
      { text: "break", correct: false },
      { text: "return", correct: true },
      { text: "send", correct: false },
    ],
  },
  {
    question: "What is a parameter?",
    answers: [
      { text: "A value returned by a function", correct: false },
      { text: "A variable listed in a function definition", correct: true },
      { text: "A global variable", correct: false },
      { text: "An HTML attribute", correct: false },
    ],
  },
  {
    question: "What is an argument?",
    answers: [
      { text: "A value passed to a function", correct: true },
      { text: "A function name", correct: false },
      { text: "A return keyword", correct: false },
      { text: "A loop condition", correct: false },
    ],
  },
  {
    question: "What happens if a function does not return a value?",
    answers: [
      { text: "It returns null", correct: false },
      { text: "It returns 0", correct: false },
      { text: "It returns undefined", correct: true },
      { text: "It throws an error", correct: false },
    ],
  },
  {
    question: "Which is the correct arrow function syntax?",
    answers: [
      { text: "function => myFunction()", correct: false },
      { text: "() => {}", correct: true },
      { text: "arrow() = {}", correct: false },
      { text: "=> function()", correct: false },
    ],
  },
  {
    question: "What is the purpose of a callback function?",
    answers: [
      { text: "A function passed into another function", correct: true },
      { text: "A function that deletes variables", correct: false },
      { text: "A function that runs only once", correct: false },
      { text: "A function without parameters", correct: false },
    ],
  },
  {
    question: "What is a global variable?",
    answers: [
      {
        text: "A variable accessible throughout its applicable global scope",
        correct: true,
      },
      { text: "A variable inside a loop only", correct: false },
      { text: "A variable inside a function only", correct: false },
      { text: "A variable that cannot change", correct: false },
    ],
  },

  // =========================
  // 6. SCOPE AND HOISTING
  // =========================
  {
    question: "What does scope determine?",
    answers: [
      { text: "The color of a variable", correct: false },
      { text: "Where a variable can be accessed", correct: true },
      { text: "The size of an array", correct: false },
      { text: "The speed of a function", correct: false },
    ],
  },
  {
    question: "Which variables have block scope?",
    answers: [
      { text: "var only", correct: false },
      { text: "let and const", correct: true },
      { text: "All variables", correct: false },
      { text: "None", correct: false },
    ],
  },
  {
    question: "What is hoisting?",
    answers: [
      { text: "Moving HTML elements", correct: false },
      {
        text: "JavaScript's processing of declarations before execution",
        correct: true,
      },
      { text: "Deleting unused variables", correct: false },
      { text: "Converting strings into numbers", correct: false },
    ],
  },
  {
    question: "What is a local variable?",
    answers: [
      { text: "A variable declared inside a function or block", correct: true },
      { text: "A variable available everywhere", correct: false },
      { text: "A variable stored in localStorage", correct: false },
      { text: "A variable declared in HTML", correct: false },
    ],
  },
  {
    question: "What is variable shadowing?",
    answers: [
      { text: "Deleting a variable", correct: false },
      {
        text: "Declaring a variable with the same name in an inner scope",
        correct: true,
      },
      { text: "Changing a variable's data type", correct: false },
      { text: "Making a variable global", correct: false },
    ],
  },

  // =========================
  // 7. ARRAYS
  // =========================
  {
    question: "What is an array?",
    answers: [
      { text: "A collection of values", correct: true },
      { text: "A single number", correct: false },
      { text: "A CSS property", correct: false },
      { text: "A function", correct: false },
    ],
  },
  {
    question: "Which symbol is used to create an array?",
    answers: [
      { text: "{}", correct: false },
      { text: "()", correct: false },
      { text: "[]", correct: true },
      { text: "<>", correct: false },
    ],
  },
  {
    question: "What is the index of the first array element?",
    answers: [
      { text: "1", correct: false },
      { text: "0", correct: true },
      { text: "-1", correct: false },
      { text: "2", correct: false },
    ],
  },
  {
    question: "Which method adds an element to the end of an array?",
    answers: [
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "push()", correct: true },
      { text: "unshift()", correct: false },
    ],
  },
  {
    question: "Which method removes the last element?",
    answers: [
      { text: "push()", correct: false },
      { text: "pop()", correct: true },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false },
    ],
  },
  {
    question: "Which method adds an element to the beginning of an array?",
    answers: [
      { text: "push()", correct: false },
      { text: "pop()", correct: false },
      { text: "unshift()", correct: true },
      { text: "slice()", correct: false },
    ],
  },
  {
    question: "Which method removes the first element of an array?",
    answers: [
      { text: "shift()", correct: true },
      { text: "pop()", correct: false },
      { text: "push()", correct: false },
      { text: "concat()", correct: false },
    ],
  },
  {
    question:
      "Which array method creates a new array by transforming each element?",
    answers: [
      { text: "filter()", correct: false },
      { text: "map()", correct: true },
      { text: "find()", correct: false },
      { text: "includes()", correct: false },
    ],
  },
  {
    question: "Which method returns elements that pass a condition?",
    answers: [
      { text: "map()", correct: false },
      { text: "filter()", correct: true },
      { text: "join()", correct: false },
      { text: "pop()", correct: false },
    ],
  },
  {
    question: "Which method checks whether an array includes a value?",
    answers: [
      { text: "find()", correct: false },
      { text: "includes()", correct: true },
      { text: "reduce()", correct: false },
      { text: "sort()", correct: false },
    ],
  },
  {
    question: "Which method combines two or more arrays into a new array?",
    answers: [
      { text: "concat()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "reverse()", correct: false },
    ],
  },
  {
    question: "Which method executes a function for each array element?",
    answers: [
      { text: "forEach()", correct: true },
      { text: "includes()", correct: false },
      { text: "join()", correct: false },
      { text: "slice()", correct: false },
    ],
  },

  // =========================
  // 8. OBJECTS
  // =========================
  {
    question: "How do you create an object in JavaScript?",
    answers: [
      { text: "[]", correct: false },
      { text: "{}", correct: true },
      { text: "()", correct: false },
      { text: "<>", correct: false },
    ],
  },
  {
    question: "How do you access an object property using dot notation?",
    answers: [
      { text: "person->name", correct: false },
      { text: "person.name", correct: true },
      { text: "person:name", correct: false },
      { text: "person/name", correct: false },
    ],
  },
  {
    question: "What is a property in an object?",
    answers: [
      { text: "A key-value pair", correct: true },
      { text: "A loop", correct: false },
      { text: "A CSS selector", correct: false },
      { text: "A condition", correct: false },
    ],
  },
  {
    question: "How can you access a property using bracket notation?",
    answers: [
      { text: "person.name", correct: false },
      { text: "person[name]", correct: false },
      { text: "person['name']", correct: true },
      { text: "person->name", correct: false },
    ],
  },
  {
    question: "Can an object contain a function as a property?",
    answers: [
      { text: "No", correct: false },
      { text: "Yes", correct: true },
      { text: "Only with arrays", correct: false },
      { text: "Only with const", correct: false },
    ],
  },
  {
    question: "What is a method?",
    answers: [
      { text: "A function stored as an object property", correct: true },
      { text: "A variable without a value", correct: false },
      { text: "An array index", correct: false },
      { text: "A loop condition", correct: false },
    ],
  },
  {
    question:
      "Which keyword refers to the current object in many method calls?",
    answers: [
      { text: "self", correct: false },
      { text: "this", correct: true },
      { text: "current", correct: false },
      { text: "that", correct: false },
    ],
  },
  {
    question: "Which operator checks whether an object has a property?",
    answers: [
      { text: "in", correct: true },
      { text: "contains", correct: false },
      { text: "has", correct: false },
      { text: "inside", correct: false },
    ],
  },

  // =========================
  // 9. STRINGS AND NUMBERS
  // =========================
  {
    question: "Which property returns the length of a string?",
    answers: [
      { text: "size", correct: false },
      { text: "length", correct: true },
      { text: "count", correct: false },
      { text: "total", correct: false },
    ],
  },
  {
    question: "Which method converts a string to uppercase?",
    answers: [
      { text: "toLowerCase()", correct: false },
      { text: "toUpperCase()", correct: true },
      { text: "uppercase()", correct: false },
      { text: "capitalize()", correct: false },
    ],
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    answers: [
      { text: "clean()", correct: false },
      { text: "trim()", correct: true },
      { text: "remove()", correct: false },
      { text: "stripAll()", correct: false },
    ],
  },
  {
    question: "Which method checks whether a string contains another string?",
    answers: [
      { text: "includes()", correct: true },
      { text: "containsText()", correct: false },
      { text: "has()", correct: false },
      { text: "searchOnly()", correct: false },
    ],
  },
  {
    question: "Which method converts a string into an integer?",
    answers: [
      { text: "parseInt()", correct: true },
      { text: "toString()", correct: false },
      { text: "stringify()", correct: false },
      { text: "parseFloat()", correct: false },
    ],
  },
  {
    question: "Which method converts a number into a string?",
    answers: [
      { text: "parseInt()", correct: false },
      { text: "toString()", correct: true },
      { text: "Number()", correct: false },
      { text: "parseFloat()", correct: false },
    ],
  },
  {
    question: "Which object provides mathematical operations in JavaScript?",
    answers: [
      { text: "Math", correct: true },
      { text: "Number", correct: false },
      { text: "Calculate", correct: false },
      { text: "Arithmetic", correct: false },
    ],
  },
  {
    question: "What does Math.floor() do?",
    answers: [
      { text: "Rounds up to the nearest integer", correct: false },
      { text: "Rounds down to the nearest integer", correct: true },
      { text: "Returns a random number", correct: false },
      { text: "Converts a number into a string", correct: false },
    ],
  },

  // =========================
  // 10. LOOPS
  // =========================
  {
    question:
      "Which loop is commonly used when the number of iterations is known?",
    answers: [
      { text: "for loop", correct: true },
      { text: "if statement", correct: false },
      { text: "switch", correct: false },
      { text: "try/catch", correct: false },
    ],
  },
  {
    question: "Which loop continues while a condition is true?",
    answers: [
      { text: "switch", correct: false },
      { text: "while", correct: true },
      { text: "return", correct: false },
      { text: "class", correct: false },
    ],
  },
  {
    question: "What does the break statement do inside a loop?",
    answers: [
      { text: "Skips one iteration", correct: false },
      { text: "Stops the loop", correct: true },
      { text: "Restarts the loop", correct: false },
      { text: "Pauses the loop", correct: false },
    ],
  },
  {
    question: "What does the continue statement do?",
    answers: [
      { text: "Stops the entire program", correct: false },
      { text: "Skips the current iteration", correct: true },
      { text: "Deletes the loop", correct: false },
      { text: "Ends the function", correct: false },
    ],
  },
  {
    question: "Which loop is designed to iterate over iterable values?",
    answers: [
      { text: "for...of", correct: true },
      { text: "if...else", correct: false },
      { text: "switch...case", correct: false },
      { text: "try...catch", correct: false },
    ],
  },
  {
    question:
      "Which loop is commonly used to iterate over an object's enumerable property keys?",
    answers: [
      { text: "for...of", correct: false },
      { text: "for...in", correct: true },
      { text: "while...in", correct: false },
      { text: "do...of", correct: false },
    ],
  },

  // =========================
  // 11. DOM MANIPULATION
  // =========================
  {
    question: "What does DOM stand for?",
    answers: [
      { text: "Document Object Model", correct: true },
      { text: "Data Object Management", correct: false },
      { text: "Digital Order Method", correct: false },
      { text: "Document Oriented Model", correct: false },
    ],
  },
  {
    question: "Which method selects an element by its ID?",
    answers: [
      { text: "getElementById()", correct: true },
      { text: "getElementByClass()", correct: false },
      { text: "selectById()", correct: false },
      { text: "queryId()", correct: false },
    ],
  },
  {
    question: "Which method selects the first element matching a CSS selector?",
    answers: [
      { text: "querySelector()", correct: true },
      { text: "querySelectorAll()", correct: false },
      { text: "getElementsByTagName()", correct: false },
      { text: "selectAll()", correct: false },
    ],
  },
  {
    question: "Which method selects all elements matching a CSS selector?",
    answers: [
      { text: "querySelector()", correct: false },
      { text: "querySelectorAll()", correct: true },
      { text: "getElementById()", correct: false },
      { text: "getFirstElement()", correct: false },
    ],
  },
  {
    question: "Which property changes the text content of an element?",
    answers: [
      { text: "innerTextOnly", correct: false },
      { text: "textContent", correct: true },
      { text: "changeText()", correct: false },
      { text: "valueText", correct: false },
    ],
  },
  {
    question: "Which property can insert HTML markup into an element?",
    answers: [
      { text: "textContent", correct: false },
      { text: "innerHTML", correct: true },
      { text: "innerText", correct: false },
      { text: "htmlText", correct: false },
    ],
  },
  {
    question: "Which method adds a CSS class to an element?",
    answers: [
      { text: "classList.add()", correct: true },
      { text: "className.push()", correct: false },
      { text: "style.add()", correct: false },
      { text: "addClassName()", correct: false },
    ],
  },
  {
    question: "Which method removes a CSS class?",
    answers: [
      { text: "classList.delete()", correct: false },
      { text: "classList.remove()", correct: true },
      { text: "removeStyle()", correct: false },
      { text: "className.pop()", correct: false },
    ],
  },
  {
    question: "Which method creates a new HTML element?",
    answers: [
      { text: "document.createElement()", correct: true },
      { text: "document.newElement()", correct: false },
      { text: "document.addElement()", correct: false },
      { text: "document.makeHTML()", correct: false },
    ],
  },
  {
    question: "Which method adds an event listener to an element?",
    answers: [
      { text: "addEventListener()", correct: true },
      { text: "attachClass()", correct: false },
      { text: "addFunction()", correct: false },
      { text: "listenEvent()", correct: false },
    ],
  },

  // =========================
  // 12. EVENTS
  // =========================
  {
    question: "Which event occurs when a user clicks an element?",
    answers: [
      { text: "mouseover", correct: false },
      { text: "click", correct: true },
      { text: "keydown", correct: false },
      { text: "submit", correct: false },
    ],
  },
  {
    question: "Which event occurs when a keyboard key is pressed down?",
    answers: [
      { text: "keyup", correct: false },
      { text: "keydown", correct: true },
      { text: "keypressup", correct: false },
      { text: "click", correct: false },
    ],
  },
  {
    question: "What is the event object?",
    answers: [
      {
        text: "An object containing information about an event",
        correct: true,
      },
      { text: "An HTML element", correct: false },
      { text: "A CSS class", correct: false },
      { text: "A JavaScript array", correct: false },
    ],
  },
  {
    question: "What does event.preventDefault() do?",
    answers: [
      { text: "Stops JavaScript execution", correct: false },
      { text: "Prevents the browser's default action", correct: true },
      { text: "Removes an event listener", correct: false },
      { text: "Deletes an HTML element", correct: false },
    ],
  },
  {
    question: "What does event.target refer to?",
    answers: [
      { text: "The element that initiated the event", correct: true },
      { text: "The browser window", correct: false },
      { text: "The JavaScript file", correct: false },
      { text: "The CSS stylesheet", correct: false },
    ],
  },

  // =========================
  // 13. JSON AND STORAGE
  // =========================
  {
    question: "What does JSON stand for?",
    answers: [
      { text: "JavaScript Object Notation", correct: true },
      { text: "Java Source Object Network", correct: false },
      { text: "JavaScript Online Node", correct: false },
      { text: "Joined Script Object Name", correct: false },
    ],
  },
  {
    question: "Which method converts a JSON string into a JavaScript value?",
    answers: [
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.parse()", correct: true },
      { text: "JSON.convert()", correct: false },
      { text: "JSON.toObject()", correct: false },
    ],
  },
  {
    question: "Which method converts a JavaScript value into a JSON string?",
    answers: [
      { text: "JSON.parse()", correct: false },
      { text: "JSON.stringify()", correct: true },
      { text: "JSON.toString()", correct: false },
      { text: "JSON.object()", correct: false },
    ],
  },
  {
    question: "Where does localStorage store data?",
    answers: [
      { text: "Only in JavaScript variables", correct: false },
      { text: "In the browser", correct: true },
      { text: "Only on a server", correct: false },
      { text: "In an HTML file", correct: false },
    ],
  },
  {
    question: "Which method saves data in localStorage?",
    answers: [
      { text: "localStorage.save()", correct: false },
      { text: "localStorage.setItem()", correct: true },
      { text: "localStorage.push()", correct: false },
      { text: "localStorage.add()", correct: false },
    ],
  },
  {
    question: "Which method retrieves data from localStorage?",
    answers: [
      { text: "getItem()", correct: true },
      { text: "fetchItem()", correct: false },
      { text: "readItem()", correct: false },
      { text: "getData()", correct: false },
    ],
  },
  {
    question: "Which method removes a specific item from localStorage?",
    answers: [
      { text: "deleteItem()", correct: false },
      { text: "removeItem()", correct: true },
      { text: "clearItem()", correct: false },
      { text: "popItem()", correct: false },
    ],
  },
  {
    question: "What does localStorage.clear() do?",
    answers: [
      { text: "Removes one item", correct: false },
      {
        text: "Removes all localStorage entries for the current origin",
        correct: true,
      },
      { text: "Clears the browser cache", correct: false },
      { text: "Deletes JavaScript variables", correct: false },
    ],
  },

  // =========================
  // 14. ES6+ FEATURES
  // =========================
  {
    question: "Which syntax is used for template literals?",
    answers: [
      { text: "Single quotes", correct: false },
      { text: "Double quotes", correct: false },
      { text: "Backticks", correct: true },
      { text: "Parentheses", correct: false },
    ],
  },
  {
    question: "Which syntax inserts a variable into a template literal?",
    answers: [
      { text: "${variable}", correct: true },
      { text: "#variable", correct: false },
      { text: "@variable", correct: false },
      { text: "&variable", correct: false },
    ],
  },
  {
    question: "What is destructuring?",
    answers: [
      {
        text: "Extracting values from arrays or objects into variables",
        correct: true,
      },
      { text: "Deleting an object", correct: false },
      { text: "Combining two functions", correct: false },
      { text: "Converting numbers to strings", correct: false },
    ],
  },
  {
    question: "Which operator is used for the spread syntax?",
    answers: [
      { text: "..", correct: false },
      { text: "...", correct: true },
      { text: "::", correct: false },
      { text: "=>", correct: false },
    ],
  },
  {
    question: "What is the rest parameter used for?",
    answers: [
      { text: "Collecting multiple arguments into an array", correct: true },
      { text: "Stopping a function", correct: false },
      { text: "Returning an object", correct: false },
      { text: "Creating a loop", correct: false },
    ],
  },
  {
    question:
      "Which operator provides a default value when a variable is undefined?",
    answers: [
      { text: "Spread operator", correct: false },
      { text: "Nullish coalescing operator", correct: true },
      { text: "Equality operator", correct: false },
      { text: "Increment operator", correct: false },
    ],
  },
  {
    question: "What is optional chaining used for?",
    answers: [
      { text: "Safely accessing nested properties", correct: true },
      { text: "Creating optional variables", correct: false },
      { text: "Declaring functions", correct: false },
      { text: "Repeating loops", correct: false },
    ],
  },
  {
    question: "Which symbol is used for optional chaining?",
    answers: [
      { text: "??", correct: false },
      { text: "?.", correct: true },
      { text: "!!", correct: false },
      { text: "::", correct: false },
    ],
  },

  // =========================
  // 15. PROMISES AND ASYNC
  // =========================
  {
    question: "What is a Promise in JavaScript?",
    answers: [
      {
        text: "An object representing the eventual result of an asynchronous operation",
        correct: true,
      },
      { text: "A CSS animation", correct: false },
      { text: "A type of array", correct: false },
      { text: "A loop", correct: false },
    ],
  },
  {
    question: "Which method handles a fulfilled Promise?",
    answers: [
      { text: "catch()", correct: false },
      { text: "then()", correct: true },
      { text: "finallyError()", correct: false },
      { text: "resolveOnly()", correct: false },
    ],
  },
  {
    question: "Which method handles a rejected Promise?",
    answers: [
      { text: "then()", correct: false },
      { text: "catch()", correct: true },
      { text: "finally()", correct: false },
      { text: "resolve()", correct: false },
    ],
  },
  {
    question: "What are the three states of a Promise?",
    answers: [
      { text: "Start, stop, pause", correct: false },
      { text: "Pending, fulfilled, rejected", correct: true },
      { text: "True, false, null", correct: false },
      { text: "Open, closed, loading", correct: false },
    ],
  },
  {
    question: "Which keyword is used to define an asynchronous function?",
    answers: [
      { text: "await", correct: false },
      { text: "async", correct: true },
      { text: "promise", correct: false },
      { text: "defer", correct: false },
    ],
  },
  {
    question: "What does await do?",
    answers: [
      {
        text: "Waits for a Promise to settle before continuing the async function",
        correct: true,
      },
      { text: "Stops the entire browser", correct: false },
      { text: "Creates a Promise", correct: false },
      { text: "Deletes an asynchronous function", correct: false },
    ],
  },
  {
    question: "What does Promise.all() do?",
    answers: [
      { text: "Runs all Promises one after another", correct: false },
      {
        text: "Waits for all input Promises to fulfill, or rejects if one rejects",
        correct: true,
      },
      { text: "Deletes all Promises", correct: false },
      { text: "Runs only the first Promise", correct: false },
    ],
  },
  {
    question: "What does fetch() commonly return?",
    answers: [
      { text: "An array", correct: false },
      { text: "A Promise", correct: true },
      { text: "A number", correct: false },
      { text: "A string only", correct: false },
    ],
  },

  // =========================
  // 16. ERROR HANDLING
  // =========================
  {
    question: "Which statement is used to handle exceptions?",
    answers: [
      { text: "if/else", correct: false },
      { text: "try/catch", correct: true },
      { text: "for/while", correct: false },
      { text: "switch/case", correct: false },
    ],
  },
  {
    question: "Which keyword manually throws an error?",
    answers: [
      { text: "error", correct: false },
      { text: "throw", correct: true },
      { text: "catch", correct: false },
      { text: "reject", correct: false },
    ],
  },
  {
    question: "What is the purpose of the finally block?",
    answers: [
      { text: "It runs only when there is an error", correct: false },
      {
        text: "It runs after try/catch regardless of the outcome",
        correct: true,
      },
      { text: "It prevents all errors", correct: false },
      { text: "It returns a value automatically", correct: false },
    ],
  },

  // =========================
  // 17. OBJECT-ORIENTED JS
  // =========================
  {
    question: "What does OOP stand for?",
    answers: [
      { text: "Object-Oriented Programming", correct: true },
      { text: "Online Object Processing", correct: false },
      { text: "Open Operation Program", correct: false },
      { text: "Object Output Property", correct: false },
    ],
  },
  {
    question: "Which keyword creates a class?",
    answers: [
      { text: "object", correct: false },
      { text: "class", correct: true },
      { text: "constructor", correct: false },
      { text: "newClass", correct: false },
    ],
  },
  {
    question: "Which method initializes a new class instance?",
    answers: [
      { text: "init()", correct: false },
      { text: "constructor()", correct: true },
      { text: "start()", correct: false },
      { text: "create()", correct: false },
    ],
  },
  {
    question: "Which keyword creates an instance of a class?",
    answers: [
      { text: "make", correct: false },
      { text: "new", correct: true },
      { text: "instance", correct: false },
      { text: "create", correct: false },
    ],
  },
  {
    question: "What is inheritance?",
    answers: [
      {
        text: "A class receiving properties and methods from another class",
        correct: true,
      },
      { text: "Deleting an object", correct: false },
      { text: "Converting a function into a string", correct: false },
      { text: "Creating an array", correct: false },
    ],
  },
  {
    question: "Which keyword is used for class inheritance?",
    answers: [
      { text: "inherits", correct: false },
      { text: "extends", correct: true },
      { text: "implements", correct: false },
      { text: "superclass", correct: false },
    ],
  },
  {
    question: "What does super() do inside a derived class constructor?",
    answers: [
      { text: "Calls the parent class constructor", correct: true },
      { text: "Deletes the parent class", correct: false },
      { text: "Creates a new array", correct: false },
      { text: "Returns a Promise", correct: false },
    ],
  },

  // =========================
  // 18. ADVANCED JAVASCRIPT
  // =========================
  {
    question: "What is a closure?",
    answers: [
      {
        text: "A function that remembers its surrounding lexical scope",
        correct: true,
      },
      { text: "A closed browser window", correct: false },
      { text: "A function without parameters", correct: false },
      { text: "A method that deletes objects", correct: false },
    ],
  },
  {
    question: "What is the event loop responsible for?",
    answers: [
      {
        text: "Managing asynchronous callbacks and coordinating execution",
        correct: true,
      },
      { text: "Creating HTML elements", correct: false },
      { text: "Changing CSS properties", correct: false },
      { text: "Declaring variables", correct: false },
    ],
  },
  {
    question: "What is the call stack?",
    answers: [
      {
        text: "A data structure that tracks function execution",
        correct: true,
      },
      { text: "An array of HTML elements", correct: false },
      { text: "A CSS layout system", correct: false },
      { text: "A browser storage method", correct: false },
    ],
  },
  {
    question: "What is the purpose of the bind() method?",
    answers: [
      {
        text: "Creates a new function with a specified this value",
        correct: true,
      },
      { text: "Deletes an object", correct: false },
      { text: "Converts a function into an array", correct: false },
      { text: "Stops event propagation", correct: false },
    ],
  },
  {
    question: "What does the call() method do?",
    answers: [
      {
        text: "Invokes a function with a specified this value and arguments",
        correct: true,
      },
      { text: "Creates a new class", correct: false },
      { text: "Calls a CSS selector", correct: false },
      { text: "Returns an array automatically", correct: false },
    ],
  },
  {
    question: "What does the apply() method accept for its arguments?",
    answers: [
      { text: "An array-like collection of arguments", correct: true },
      { text: "Only a string", correct: false },
      { text: "Only a number", correct: false },
      { text: "Only an object with one property", correct: false },
    ],
  },
  {
    question: "What is the prototype in JavaScript?",
    answers: [
      {
        text: "An object from which other objects can inherit properties and methods",
        correct: true,
      },
      { text: "A variable declaration", correct: false },
      { text: "A type of loop", correct: false },
      { text: "A browser event", correct: false },
    ],
  },
  {
    question: "What does Object.keys() return?",
    answers: [
      {
        text: "An array of an object's own enumerable property names",
        correct: true,
      },
      { text: "An array of property values", correct: false },
      { text: "A string containing the object", correct: false },
      { text: "A Boolean value", correct: false },
    ],
  },
  {
    question: "What does Object.values() return?",
    answers: [
      { text: "An array of property values", correct: true },
      { text: "An array of property names", correct: false },
      { text: "The object's prototype", correct: false },
      { text: "A JSON string", correct: false },
    ],
  },
  {
    question: "What does Object.entries() return?",
    answers: [
      { text: "An array of key-value pairs", correct: true },
      { text: "Only property names", correct: false },
      { text: "Only property values", correct: false },
      { text: "A Boolean value", correct: false },
    ],
  },

  // =========================
  // 19. MODULES AND BROWSER APIs
  // =========================
  {
    question: "Which keyword exports a value from an ES module?",
    answers: [
      { text: "export", correct: true },
      { text: "send", correct: false },
      { text: "share", correct: false },
      { text: "publish", correct: false },
    ],
  },
  {
    question: "Which keyword imports values from another ES module?",
    answers: [
      { text: "require", correct: false },
      { text: "import", correct: true },
      { text: "include", correct: false },
      { text: "load", correct: false },
    ],
  },
  {
    question: "What is the purpose of a default export?",
    answers: [
      {
        text: "To provide one main exported value from a module",
        correct: true,
      },
      { text: "To prevent imports", correct: false },
      { text: "To declare global variables", correct: false },
      { text: "To create a class automatically", correct: false },
    ],
  },
  {
    question: "Which browser API is commonly used to run code after a delay?",
    answers: [
      { text: "setTimeout()", correct: true },
      { text: "setDelay()", correct: false },
      { text: "waitFor()", correct: false },
      { text: "pauseCode()", correct: false },
    ],
  },
  {
    question: "Which method repeats a function at a specified interval?",
    answers: [
      { text: "setTimeout()", correct: false },
      { text: "setInterval()", correct: true },
      { text: "repeatOnce()", correct: false },
      { text: "runAgain()", correct: false },
    ],
  },
  {
    question: "Which browser API provides access to the current page URL?",
    answers: [
      { text: "window.location", correct: true },
      { text: "document.storage", correct: false },
      { text: "window.database", correct: false },
      { text: "navigator.html", correct: false },
    ],
  },
  {
    question: "Which browser API provides information about the browser?",
    answers: [
      { text: "navigator", correct: true },
      { text: "calculator", correct: false },
      { text: "storage", correct: false },
      { text: "location", correct: false },
    ],
  },
  {
    question: "What does clearInterval() do?",
    answers: [
      { text: "Stops a repeating interval", correct: true },
      { text: "Starts an interval", correct: false },
      { text: "Clears localStorage", correct: false },
      { text: "Deletes an HTML element", correct: false },
    ],
  },

  // =========================
  // 20. FETCH AND WEB CONCEPTS
  // =========================
  {
    question: "What is an API?",
    answers: [
      { text: "A way for software systems to communicate", correct: true },
      { text: "A JavaScript variable", correct: false },
      { text: "A CSS framework", correct: false },
      { text: "A browser extension only", correct: false },
    ],
  },
  {
    question: "What does HTTP stand for?",
    answers: [
      { text: "Hypertext Transfer Protocol", correct: true },
      { text: "High Text Transmission Program", correct: false },
      { text: "Hyper Transfer Text Process", correct: false },
      { text: "Home Tool Transfer Protocol", correct: false },
    ],
  },
  {
    question: "Which HTTP method is commonly used to retrieve data?",
    answers: [
      { text: "POST", correct: false },
      { text: "DELETE", correct: false },
      { text: "GET", correct: true },
      { text: "PATCH", correct: false },
    ],
  },
  {
    question: "Which HTTP method is commonly used to create a resource?",
    answers: [
      { text: "GET", correct: false },
      { text: "POST", correct: true },
      { text: "DELETE", correct: false },
      { text: "HEAD", correct: false },
    ],
  },
  {
    question: "What does response.json() do when used with Fetch?",
    answers: [
      {
        text: "Reads the response body and parses JSON into a JavaScript value",
        correct: true,
      },
      { text: "Converts JavaScript into HTML", correct: false },
      { text: "Sends JSON to the server", correct: false },
      { text: "Deletes the response", correct: false },
    ],
  },
  {
    question: "What does HTTP status code 404 mean?",
    answers: [
      { text: "Success", correct: false },
      { text: "Not Found", correct: true },
      { text: "Server Error", correct: false },
      { text: "Unauthorized", correct: false },
    ],
  },
  {
    question: "What does HTTP status code 200 generally indicate?",
    answers: [
      { text: "Successful request", correct: true },
      { text: "Not Found", correct: false },
      { text: "Forbidden", correct: false },
      { text: "Server Error", correct: false },
    ],
  },
  {
    question:
      "Does fetch() automatically reject its Promise for HTTP errors such as 404?",
    answers: [
      { text: "Yes, always", correct: false },
      { text: "No, check response.ok or response.status", correct: true },
      { text: "Only for GET requests", correct: false },
      { text: "Only when using async/await", correct: false },
    ],
  },
];
