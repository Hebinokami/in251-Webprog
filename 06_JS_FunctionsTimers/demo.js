let num1 = 1;         //globale Variable 
 
function test() { 
  var num2 = 2;       //lokale Variable 
  console.log(num1 + num2); //nur in Fkt. bekannt 
  num1++; 
} 

test();
console.log(num1 + num2); 