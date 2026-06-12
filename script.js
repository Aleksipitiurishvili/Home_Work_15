let age = prompt ("please enter your age");
let movie = prompt("please enter movie type regular or 3D");
let time = prompt ("please enter time of day matinee or evening");
let promoCode = prompt("please enter your promocode");

let price = 0;
let percent = 25;

switch (true) {
   case (age < 10) : 
   price = 5;
   break;
   case (age > 10 && age <= 65): 
   price = 15;
   break;
   case (age > 65):
    price = 10;
        break;
}

if (movie === "3D" || movie === "3d"){
    price += 5;
}
if (time === "evening" || time === "EVENING"){
    price +=5;
}
if (promoCode === "REEDU") {
    price = price * (1 - percent / 100 );
    console.log("you get 25% sale ");
}
console.log(`Your ticket price is ${price} GEl`);