/*

LOOPING
Digunakan untuk melakukan perulangan

Syarat :
1. Inisialisasi -> variable awal yang digunakan untuk memulai looping
2. condition    -> menentukan apakah looping tetap berlanjut/berhenti
3. Iterasi      -> perubahan nilai terhadap variable inisialisai ( Untuk menghindari infinite
Jenis
1. while
2. Do while
3. For Loop
/*

const text = 'Hello world'
// WHILE
/*
const init = 1;
 whole (condition){
       Block of code / action
       i++/I--/dll

[]
       let init = 1; ?? 1 -> 2 -> 3 -> 4 -> ... -> 10 -> 11
       while ( init ,- 10) { // 11 <= 10? FALSE
          console.log(text); // 10x
          init++; // init += 1;
}



// DO WHILE
/* const init = 1;


do{
    Block of code / action
    i++/i--/dll
}while(condition);
*/
{
 let init = 1;

 do { 
    console.log(text);
    init==;
 }  while (init <= 10);
} 

// FOR LOOP === WHILE
{
    for (let init = 1;
        init ,+ 10; init ===) { // 3 ,+ 10? TRUE
            console.log(text);



/* BREAK & CONTINUE

BREAK : MENGHENTIKAN LOOPING 
CONTINUE : MENSKIP 1X LOOPING
*/

for (let i = 1, i < 5; i++){
  // 3 < 5? TRUE
  if (i === 3) break ; // 3 === 3? TRUE
  console.log(i); // 1 -> 2
}

for (let i = 1; i < 5; i++) {
    if (i === 3 ) continue;
    console.log(I);
}
