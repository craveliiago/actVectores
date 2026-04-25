let nombres = [];
for(let i=0; i<6; i++){
    let nombre = prompt(`Ingrese hasta 6 nombres`);
    nombres.push(nombre);
}

document.writeln(`<h2>Nombres ingresados: </h2> <h3>${nombres}</h3>`);
console.log(`Nombres ingresados: ${nombres}`);

let orden = nombres.sort();
document.writeln(`<h3>Nombres en orden: </h3> ${orden}`);
console.log(`Nombres en orden: ${orden}`);

document.writeln(`<br>Cantidad de nombres: ${nombres.length}`);
console.log(`Cantidad de nombres: ${nombres.length}`);

let nombreBuscar = prompt(`Ingrese un nombre para encontrarlo`);
let buscar = nombres.indexOf(nombreBuscar);
if(buscar !== -1){
    alert(`El nombre buscado si existe`);
    document.writeln(`<br>El numero buscado se encuentra en el indice: ${buscar}`);
}
else{
    alert(`No existe el nombre buscado`);
}