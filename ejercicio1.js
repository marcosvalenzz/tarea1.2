// Desarrollar un algoritmo que permita ingresar la cantidad de hijos de N personas de una empresa, //
// donde ninguno de ellos es pareja de otro, validando que este valor no sea negativo. //
// Se declararán las variables junto con su tipo y ámbito bloque.//
//Por tanto, se pedirá el número de personas, cada pareja sólo cuenta una, y a continuación, se solicitará el número de hijos por cada persona.//
//Luego mostrar un cuadro resumen con la cantidad de personas que tienen hijos y los que no. //
//Además, mostrar el promedio de hijos por persona, número máximo de hijos, el número mínimo de hijos.//

const prompt = require('prompt-sync')();
let flagFormato = true;

let totalhijos = 0;
let maxhijos = 0;
let minhijos = 0;
let conhijos = 0;
let sinhijos = 0;

let Personas = Number(prompt("Número de personas en la empresa: "));

while (Personas <= 0) {
    Personas = Number(prompt("Inválido"));
    flagFormato = false;
}

for (let i = 1; i <= Personas; i++) {
    let cantidadhijos = Number(prompt(`Cantidad de hijos de la persona ${i}: `));
    
    while (cantidadhijos < 0) {
        cantidadhijos = Number(prompt("Número inválido"));
        flagFormato = false;
    }

    totalhijos += cantidadhijos;

    if (cantidadhijos > 0) {
        conhijos++;
    } else {
        sinhijos++;
    }

    if (i === 1) {
        maxhijos = cantidadhijos;
        minhijos = cantidadhijos;
    } else {
        if (cantidadhijos > maxhijos) {
            maxhijos = cantidadhijos;
        }
        if (cantidadhijos < minhijos) {
            minhijos = cantidadhijos;
        }
    }
}

let media = totalhijos / Personas;

console.log(`Con hijos: ${conhijos}`);
console.log(`Sin hijos: ${sinhijos}`);
console.log(`Media: ${media}`);
console.log(`Máximo de hijos: ${maxhijos}`);
console.log(`Mínimo de hijos: ${minhijos}`);

if (flagFormato==false) {
    console.log("Valores inválidos.");
}