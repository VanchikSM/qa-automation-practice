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