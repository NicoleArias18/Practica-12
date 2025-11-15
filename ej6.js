import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Sumar hasta que sea negativo: Pide números hasta que el usuario ingrese uno 
// negativo y suma los valores introducidos. 
let suma = 0

function SumaNumeros(){
    rl.question("Ingrese un numero",(num)=>{
        let N = Number(num)
        if(N > 0){
            suma += N
            SumaNumeros()
        }else{
            console.log("Numero negativo ingresado. Chau")
            console.log("La suma total de los numero es:", suma)
            rl.close()
        }
    })
}

SumaNumeros()
