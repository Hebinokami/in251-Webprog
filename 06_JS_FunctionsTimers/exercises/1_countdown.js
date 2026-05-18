let count = 10;

function countdown() {
console.log('Countdown: ' + count);

  if (count <= 0) { console.log("--> !!! START !!! -->");
  clearInterval(timer);
  }
  count--;
  }

  let timer = setInterval(countdown, 1000);