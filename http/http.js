// The http and https modules in Node.js are built-in libraries that provide a low-level interface for creating web servers and making network requests.

const http = require("http");
const server = http.createServer((req, res) => {
    if(req.url == "/"){
        res.end("Hello World!");
    }else if(req.url == "/about"){
        res.end("I am Working as a Software developer.")
    }else{
        res.end("Please check the routes");
    }
});

server.listen(3000, () => {
console.log(`Server starts on http://localhost:3000`);
})

