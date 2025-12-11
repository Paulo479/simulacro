import PromptSync from 'prompt-sync';
const prompt = PromptSync();
// --- DATOS DE PRUEBA 
const INPUT_NUM1 = '10'; 
const INPUT_NUM2 = '2'; 
const INPUT_OPERACION = 'resta';      
// -----------------------------------------------------------------------

// PASO 1: CALLBACK (Valida la entrada)
const validarDatosCallback = (resolve, reject) => {
    
    const num1 = parseFloat(INPUT_NUM1);
    const num2 = parseFloat(INPUT_NUM2);

    // Validación de Tipo 
    if (isNaN(num1) || isNaN(num2)) {
        return reject(new Error("Los valores deben ser números."));
    }
    
    resolve({ num1, num2, operacion: INPUT_OPERACION });
};


// PASO 2: PROMESA ENCADENADA (Ejecuta la operación)
const ejecutarOperacionPromesa = (datos) => {
    return new Promise((resolve, reject) => {
        const { num1, num2, operacion } = datos;
        let resultado;

        // Validación de División por Cero (Operador Lógico: &&)
        if (operacion === 'division' && num2 === 0) {
            return reject(new Error("⚠️ ERROR Matemático: No se puede dividir por cero."));
        }

        // Control de Flujo  y Operadores Matemáticos
        switch (operacion) {
            case 'suma': resultado = num1 + num2; break;
            case 'resta': resultado = num1 - num2; break;
            case 'multiplicacion': resultado = num1 * num2; break;
            case 'division': resultado = num1 / num2; break;
            default:
                return reject(new Error(" error de Operación"));
        }

        resolve({ resultado, num1, num2, operacion });
    });
};

// PASO 3: ASYNC/AWAIT Y TRY/CATCH 
async function sistemaDeGestionDeTareas() {
    
    // try: Aquí va el flujo de Promesas que esperamos
    try {
        
        // 1. await Callback (envuelto en Promesa)
        const datosValidados = await new Promise(validarDatosCallback);

        // 2. await Promesa Encadenada
        const resultadoFinal = await ejecutarOperacionPromesa(datosValidados);
        
        // --- SALIDA FINAL--
        console.log("\n-- RESULTADO EXITOSO ---");
        console.log(`Operación: ${resultadoFinal.operacion}`);
        console.log(`Resultado: ${resultadoFinal.resultado}`);
        console.log("----------------------------\n");

    } catch (error) {
        // catch: Captura cualquier throw o reject. GARANTÍA: NO BLOQUEO.
        
        console.error("\n--- ERROR DETECTADO ---");
        console.error(`ERROR: ${error.message}`);
        console.error("--------------------------\n");
    }
}

// Iniciar el sistema
sistemaDeGestionDeTareas();