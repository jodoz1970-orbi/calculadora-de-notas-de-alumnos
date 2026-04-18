
// APP: Calculadora de Notas de Alumnos
// Cumple: funciones, condicionales, bucles, arreglos, objetos


(function AppCalculadoraNotas() {
    
    // 1. FUNCIONES PARA OPERACIONES MATEMÁTICAS BÁSICAS
    const Operaciones = {
        sumar: (a, b) => a + b,
        restar: (a, b) => a - b,
        multiplicar: (a, b) => a * b,
        dividir: (a, b) => {
            if (b === 0) {
                console.warn("Error: División por cero");
                return 0;
            }
            return a / b;
        },
        promedio: (numeros) => {
            if (numeros.length === 0) return 0;
            const suma = numeros.reduce((acc, num) => Operaciones.sumar(acc, num), 0);
            return Operaciones.dividir(suma, numeros.length);
        }
    };

    // 2. FUNCIÓN: VALIDAR Y PEDIR DATOS CON PROMPT
    function pedirDato(mensaje, tipo = "texto") {
        let dato;
        let esValido = false;
        
        // ESTRUCTURA DE BUCLE: while para insistir hasta dato válido
        while (!esValido) {
            dato = prompt(mensaje);
            
            // ESTRUCTURA CONDICIONAL: si cancela el prompt
            if (dato === null) {
                console.log("Operación cancelada por el usuario");
                return null;
            }

            if (tipo === "numero") {
                dato = parseFloat(dato);
                esValido = !isNaN(dato);
                if (!esValido) alert("Ingresa un número válido");
            } else {
                esValido = dato.trim() !== "";
                if (!esValido) alert("El campo no puede estar vacío");
            }
        }
        return dato;
    }

    // 3. FUNCIÓN: EVALUAR ESTADO DEL ALUMNO CON CONDICIONALES
    function evaluarEstado(promedio) {
        // ESTRUCTURAS CONDICIONALES: if / else if / else
        if (promedio >= 6.0) {
            return "Excelente";
        } else if (promedio >= 5.0) {
            return "Bueno";
        } else if (promedio >= 4.0) {
            return "Aprobado";
        } else {
            return "Reprobado";
        }
    }

    // 4. FUNCIÓN: MOSTRAR RESULTADOS - MODULARIZACIÓN
    function mostrarResumen(alumnos) {
        console.log("\n=== RESUMEN DE ALUMNOS ===");
        console.table(alumnos);
        
        // BUCLE: for...of para recorrer el arreglo de objetos
        let sumaPromedios = 0;
        for (const alumno of alumnos) {
            console.log(`- ${alumno.nombre}: ${alumno.promedio.toFixed(1)} | ${alumno.estado}`);
            sumaPromedios = Operaciones.sumar(sumaPromedios, alumno.promedio);
        }
        
        const promedioCurso = Operaciones.dividir(sumaPromedios, alumnos.length);
       console.log(`\nPromedio general del curso: ${promedioCurso.toFixed(2)}`);
    }

    // 5. FUNCIÓN PRINCIPAL: MANEJA TODO EL FLUJO
    function iniciar() {
        console.clear();
        console.log("=== CALCULADORA DE NOTAS v1.0 ===");
        
        const usarPrompt = confirm("¿Quieres ingresar datos con prompt? \nAceptar = Sí, Cancelar = Usar datos de prueba");
        
        // ARREGLO DE OBJETOS: aquí guardamos todos los alumnos
        const alumnos = [];
        
        if (usarPrompt) {
            // BUCLE: do...while para ingresar varios alumnos
            let continuar = true;
            do {
                const nombre = pedirDato("Nombre del alumno:");
                if (nombre === null) break;
                
                // ARREGLO: para guardar las notas de cada alumno
                const notas = [];
                 const cantidadNotas = pedirDato(`¿Cuántas notas tiene ${nombre}?`, "numero");
                if (cantidadNotas === null) break;
                
                // BUCLE: for para pedir cada nota
                for (let i = 1; i <= cantidadNotas; i++) {
                    const nota = pedirDato(`Ingresa la nota ${i} de ${nombre}:`, "numero");
                    if (nota === null) return;
                    notas.push(nota); // Manipulación de arreglo: push
                }
                
                const promedio = Operaciones.promedio(notas);
                const estado = evaluarEstado(promedio);
                
                // OBJETO: almacena toda la info del alumno
                alumnos.push({
                    nombre: nombre,
                    notas: notas,
                    promedio: Number(promedio.toFixed(1)),
                    estado: estado
                });
                
                continuar = confirm("¿Quieres agregar otro alumno?");
            } while (continuar);
            
        } else {
            // DATOS PREDEFINIDOS: arreglo de objetos
            alumnos.push(
                { nombre: "Ana Soto", notas: [6.5, 5.8, 7.0], promedio: 0, estado: "" },
                { nombre: "Luis Pérez", notas: [4.0, 3.5, 4.2], promedio: 0, estado: "" },
                { nombre: "Carla Díaz", notas: [5.5, 6.0, 5.8], promedio: 0, estado: "" }
            );
            
            // BUCLE: forEach para calcular datos faltantes
            alumnos.forEach(alumno => {
                alumno.promedio = Number(Operaciones.promedio(alumno.notas).toFixed(1));
                alumno.estado = evaluarEstado(alumno.promedio);
            });
            console.log("Cargados datos de prueba.");
        }
        
        // CONDICIONAL: valida si hay datos antes de mostrar
        if (alumnos.length > 0) {
            mostrarResumen(alumnos);
        } else {
            console.log("No se ingresaron alumnos.");
        }
    }

    // Ejecutar la app
    iniciar();
    
})();
