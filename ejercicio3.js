//El  juego de adivinar un número. El valor a adivinar lo tendremos puesto en una variable el valor que nosotros queramos.//
//El número será entre 1 y 100. El programa debe dar pistas de si el número a adivinar es mayor o menor que el introducido.//
const prompt=require (`prompt-sync`)();
let flagFormato = true;
let numerosecreto = Number(Math.random() * 100) + 1;
let numeropersona = Number(prompt("Adivina el número entre 1 y 100: "));

while (numeropersona < 1 || numeropersona > 100) {
    numeropersona = Number(prompt("Incorecto, vuelve a intentarlo: "));
    flagFormato = false;
}

while (numeropersona !== numerosecreto) {
    if (numeropersona < numerosecreto) {
        console.log("El número es mayor.");
    } else {
        console.log("El número es menor");
    }
    numeropersona = Number(prompt("Intentalo de nuevo: "));
    
    while (isNaN(numeropersona) || numeropersona < 1 || numeropersona > 100) {
        numeropersona = Number(prompt("Número inválido, intentalo de nuevo: "));
        flagFormato = false;
    }
}

console.log("Lo adivinaste");