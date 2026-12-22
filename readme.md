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
