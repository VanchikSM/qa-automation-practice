function checkTestStatus(status: string){
    console.log("Test status: " + status);
}
checkTestStatus("Passed");
checkTestStatus("Failed");
checkTestStatus("Blocked");


function getUserNAme():string{
    return "Alex";
};
console.log(getUserNAme());

function getUserAge():number{
    return 25;
};
console.log(getUserAge());

function isUserLoggedIn():boolean{
    return true;
};
console.log(isUserLoggedIn());

function calculateAge(birthYear: number): number{
    return 2026-birthYear;
}
console.log(calculateAge(2000));

function multiply(a:number,b:number):number{
    return a*b;
}
console.log(multiply(5,4));

function showUserInfo(name:string,age:number):void {
    console.log("User "+name + " is " + age +" years old")
}
showUserInfo("Alex", 25);

function checkPassword(password:string):boolean{
    return password.length >=8;
}
console.log(checkPassword("qwerty123"));
console.log(checkPassword("12345"));

function checkEmail(email:string):boolean{
    return email.includes("@");
}
console.log(checkEmail("test@gmail.com")); // true
console.log(checkEmail("testgmail.com"));  // false

function checkUsername(username:string):boolean{
    return username.length >=5;
}
console.log(checkUsername("Vanchik")); // true
console.log(checkUsername("Alex"));    // false

function validateUser(username:string,age:number):boolean{
    return username.length >=5 && age >=18;
}
console.log(validateUser("Vanchik", 25)); // true
console.log(validateUser("Alex", 25));   // false
console.log(validateUser("Vanchik", 16)); // false

function calculateTotal(price:number,quantity:number,discount?:number):number{
    return (price*quantity)-(discount ||0);
}
console.log(calculateTotal(100, 2));      // 200
console.log(calculateTotal(100, 2, 50));  // 150
console.log(calculateTotal(50, 3, 0));    // 150

const checkAge = function(age:number):boolean{
    return age >=18;
}
console.log(checkAge(25)); // true
console.log(checkAge(16)); // false

const isPositive =(a:number):boolean=>(a>0);
console.log(isPositive(10));  // true
console.log(isPositive(-5));  // false
console.log(isPositive(0));   // false

const calculateAge1 = (birthYear:number,currentYear:number):number=>currentYear-birthYear; 

console.log(calculateAge1(2000, 2026)); // 26
console.log(calculateAge1(1995, 2026)); // 31