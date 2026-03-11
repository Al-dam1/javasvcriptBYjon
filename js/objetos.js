let a = new String("hola");
console.log(a);

const b = {};
console.log(b);
//dentro de un objeto a las variables se la van a llamar atributos/propiedades y a las funciones se les llama metodos
const jon = {
    nombre : "jon",
    apellido : "micho",
    edad : 22,
    pasaTiempo : ["correr", "hacer ejercicios", "dar clases"],
    soltero : true,
    contacto:{
        email: "damian.gmail.com",
        twiter: "el bananero",
        movil: "24892384234"
    },
    saludar: function(){
        console.log("hola :)");
        
    },
    decirMiNombre: function(){
      console.log(`hola me llamo ${this.nombre} ${this.apellido} y tengo ${this.edad} años`);
        
    }
}
console.log(jon);
console.log(jon["nombre"]);
console.log(jon.apellido);
console.log(jon.pasaTiempo);
console.log(jon.pasaTiempo[1]);
console.log(jon.contacto[0]);
jon.saludar();
jon.decirMiNombre();

console.log(Object.keys(jon)); //llaves
console.log(Object.values(jon)); //valores

//me permite saber si este objeto tiene una propiedad
console.log(jon.hasOwnProperty("nombre"));
console.log(jon.hasOwnProperty("nacimiento"));
