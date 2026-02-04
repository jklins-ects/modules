// a module is a file that contains code you can reuse in other programs.

// you can have code used just in this file, and code that is exposed to the outside.
// export is used to expose code

export const PI = 3.14159;

export function getCircumference(radius) {
    return 2 * PI * radius;
}

function someThing() {
    console.log("I'm some thing");
}
