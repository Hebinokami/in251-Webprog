//Objects
let msg = {};  //short form for "new Object();"

msg.payload = 21;
msg.topic = "temperature";
msg.alarm = false;    //dot notation

msg['alarm'] = true;  //index notation

msg['timestamp'] = new Date();  //adding a new property

console.log(msg);

//JSON - JavaScript Object Notation
msg = {
   payload : 21,
   topic: "temperature",
   alarm: false
}

//Dynamically accessing properties of an object
let key = "topic";
console.log(msg[key]);

//Iterating over all properties of an object
for (let key in msg) {
  console.log(key, msg[key]);
}

//Modern way to iterate over all properties of an object
Object.entries(msg).forEach(([key, value]) => {
  console.log(key, value);
});