import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Promedio con ciclo do-while: El usuario ingresa calificaciones (números positivos). 
// El ciclo termina si la calificación es negativa. Calcula el promedio de los valores 
// introducidos. 

let suma =0
let contador =0

function calificaciones(){
    rl.question("Ingresa tus calificaciones:", (input)=>{
        let calificacion = Number(input)

        if (calificacion < 0){
            if(contador === 0){
             console.log("No hay calificaciones validas")   
            }else{
                let promedio = suma / contador
                console.log("El promedio es igual a:", promedio)
            }
            rl.close()
        }else{
            suma += calificacion
            contador++

            calificaciones()
        }
    })
}

calificaciones()