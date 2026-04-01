/*Data Types - string, number, boolean, array, tuple, void, never, type, any, unknown */

// const a: string = "Hello, World!";
// const b : number = 42;
// const c : boolean = true;

// array
// const d: number[] = [1, 2, 3, 4, 5];

// d.push(9)
// console.log(d);

// tuple
// const e: [number, number, number] = [1, 2, 3];

// e.push(9)
// console.log(e);

// void
// function greet(name : string): void {
//     console.log(`Hello, ${name}!`);
// }

// greet("Alice");

// never
// function greeting(name: string): string {
//     return `Hello, ${name}!`;
// }

// greeting("Alice");

// type
// type User = {
//     name: string,
//     age: number,
//     isMale: boolean
// }

// const user: User = {
//     name: "test",
//     age: 30,
//     isMale: true
// }

// function greettt (data: User): void {
//     console.log("hello " + data.name + " your age is " + data.age);
// }

// greettt(user);

// any
// let y:any
// y = "hell"
// console.log(y.toUpperCase());

// unknown
let y:unknown
y = 123

if (typeof y === "string") {
    console.log(y.toUpperCase());
}


