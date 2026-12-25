# CHAPTER 1: COURSE INTRODUCTION

## What is a JavaScript?

- high-level, interpreted programming language
- can be used on client side as well as server side with Node.js

## What is JavaScript used for?

- DOM (Document Object Manipulation)
- Event Handling
- Asynchronous Requests
- Animations and Effects
- Data Manipulation (Sorting, filtering)
- Storing Data on client or browser (Cookies, LocalStorage)
- Single Page Applicaitons (SPA)
- Creating APIs and Web Services (Node.js, Deno)

---

# CHAPTER 2: VARIABLES, DATA TYPES, METHODS

> [01-variables-data-types/01-console](./01-variables-data-types/01-console/script.js)

> [01-variables-data-types/02-comments-shortcuts](./01-variables-data-types/02-comments-shortcuts/script.js)

> [01-variables-data-types/03-variables](./01-variables-data-types/03-variables/script.js)

## Primitive Data Types

- String: Sequence of characters, must be in quotes or backticks
- Number: Integers as well as floating point numbers
- Boolean: Logical entity/true or false
- Null: intentional absence of any object value
- Undefined: variable not defined
- Symbol: built in object whose constructor retursns a unique symbol
- BigInt: numbers greater than "Number" type can handle

> [01-variables-data-types/04-data-types](./01-variables-data-types/04-data-types/script.js)

## Reference Types (Objects)

- non-primitive value and when assigned to a variable, the variable is given reference to that value
- Example: Object literals, arrays and functions

## Static Typing vs Dynamic Typing

- Javascript is dynamically typed language, meaning we don't explicitly define the types for our variables
- Statically types languages are C, C++ and java
- TypeScript is superset of JavaScript, which allows static typing. It makes code more verbose and less prone to errors

## Data Types

- Primitive Types: stored directly in STACK
  - String | Number | Boolean | Null | Undefined | Symbol | BigInt
- Reference Types: stored in HEAP
  - Arrays | Functions | Objects

> [01-variables-data-types/05-stack-heap](./01-variables-data-types/05-stack-heap/script.js)

> [01-variables-data-types/06-type-conversion](./01-variables-data-types/06-type-conversion/script.js)

> [01-variables-data-types/07-operators](./01-variables-data-types/07-operators/script.js)

> [01-variables-data-types/08-type-coercion](./01-variables-data-types/08-type-coercion/script.js)

> [01-variables-data-types/09-strings](./01-variables-data-types/09-strings/script.js)

[CHALLENGE](./01-variables-data-types/10-capitalize-challenge/10-capitalize-challenge.md)

> [01-variables-data-types/10-capitalize-challenge](./01-variables-data-types/10-capitalize-challenge/script.js)

> [01-variables-data-types/11-numbers](./01-variables-data-types/11-numbers/script.js)

> [01-variables-data-types/12-math-object](./01-variables-data-types/12-math-object/script.js)

> [01-variables-data-types/14-dates-and-times](./01-variables-data-types/14-dates-and-times/script.js)

> [01-variables-data-types/15-date-object-methods](./01-variables-data-types/15-date-object-methods/script.js)

---

# CHAPTER 3: ARRAYS AND OBJECTS

> [02-arrays-and-objects/01-array-basics](./02-arrays-and-objects/01-array-basics/script.js)

> [02-arrays-and-objects/02-array-methods](./02-arrays-and-objects/02-array-methods/script.js)

> [02-arrays-and-objects/03-array-nesting-concat-spread](./02-arrays-and-objects/03-array-nesting-concat-spread/script.js)

[CHALLENGE](./02-arrays-and-objects/04-array-challenge/04-array-challenges.md)

> [02-arrays-and-objects/03-array-nesting-concat-spread](./02-arrays-and-objects/04-array-challenge/script.js)

- OBJECT LITERAL: A common data structure that holds key/value pairs

```java
const person = {
  name: 'Gaurav Garje',
  age: 20,
  location: 'Mumbai'
}
```

> [02-arrays-and-objects/05-object-literals](./02-arrays-and-objects/05-object-literals/script.js)

> [02-arrays-and-objects/06-object-spread-methods](./02-arrays-and-objects/06-object-spread-methods/script.js)

> [02-arrays-and-objects/07-destructuring-naming](./02-arrays-and-objects/07-destructuring-naming/script.js)

- API IN ACTION
  - [Github API for getting first 20 users](https://api.github.com/users)
  - [Github API for my own username](https://api.github.com/users/gauravgarje)
  - [Github API for repos in my own username](https://api.github.com/users/gauravgarje/repos)

> [02-arrays-and-objects/08-json-intro](./02-arrays-and-objects/08-json-intro/script.js)

[CHALLENGE](./02-arrays-and-objects/09-object-challenge/09-object-challenge.md)

> [02-arrays-and-objects/09-object-challenge](./02-arrays-and-objects/09-object-challenge/script.js)

---

# CHAPTER 3: FUNCTIONS, SCOPE AND EXECUTION CONTEXT

> [03-functions-scope/01-function-basics](./03-functions-scope/01-function-basics/script.js)

> [03-functions-scope/02-params-arguments](./03-functions-scope/02-params-arguments/script.js)

> [03-functions-scope/03-global-function-scope](./03-functions-scope/03-global-function-scope/script.js)

> [03-functions-scope/04-block-scope](./03-functions-scope/04-block-scope/script.js)

> [03-functions-scope/05-nested-scope](./03-functions-scope/05-nested-scope/script.js)

> [03-functions-scope/06-declaration-vs-expression](./03-functions-scope/06-declaration-vs-expression/script.js)

> [03-functions-scope/07-arrow-functions](./03-functions-scope/07-arrow-functions/script.js)

> [03-functions-scope/08-iife](./03-functions-scope/08-iife/script.js)

[CHALLENGE](./03-functions-scope/09-function-challenges/08-function-challenges.md)

> [03-functions-scope/09-function-challenges](./03-functions-scope/09-function-challenges/script.js)

## Execution Context

- When you run any JavaScript, a special environment is created to handle the transformation and execution of code. This is called the **Execution Context**.
- It contains currently running code and everything that aids in it's execution.
- There is a _global execution context_ as well as a _function execution context_ for every function invoked.
- JavaScript is _single threaded_ and _synchronous_.
- Two phases when execution context is created:
  - **MEMORY CREATION PHASE**
    1. Create the global object (browser = window, Node.js = global)
    2. Create the 'this' object and bind it to the global object.
    3. Setup memory heap for storing variables and function references.
    4. Store functions and variables in global execution context and set to "undefined".
  - **EXECUTION PHASE**
    1. Execution code line by line.
    2. Create a new execution context for each function call.

> [03-functions-scope/10-execution-context-in-action](./03-functions-scope/10-execution-context-in-action/script.js)

## The Call Stack

- Stack of functions to be executed
- Manages _execution contexts_
- Stacks are LIFO _last in first out_
- At the bottom most position is _Global Execution Stack_

> [03-functions-scope/11-call-stack](./03-functions-scope/11-call-stack/script.js)

---

# CHAPTER 4: LOGIC AND CONTROL FLOW

> [04-logic-control-flow/01-if-statements](./04-logic-control-flow/01-if-statements/script.js)

> [04-logic-control-flow/02-else-if-nesting](./04-logic-control-flow/02-else-if-nesting/script.js)

> [04-logic-control-flow/03-switches](./04-logic-control-flow/03-switches/script.js)

[CHALLENGE](./04-logic-control-flow/04-calculator-challenge/04-calculator-challenge.md)

> [04-logic-control-flow/04-calculator-challenge](./04-logic-control-flow/04-calculator-challenge/script.js)

> [04-logic-control-flow/05-truthy-falsy](./04-logic-control-flow/05-truthy-falsy/script.js)

> [04-logic-control-flow/06-logical-operators](./04-logic-control-flow/06-logical-operators/script.js)

> [04-logic-control-flow/07-logical-assignment](./04-logic-control-flow/07-logical-assignment/script.js)

> [04-logic-control-flow/08-ternary-operator](./04-logic-control-flow/08-ternary-operator/script.js)

# CHAPTER 5: LOOPS AND HIGH ORDER ARRAY METHODS

> [05-iteration-array-methods/01-for-loop](./05-iteration-array-methods/01-for-loop/script.js)

> [05-iteration-array-methods/02-break-and-continue](./05-iteration-array-methods/02-break-and-continue/script.js)

> [05-iteration-array-methods/03-while-do-while](./05-iteration-array-methods/03-while-do-while/script.js)

[CHALLENGE](./05-iteration-array-methods/04-fizzbuzz-challenge/04-fizzbuzz-challenge.md)

> [05-iteration-array-methods/04-fizzbuzz-challenge](./05-iteration-array-methods/04-fizzbuzz-challenge/script.js)

> [05-iteration-array-methods/05-for-of-loop](./05-iteration-array-methods/05-for-of-loop/script.js)

> [05-iteration-array-methods/06-for-in-loop](./05-iteration-array-methods/06-for-in-loop/script.js)

> [05-iteration-array-methods/07-forEach](./05-iteration-array-methods/07-forEach/script.js)

> [05-iteration-array-methods/08-filter](./05-iteration-array-methods/08-filter/script.js)

> [05-iteration-array-methods/09-map](./05-iteration-array-methods/09-map/script.js)

> [05-iteration-array-methods/10-reduce](./05-iteration-array-methods/10-reduce/script.js)

[CHALLENGE](./05-iteration-array-methods/11-array-method-challenges/11-array-method-challenges.md)

> [05-iteration-array-methods/10-reduce](./05-iteration-array-methods/11-array-method-challenges/script.js)

# CHAPTER 6: DOM MANIPULATION
