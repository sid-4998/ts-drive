// TypeScript is just JavaScript with added syntax of types.
// It is a syntactic superset of JavaScript which adds static typing
// hence all the syntax of TypeScript is same as JavaScript with some 
// added syntax of types.


// Why to use TypeScript instead of JavaScript?

// In JavaScript it is difficult to understand what types of data are
// being passed around. Function parameters and variables do not have 
// any information on what type of data is being used.
// So developers either need to look into the documentation or guess 
// by the implementation of the code to find out what type of data is 
// being used. To Solve this TypeScript allows us to pass types along
// with the data being used. If the type of data and data do not match,
// TypeScript reports an error.

// TypeScript uses compile time checking, which means TypeScript ensures
// that the specified types match before running the code and not while 
// running the code.

// Vs code has built in support for TypeScript language but its need a 
// a compiler to transpile the TypeScript code into JavaScript

// Always install the TypeScript compiler as a devDependency in your
// projects in order to avoid version compatibility issues.

// npm install typescript --save-dev

// Installing globally

// npm install -g typescript
// A global installation helps to access 
// the tsc command from anywhere in the directory

// But when contributing in a team, different 
// team mates may have different typescript global versions
// which may cause subtle errors when using typescript in the codebase 

// Configuring the compiler
// npx tsc --init

// This creates a tsconfig.json file
// You can configure this file according to your project needs

// Transpile your TypeScript into JavaScript
// npx tsc introduction.ts

// Then compile your code using the transpiled JavaScript code
// node intoduction.js

function greet(name: string) : string {
    return `Hello ${name}`;
}

const message: string = greet('Sid');
console.log(message);