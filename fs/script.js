//fs module in nodejs allows to perform I/O operations in async and sync ways.

const fs = require("fs");

fs.writeFileSync("newfile.txt", "Hello world", "utf-8", (err) =>{          //cerated a file
    if(err) console.error(err);

    console.log("First File Created");
})


fs.writeFileSync("file", "My Name is Sagar", "utf-8", (err) => {
    if(err) throw err;

    console.log("Second File created");
} )

let data = fs.readFileSync("./newfile.txt", "utf-8");               //read the file info
console.log(data);

console.log("Opening file");
fs.open("./newfile.txt", "r+", (err, res) => {
    if(err) {
        return console.log(err);
    }
    console.log("File open Successfully");
});

let newData = "\nLearn Node.js";

fs.appendFile(
    "newfile.txt", newData, "utf-8", (err) => {
        if(err) {
            throw(err);
        }
        console.log("Data is appended to file successfully");
    }
);

console.log("I am going to delete one file");
fs.unlink("./file.txt", (err) => {
    if(err) return err;

    console.log("File deleted Successfully")
})