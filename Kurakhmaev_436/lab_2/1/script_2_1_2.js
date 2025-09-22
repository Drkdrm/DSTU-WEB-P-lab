let n = 1;
let result = 0;

while (true) {
  if (3 * Math.pow(n, 5) - 730 * n < 5) {
    result = n; 
    n++;
  } else {
    break; 
  }
}

alert("Наибольшее целое n = " + result);

