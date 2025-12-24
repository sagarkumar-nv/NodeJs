// Path module is a built in Nodejs module that provides tools for handling and transforming file paths across different OS.
//few path module methods
const path = require("path");

//const { join, resolve, basename } = require("path");      //we can either import specific method using destructuring

const filename = path.basename("/users/docs/file.txt");
console.log(filename);


const fullpath = path.join("/users", "docs", "file.txt");
console.log(fullpath);