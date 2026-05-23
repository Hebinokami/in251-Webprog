async function fetchText() {
  const response = await fetch('http://ip-api.com/json/');
  const text = await response.text();
  return text;
}

// Variante 1  (Error ?)
let txt = fetchText();
console.log(txt);     //was kommt zurück ?

// Variante 2
// async function main() {
//   const txt = await fetchText();
//   console.log(JSON.parse(txt));
// }
// main();


// Variante 3 - Immediately Invoked Function Expression.
// (async () => {
//   const txt = await fetchText();
//   console.log(JSON.parse(txt));
// })();

// // Variante 4  - fetch with flow api
// fetchText().then(txt=>console.log(txt)); 