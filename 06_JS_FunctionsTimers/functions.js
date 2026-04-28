//conventional function declaration
function add(a,b) {
  return a+b;
}

//function as a variable
const sub = function (a,b) {
  return a-b;
};

let result = add(3,0.1415926);
console.log(result);

//function as a arrow/lambda
const mul = (a, b) => {
  return a * b;
};
console.log(mul(3, 5));

//function as a arrow/lambda with implizit return
const div = (a, b) => a / b;
console.log(div(10, 5));

//function with functionparameter
function calc(a, b, op) {
  let result=op(a, b);
  return result;
}

console.log(calc(3,4,mul));