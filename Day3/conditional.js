/*
CONDITIONAL
Membuat keputusan. Condition yang di berikan itu berupa
- IF
- IF ELSE
- IF - ELSE IF - ... - ELSE
- SWITCH

*/

// IF
/* 
   if(condition) {Block of code}
   */
  const age = 20
  if (age>=17){
      console.log('you can create an identitu card');
  

  };

  // IF ELSE
  /*    if(condition) {
        Block of code
}else{
       block of code
]

*/








// IF - ELSE IF - ELSE IF - ... - ELSE
const studenScore = 99;

if (studenScore >= 90) {
  console.log('Student grade is A');
} else if (studenScore>=85) {
 console.log('studenScore Grade isB');
} else if (studenScore >= 70) {
 console.log('Studen Grade is C');
} else{
    console.log('Studen Grade is D');
}


// SWICTH CASE
const grade = 'C';

switch (grade){
       case 'A':
        console.log('excellent exam score!');
        break;
        case 'C':
        console.log('ok exam scro!');
        break;
        default:
        console.log('Bad exam score');
        break; }