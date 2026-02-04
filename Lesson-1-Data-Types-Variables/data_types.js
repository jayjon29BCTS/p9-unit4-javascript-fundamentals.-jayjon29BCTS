//Primative data types
// 1. Strings
let firstName = "Satoru";
let lastName = 'Gojo';
let message = `Hello`;
console.log(message + firstName + lastName);
console.log(message + " " + firstName + " " + lastName);
console.log(message , firstName , lastName);
//Template Literals `${Variable}` - works only with backtics
console.log(`Message: ${message}, Name: ${firstName} ${lastName}`);
console.log('Message: ${message}, Name: ${firstName} ${lastName}');

//2. Numbers
let integer = 69;
let decimal = 4.20;
let negative = -67;
let zero = 0;
console.log(integer + "5")

//3. Booleans,
let isLoggedIn = true;
let hasPermission = true;

// Undefined and Null: Empty or missing values
let undefinedVariable; //variable declared but not assigned
let emptyVariable = null; //Intentionally empty value

//typeof function
console.log(typeof message);
console.log(`Data Type of ${message}: ${typeof message}`);
console.log(`Data Type of ${integer}: ${typeof integer}`);
console.log(`Data Type of ${isLoggedIn}: ${typeof isLoggedIn}`);
console.log(`Data Type of ${undefinedVariable}: ${typeof undefinedVariable}`);


// let number = prompt("Enter a Number:")
// console.log(number * 5);
// console.log(`Data Type of ${number}: ${typeof number}`);

//Console.log Methods
console.info("Info Message");
console.warn("Info Warn");
console.error("Info Error");

const item = "book";
const price = 29.99;
const quantity = 2;
//Multiline string with embedded expressions
console.log(`
    Order Summary:
    Item: ${item}
    Price: ${price}
    `);