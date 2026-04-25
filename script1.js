let generos = ["Jazz", "Blues"];
console.log(generos);

generos.push("Rock-n-Roll");
console.log(generos);

let medio = Math.floor(generos.length / 2);
generos[medio] = "Classics";
console.log(generos);

let primero = generos.shift();
console.log(`Elemento eliminado:  ${primero}`);
document.writeln(`Elemento eliminado:  ${primero}`);

generos.unshift("Rap", "Reggae");
console.log(generos);
document.writeln(`<h2>Resultado final: </h2> <br> ${generos}`);