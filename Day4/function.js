/*
FUNCTION
sebuah wadah untuk menampung code. tujuannya agar code yg kita tulis menjadi re-use


1. declarative function
2. expression function
3. arrow function
*/

/* declarative function */
function Printfrit() {
    const fruits = ['apel,'jeruk', 'mangga'];
    for (let item of fruits) {
        console.log(item);
    }
}

PrintFruits();
PrintFruits();
PrintFruits();
PrintFruits();
PrintFruits();

/* Expretion Function */
const PrintOut = function ()
console.log('Expretion Function');
};
PrintOut();







/* HOISTING */
Output ();
function Output() {
    console.log('output');
}

// PrintOutput ();
// var PrintOutput = function () {
// console.log('print Output');
// };

// PrintFn();
// const PrintFn = () => {
//};

/* Function whit PARAMETERS & ARGUMENTS
*/
function Greeting(username, emil) {
    console.log('Hello, ${username}. ${email}'

}
Greeting('user', 'user@gmail.com');
Greeting('admin', 'admingmail.com');
Greeting('super admin', 'superadmin@gmail.com');




/* FUNCTION WHIT RETURN
1. ketika hasil dari function tsb di gunakan di code bagian lain
2. seperate of concern

/*
const result = penjumlahan (10,3); // 13
function penjumlahan(num1, num2) {
return num1 + num2;

Output(result);
function Output(finalOutput) {
console.log(finalOutput);
}
