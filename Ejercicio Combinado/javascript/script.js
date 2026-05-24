        // =========================
        // BOTÓN PRINCIPAL
        // =========================

        document
        .getElementById("btnGenerar")
        .addEventListener("click", generarSecuencia);


        // =========================
        // FUNCIÓN PRINCIPAL
        // =========================

        function generarSecuencia(){

            // Obtener cantidad de términos

            let cantidad =
            parseInt(
                document.getElementById("cantidad").value
            );

            // Contenedor de resultados

            let resultado =
            document.getElementById("resultado");

            // Limpiar resultados anteriores

            resultado.innerHTML = "";

            // Validar input

            if(cantidad <= 0 || isNaN(cantidad)){

                resultado.innerHTML = `

                    <div class="resultado-top">

                        <h3>Error</h3>

                        <br>

                        <p>
                            Ingrese una cantidad válida de términos.
                        </p>

                    </div>

                `;

                return;
            }

            // Variables Fibonacci

            let a = 0;

            let b = 1;

            let c;

            // Variable para almacenar tarjetas

            let cards = "";

            // Contador de números primos Fibonacci

            let totalPrimos = 0;

            // Generar secuencia

            for(let i = 1; i <= cantidad; i++){

                // Calcular Fibonacci

                c = a + b;

                a = b;

                b = c;

                // Variable para divisores

                let divisores = 0;

                // Verificar si el número es primo

                for(let j = 1; j <= a; j++){

                    if(a % j == 0){

                        divisores++;
                    }

                }

                // Variable para guardar estado primo

                let estado = "";

                // Verificar si es primo

                if(divisores == 2){

                    estado = `
                        <p class="primo">
                            ✓ Número primo
                        </p>
                    `;

                    totalPrimos++;
                }

                else{

                    estado = `
                        <p>
                            Número no primo
                        </p>
                    `;
                }

                // Crear tarjeta

                cards += `

                    <div class="numero-card">

                        <h4>
                            Término ${i}
                        </h4>

                        <p>
                            Fibonacci: ${a}
                        </p>

                        ${estado}

                    </div>

                `;
            }

            // Mostrar resultados

            resultado.innerHTML = `

                <div class="resultado-top">

                    <h3>
                        Secuencia generada correctamente
                    </h3>

                    <br>

                    <p>
                        Se encontraron
                        <strong>${totalPrimos}</strong>
                        números primos dentro de la secuencia Fibonacci.
                    </p>

                </div>

                <div class="cards">

                    ${cards}

                </div>

            `;
        }