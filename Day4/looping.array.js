const fruits = ['jeruk', 'apel','mangga', 'belimbing'];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

for (let i = 0; i <= fruits.length - 1;i++) {
    console.log(fruits[i]);
}



/*
PERFIX : ++i, --i Mengembalikan nilai setelah variable di modif
POSTFIX : i++, i-- Mengembalikan nilai sebelum variavle di modif
*/

let number = 5;
number++;
console.log(number);

let num = 3;
let newNum = +num;