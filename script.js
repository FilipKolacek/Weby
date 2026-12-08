let cislo = prompt("Zadejte číslo:");
let cislo2 = prompt("Zadejte druhé číslo:");
let cislo3 = prompt("o kolik chcete čísla posunout? ");
let postup = prompt("Od menšího k většímu? (ano/ne):");
if (postup === "ano") {
    for (let index = Number(cislo); index <= Number(cislo2); index += Number(cislo3)) {
        console.log(index);
    }
} else {
    for (let index = Number(cislo2); index >= Number(cislo); index -= Number(cislo3)) {
        console.log(index);
    }
}
