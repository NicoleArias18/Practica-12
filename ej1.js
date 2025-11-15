import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Suma de números naturales: Solicita un número N y usa un ciclo (for/while) para 
// sumar los números del 1 al N. 

//For

// function sumaNumerosNaturales(){
    
//     rl.question("Ingresa un numero",(num)=>{
//         let suma=0
//         let numero = Number(num)

//         for (let i=1; i<=numero; i++){
//             suma +=i
//         }
//         console.log("La suma es igual a:", suma)
//         rl.close()

//     })

// }

// sumaNumerosNaturales()

//While

function sumaDeNaturales(){
    rl.question("Ingrese un numero",(num)=>{
        let numero = Number(num)
        let suma = 0
        let i = 1

        while(i <= numero){
            suma += i; i++
        }
        console.log("La suma es igual a: ", suma)
        rl.close()
    })
}

sumaDeNaturales()
