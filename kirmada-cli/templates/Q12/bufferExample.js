// 1. Create buffer from string
const b = Buffer.from("Hello");

// 2. Display buffer (raw, string, JSON)
console.log(b);
console.log(b.toString());
console.log(b.toJSON());

// 3. Create empty buffer of size 10 and fill it
let b1 = Buffer.alloc(10);
b1.fill("A");
console.log(b1.toString());

// 4. Modify buffer using indexing
b1[0] = 66;
console.log(b1.toString());

// 5. Concatenate two buffers
let x = Buffer.from("Hello ");
let y = Buffer.from("World");
let z = Buffer.concat([x, y]);
console.log(z.toString());
