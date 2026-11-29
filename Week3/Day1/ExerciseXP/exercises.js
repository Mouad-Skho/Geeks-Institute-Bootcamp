// Exercise 1 : Find the numbers divisible by 23
function displayNumbersDivisible(divisor) {
    let sum = 0;
    console.log("Outcome : ");
    for (let i = 1; i <= 500; i++) {
        if (i % divisor === 0) {
            console.log(i);
            sum += i;
        }
    }

    console.log(`sum : ${sum}`);
}
console.log("--------Divisible by 23--------");
displayNumbersDivisible(23);
console.log("--------Divisible by 3--------");
displayNumbersDivisible(3);
console.log("--------Divisible by 45--------");
displayNumbersDivisible(45);

// Exercise 2 : Shopping List

const stock = { 
    "banana": 6, 
    "apple": 0,
    "pear": 12,
    "orange": 32,
    "blueberry":1
}  

const prices = {    
    "banana": 4, 
    "apple": 2, 
    "pear": 1,
    "orange": 1.5,
    "blueberry":10
} 

let shoppingList = ["banana", "orange", "apple"];
function myBill(){
    let bill =0;
    for(let item of shoppingList){
        if (stock[item] > 0) {
            bill += prices[item];
            stock[item]--;
        }
    }
    return console.log(`Your bill is ${bill}`);
};

myBill();
console.log(stock);
// output: Your bill is 5.5
// { banana: 5, apple: 0, pear: 12, orange: 31, blueberry: 1 } 

// Exercise 3 : What’s in my wallet ?
function changeEnough(itemPrice, amountOfChange){
    const coinValues = [ 0.25 , 0.10 , 0.05 , 0.01 ];
    if (amountOfChange.reduce(( acc, count, i ) => acc + count * coinValues[i], 0 ) >= itemPrice) {
        return true;
    } else {
        return false;
    }
}
console.log(changeEnough(4.25, [25, 20, 5, 0]));
// output: true
console.log(changeEnough(14.11, [2,100,0,0])) 
// output: false
console.log(changeEnough(0.75, [0,0,20,5]))
// output: true

// Exercise 4 : Vacations Costs
console.log("--------Vacations Costs--------");
// function hotelCost(nights){
//     const numberOfNights = parseInt(nights);
//     if (isNaN(numberOfNights) || numberOfNights < 0) {
//         alert("Please enter a valid positive number of nights");
//         return hotelCost();
//     }
//     return console.log(numberOfNights * 140);
// }
// function planeRideCost(destination){
//         if (destination.toLowerCase() === "london") {
//             return console.log("183$");
//         } else if (destination.toLowerCase() === "paris") {
//             return console.log("220$");
//         } else if (destination && destination.trim() !== "") {
//             return console.log("300$");
//         } else {
//             alert("Please enter a valid destination");
//             return planeRideCost();
//         }
// }
// function rentalCarCost(days){
//     const numberOfDays = parseInt(days);
//     if (isNaN(numberOfDays) || numberOfDays < 0) {
//         alert("Please enter a valid positive number of days");
//         return rentalCarCost();
//     }
//     const totalCost = numberOfDays * 40;
//     return console.log(numberOfDays > 10 ? totalCost * 0.95 : totalCost);
// }
// function totalVacationCost(){
//     const nights = prompt("Please enter the number of nights you would like to stay in the hotel:");
//     const destination = prompt("Please enter your destination:");
//     const days = prompt("Please enter the number of days you would like to rent a car:");
//     return hotelCost(nights) + planeRideCost(destination) + rentalCarCost(days);
// }
// totalVacationCost();
// Exercise 5 : Users
console.log("--------Users--------");
const div = document.getElementById("container").innerHTML;
console.log(div);
const peteElements = document.querySelectorAll("li");
peteElements.forEach(element => {
    if (element.textContent.includes("Pete")) {
        element.textContent = element.textContent.replace(/Pete/g, "Richard");
        console.log(`Changed to :${element.textContent}`);
    }
});
const secondUl = document.querySelectorAll("ul")[1];
if (secondUl && secondUl.children[1]) {
    secondUl.children[1].remove();
}

const allUl = document.querySelectorAll("ul");
const firstUl = document.querySelectorAll("ul")[0];

allUl.forEach(ul => {
    if (ul.children[0]) {
        ul.children[0].textContent = "Mouad";
    }
    if(ul){
        ul.classList.add("student_list");
    }
    if(ul === firstUl){
        ul.children[0].classList.add("attendance", "university");
    }
});
const div0 = document.getElementById("container");
div0.setAttribute("style", "background-color: lightblue; padding: 20px;");
let names = [];
const listItems = document.querySelectorAll("li");
listItems.forEach(element => {
    names.push(element.textContent);
    if (element.textContent === "Dan") {
        element.style.display = "none";
    } 
    if (element.textContent === "Richard") {
        element.style.border = "1px solid";
    }
});
body = document.body;
body.style.fontSize = "20px";
if(div0.style.backgroundColor === "lightblue"){
    alert(`Hello ${names.join(" and ")} `);
}
