let userName:string = "Alex";
let userAge:number = 25;
let isLoggedIn: boolean = true;

console.log(userName);
console.log(userAge);
console.log(isLoggedIn);


let productName = "Laptop";
let productPrice = 15000;
let isAvailable = true;

console.log(productName);
console.log(productPrice);
console.log(isAvailable);

let testName = "User login with valid credentials";
let testStatus = "Passed";
testStatus = "Failed";
let bugCount = 0;
bugCount = 3;
let isTestSuccessful = true;
isTestSuccessful = false;

console.log(testName);
console.log(testStatus);
console.log(bugCount);
console.log(isTestSuccessful);


function checkValue(value:string|number){
    if(typeof value === "number"){
        console.log(value.toFixed(1));
    } else {
        console.log(value.toUpperCase());
    }
}
checkValue("passed");
checkValue(12);

function checkEmail(email: string|null|undefined){
    if (email !== null && email !==undefined){
        console.log(email.toUpperCase());
    } else{
        console.log("Email is missing");
    }
}

checkEmail("test@gmail.com");
checkEmail(null);
checkEmail(undefined);