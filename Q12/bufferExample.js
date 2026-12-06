// Q12: Buffer Operations in Node.js

console.log("=== Node.js Buffer Operations ===\n");

// 1. Create a Buffer from a string
const strBuffer = Buffer.from("Hello Node.js");
console.log("1. Buffer created from string 'Hello Node.js'.");

// 2. Display the Buffer content in raw, string, and JSON formats
console.log("\n2. Displaying Buffer in different formats:");
console.log("   Raw format   :", strBuffer);
console.log("   String format:", strBuffer.toString());
console.log("   JSON format  :", JSON.stringify(strBuffer.toJSON()));

// 3. Create an empty Buffer of size 10 and fill it with a value
const filledBuffer = Buffer.alloc(10);
filledBuffer.fill("A");
console.log("\n3. Empty Buffer of size 10 filled with 'A':");
console.log("   Raw format   :", filledBuffer);
console.log("   String format:", filledBuffer.toString());

// 4. Modify Buffer content using indexing
// ASCII code for 'Z' is 90, 'B' is 66
filledBuffer[0] = 90; // 'Z'
filledBuffer[1] = 66; // 'B'
console.log("\n4. Modified Buffer using indexing (index 0 -> 'Z', index 1 -> 'B'):");
console.log("   Raw format   :", filledBuffer);
console.log("   String format:", filledBuffer.toString());

// 5. Concatenate two Buffers and display the result
const bufferOne = Buffer.from("Full Stack ");
const bufferTwo = Buffer.from("Development");
const combinedBuffer = Buffer.concat([bufferOne, bufferTwo]);

console.log("\n5. Concatenating two Buffers:");
console.log("   Buffer 1     :", bufferOne.toString());
console.log("   Buffer 2     :", bufferTwo.toString());
console.log("   Combined Raw :", combinedBuffer);
console.log("   Combined Str :", combinedBuffer.toString());
