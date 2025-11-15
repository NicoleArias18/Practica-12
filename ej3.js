import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Contador de pares e impares: Pide 10 números, cuenta cuántos son pares y 
// cuántos impares usando while. 
function ParImpar(){
    let i = 0
    let numerosPares= 0
    let numerosImpares = 0

    function pedirNumero(){
        if(i<10){
            rl.question(`Ingresa el numero ${i+1}: `, (num)=>{
                let N = Number(num)

                if(N % 2 ===0){
                    console.log(`${N} es Par`)
                    numerosPares++
                }else{
                    console.log(`${N} es Impar`)
                    numerosImpares++
                }
                i++
                pedirNumero()
            })

        }else{
            console.log(`\n Total de numeros pares: ${numerosPares}`)
            console.log(`\n Total de numeros impares: ${numerosImpares}`)
            rl.close()
        }
    }
pedirNumero()

}

ParImpar()