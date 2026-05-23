fetch("http://ip-api.com/json/")   // would return a Promise
  .then(resp => resp.json())       // works with previous Promise and returns a new Promise
  .then(data => {                  
    console.log(data);
  })
  .catch(error => {                // Catch errors during the fetch or JSON parsing
    console.log("Fehler:", error);
  });