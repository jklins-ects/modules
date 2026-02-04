// import * as mu from "./mathUtil.js";
// console.log(mu); //it's an object

import { PI, getCircumference } from "./mathUtil.js";

console.log(PI);

console.log(getCircumference(5));

let myObject = {
    color: "blue",
    height: 87,
    weight: 150,
};

//destructuring - pulling values out of an object
// property names must match
let { color, height, weight } = myObject;

console.log(color);
