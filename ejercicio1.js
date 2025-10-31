const readline = require ('readline');

const rl = readline.createInterface({
    input : process.stdin,
    output: process.stdout
})

function ordenarcadena (cadena){
    return cadena.split ('').sort().join('');

}

rl.question ('ingrese una palabra o frase : ', (texto) =>{
    const resultado = ordenarcadena (texto);
    console.log ('cadena ordenada' , resultado );
    rl.close();

})