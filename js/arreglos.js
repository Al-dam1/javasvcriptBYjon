const a = []; //areglos vacio
const b = [1, true, "maria",["A", "B", "C"]];

console.log(a);
console.log(b);
console.log(b.length);
console.log(b[2]);
console.log(b[3][2]); //accedo al elemento C
console.log(b[3][0]);

//accedo al objeto array con el metodo OF
const c = Array.of = ["x", "y", "fju", 9,2, 3];
console.log(c);


//arreglo de 100 posiciones., fueron inicialiazadas con false.
// const d = Array(100).fill(false);
// console.log(d);

//E y F ya no se acostumbra a usar en arrays
const e = new Array();
console.log(e);

const f = new Array(1,2,3,true,false);
console.log(f);


const colores = ["rojo", "verde", "azul"]
console.log(colores);
colores.push("negro");

console.log(colores);
colores.pop()
console.log(colores);

//con forech podempos recorrer los parametros
colores.forEach(function (el, index){
    console.log(`<li id="${index}">${el}</li>`);
    
})


