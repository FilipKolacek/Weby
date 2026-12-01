let cislo = prompt("Zadej číslo:");
let cislo2 = prompt("Zadej druhé číslo:");
let znak = prompt("Zadej znak (+, -, *, /):");
if (cislo >= 20 && cislo2 <= 50) {
    if (znak == "+") {
        console.log(Number(cislo) + Number(cislo2));}  
    else if (znak == "-") {
        console.log(Number(cislo) - Number(cislo2));}
    else if (znak == "*") {
        console.log(Number(cislo) * Number(cislo2));}
    else if (znak == "/") {
        console.log(Number(cislo) / Number(cislo2));}
    else {
        console.log("Neplatný znak");}
} else {
    console.log("Čísla nejsou v daném rozsahu");}