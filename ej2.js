import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Tabla de multiplicar: Solicita un número y muestra su tabla de multiplicar del 1 al 10 
// usando un ciclo for. 

function tablaMultiplicar(){
    rl.question("Ingrese un numero", (num)=>{
        let N = Number(num)
               console.log(`La tabla de multiplicar de ${N} es:`)
    

        for (let i=1; i<=10; i++){
            console.log(`${N} * ${i} = ${N * i}`)
        }

    
        rl.close()
    })
}

tablaMultiplicar()
