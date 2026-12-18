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
