let x = parseFloat(prompt("Введите значение x:", "2"));
let eps = 1e-6;

let y = x;      
let k = 2;      
let term;

do {
  term = Math.pow(-1, k + 1) * (2 * k - 1) / Math.pow(x, 2 * k - 1);
  if (Math.abs(term) < eps) break;

  y += term;
  k++;
} while (true);

alert("Результат y = " + y.toFixed(6));
