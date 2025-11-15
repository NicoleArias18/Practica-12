//funcion de un semaforo
//todos los ejercicios una funcion y readline
import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// rl.question("Elige el color del semaforo ❤️💛💚", (color)=>{
// switch (color){
//     case 'rojo':
//         console.log("Eligiste el semaforo color rojo ❤️")
//         break;
//         case 'amarillo':
//             console.log(`Elegiste el semaforo color ${color} 💛`)
//             break;

//         case 'verde':
//             console.log("Elegiste el semaforo color verde 💚")
//             break;

//             default:
//                 console.log("ERROR. el color no existe")
//                 break

// }
// rl.close()

// })

//Bucles en js
// let rutas =["90B", "90G", "90F", "90FA"]

// for(let i = 0; i < rutas.length; i++){
//     console.log("Ruta: ",rutas[i])
//     console.log("Item", i)
// }
//CONTADOR
// rl.question("Ingrese hasta que numero quiere que llegue el contador ", (n)=>{
//     let toNum = parseInt(n)
//     for(let i =0; i < toNum; i++){
//         if(i % 2 == 0){
//             console.log(i)
//         }
//         rl.close()
//     }
// })

// const nombres = ["Ken", "Chepe", "Raquel", "Josue", "Stan"]
// let arrayRandom = []

// for(let i = 0; i < nombres.length; i++){
//     arrayRandom.push(nombres[Math.floor(Math.random() * nombres.length)])
//     console.log(arrayRandom[i])

// }
// console.log(arrayRandom)

//for of
for (let nombre of nombres){
    console.log()
}

