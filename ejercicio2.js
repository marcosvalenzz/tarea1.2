//Escribe una función en que dibuje una pirámide invertida en pantalla como la de la figura. //
//La altura se pasará como parámetro. Si se pasa una altura =0 o negativa, la función devolverá –1; //
//en caso contrario devolverá 0 (éxito) y pintará la pirámide.//

const prompt = require('prompt-sync')();

function piramide(altura) {
    if (altura <= 0) {
        return -1; 
    }

    for (let i = altura; i >= 1; i--) {
        let espacios = "";
        let asteriscos = "";

        for (let j = 0; j < (altura - i); j++) {
            espacios += " ";
        }
      
        for (let k = 0; k < (2 * i - 1); k++) {
            asteriscos += "*";
        }

        console.log(espacios + asteriscos);
    }

    return 0;
}

let altura = Number(prompt("Ingresar altura: "));
let resultado = piramide(altura);

if (resultado === -1) {
    console.log("Altura inválida");
} 