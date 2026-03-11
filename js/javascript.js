//funcion declarada

// function estoEsUnaFuncion () {
//     console.log("UNO");
//     console.log("DOS");
//     console.log("TRES");
    
// }

//INVOCACIONDE LA FUNCION

// estoEsUnaFuncion()
// estoEsUnaFuncion()
// estoEsUnaFuncion()
function unaFuncionQDevuelveValor(){
     console.log("UNO");
     return 19;
    console.log("DOS");
    console.log("TRES");
    return "la funcion ha retornado una cadena de texto"
}

// let valorDeFuncion = unaFuncionQDevuelveValor();
// console.log(valorDeFuncion);

funcionDeclarada()

function saludar(nombre, edad) {
    console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años`);
}

saludar("NEGRA", 1) 

// funciones DECLARADAS vs Funciones EXPRESADAS


function funcionDeclarada(){
    console.log("Esta es una funcion DECLARADA, puede invocarse en cualquier parte de nuestro codigo, incluso antes de que la funcion sea declarada");
    
}
funcionDeclarada()


// funcion Anonima
const funcionExpresada = function(){
    console.log("Esto es una funcion expresada, es decir, una funcion que se le ha asignado como valor a una variable , si invocamos esta funcion antes de su definicion JS nos dira....,  NO PODEMOS ACCEDER PORQUE NO SE INICIALIZO")
    
}

funcionExpresada()

// EJERCICIOS

// Crea una función que:

// Imprima "Calculando..."

// Reciba dos números

// Devuelva la suma

// Guarda el resultado en una variable y muéstralo

function multiplicar (a,b){
    console.log("CALCULANDO....");
    return a * b ;
    
}

let resultado = multiplicar(5,10);
console.log("resultado: ", resultado);

// ejercicios 2
function pruebaReturn() {
    console.log("Inicio");
    return "Fin";
    console.log("Esto no se ejecuta");
}

let valor = pruebaReturn();
console.log(valor);

//si hay return JS ignora lo demas...

// ejercicio 3

console.log("resta: ", resta(100 ,47));


function resta (c,d){
    return c - d;
}
// puede ser invocada incluso antes de ser escrita 

// ejercicio 4
function sumar (e,f){
    return e + f;
}
console.log("sumar: ", sumar(20,17));

// ejercicio 5

function presentarse (nombre, edad, ciudad){
    console.log(`Hola soy ${nombre}, tengo ${edad} años y vivo en ${ciudad}`);
}
presentarse("Maria Veronica Torres", 37, "Burzaco");

function parInár (numero){
    if (numero %2 === 0){
        return "Es PAR";
    }
    else {
        return "Es INPAR";
    }
}
console.log(parInár(4)); //PAR
console.log(parInár(7)); //INPAR


