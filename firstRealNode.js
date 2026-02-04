//client side js CANNOT access resources outside of the browser.
// eg. It cannot access the file system
// node js is a tool that lets you use js outside of the web browser.

// access the file system:

//import the fs module (a node module, like a library in python)
import * as fs from "node:fs";

//options to read a file. fs.readfile, fs.readfilesync
//readfile is async - so the program continues while it does it's thing
//readfilesync will hold up the program until the file is read.

let data = fs.readFileSync("data.json");
data = JSON.parse(data);
console.log(data);
data.memo = "this is a memo";
fs.writeFileSync("output.json", JSON.stringify(data));
