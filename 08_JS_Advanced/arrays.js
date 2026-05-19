let numbers = [12, 34, 68, 77, 43]; //short form for "new Array();"
console.log(numbers[1]);            //indexing starts at 0, now we get 34
numbers[1]=33;                      //writing like a variable
console.log(numbers.length+' Nrs:'+numbers);  //length is a property not a method    

let fruits = ["apple", "banana", "cherry"];   //array of strings
console.log('Nr of fruits:', fruits.length);

for (let i = 0; i < fruits.length; i++) {     //Var 1: Classic for loop
  console.log(fruits[i]);
}

for (const fruit of fruits) {         //Variant 2: for..of loop
  console.log(fruit);
}

fruits.forEach(f => console.log(f));  //Variant 3: forEach with lambda

let person = [
  { name: "Anna", age: 25 },
  { name: "Ben", age: 30 }
];

console.log(personen[0].name); // Anna