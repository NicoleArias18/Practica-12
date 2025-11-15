import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Cálculo de factorial: Solicita un número y calcula el factorial usando un ciclo. 

function factorialNum(){
    rl.question("Ingresa un numero",(num)=>{
        let n = Number(num)
        let factorial = 1

        for (let i = 1; i<=n; i++){
            factorial *= i
        }
        console.log(`El factorial de ${n} es: ${factorial}`)
        rl.close()
    })
}

factorialNum()
