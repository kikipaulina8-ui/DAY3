

























const input = '';
if (
    input ==='' ||
    input === 0 ||
    input === null ||
    input === undefined ||
    input === NaN
) {
    console.log('Input is invalid');
} else {
     console.log ('Input is valid');
}

if (!input ) {
    // input === | false > true
    console.log('input is invalid');
} else {
    console.log('Input is valid');
}

if (input) {
    // input === true
    console.log('Input is valid');
    } else {
        console.log('Input is invalid');
    }

    /*
    LOGICAL OPERATOR
    Membandingkan hasil dari suatu kondisi

    OR ( || )
    =ketika ada 1 kondisi bernilai true, maka hasil akhir akan true

    AND (&&)
    - ketika ada 1 kondisi bernilai false, maka hasil akhir akan false

    NOT (!)
    - Negasi / reserse


    consol.log(10 > 10|| 3 <= 3); // FALSE || TRUE > TRUE
    console.log('abs' === '1' || '12' === '12'); // FALSE || TRUE || TRUE > TRUE

    console.log(| ( 1 === '1' && "ABC'" == 'ABC')); //  | (FALSE) > TRUE