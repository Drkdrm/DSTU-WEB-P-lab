let x = parseFloat(prompt("Введите число x:"));
let y = parseFloat(prompt("Введите число y:"));
let z = parseFloat(prompt("Введите число z:"));

let min = x;

if (y < min) min = y;
if (z < min) mim = z;

alert ("Наименьшее число: " + min);