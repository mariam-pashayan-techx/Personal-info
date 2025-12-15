//personal info
let firstName = "Mariam";
let lastName = "Pashayan";
let birthYear = 2004;
let currentYear = 2025;
let isStudent = true;
let arr = ["singing", "painting", "listening to music"];
const contacts = {
    email: "mariam.pashayan@mail.ru",
    phone: 123456,
    city: "Stepanakert",
}

console.log("Hi, my name is " + firstName + " " + lastName + ". " + "I live in " + contacts.city + ".");
console.log("I am " + (currentYear - birthYear) + " years old and currently " + (isStudent ? "a student": "not a student)") + ".");



//Type Coercion & Comparison
let ageString = "25";
let ageNumber = 25;
console.log(ageNumber == ageString);
console.log(ageNumber === ageString);

//types of both variables.
console.log(typeof ageString);
console.log(typeof ageNumber);



//number between 0 and 100
let grade = 90;
if(grade >= 90 && grade <= 100)
    console.log("A");
else if(grade >= 80 && grade <= 89)
    console.log("B");
else if(grade >= 70 && grade <= 79)
    console.log("C");
else if(grade >= 60 && grade <= 69)
    console.log("D");
else console.log("F");



//switch case 
switch(grade)
{
    case "A":
        console.log(" “Excellent work!”");
        break;
    case "B":
        console.log("“Good job!”");
        break;
    case "C":
        console.log("“Keep improving.”");
        break;
    case "D":
        console.log("“Try harder.”");
        break;
    case "F":
        console.log("“Needs serious effort.”");   
        break;
}



//using ternary operator
console.log(grade >= 70? "“You passed.”": "“You failed.”");