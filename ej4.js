import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//  Contador regresivo: Muestra los números desde N hasta 1 usando for y luego con 
// while. 

// function contadorRegresivo(){
//     rl.question("Ingrese un numero",(num)=>{
//         let N = Number(num)
//         for(let i=N; i>=1; i--){
//             console.log(i)
//         }
//  rl.close()
//     })
// }

// contadorRegresivo()

function contadorRegresivoWhile(){
    rl.question("Ingresa un numero", (num)=>{
        let N = Number(num)
        let i = N

        while (i>=1){
            console.log(i)
            i--
          
         
        }
        rl.close()
        
    })
}

contadorRegresivoWhile()