let dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
let dia;
do{
    dia = prompt(`Ingrese el numero del dia (entre 0 y 6)`);
}while(dia<0 || dia>6);

console.log(`Dia ingresado: ${dias[dia]}`);
document.writeln(`<h2>Dia ingresado: </h2> ${dias[dia]}`);