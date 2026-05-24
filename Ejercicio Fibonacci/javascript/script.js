// =========================
        // BOTÓN PRINCIPAL
        // =========================

        document
        .getElementById("btnCalcular")
        .addEventListener("click", calcular);


        // =========================
        // FUNCIÓN PRINCIPAL
        // =========================

        function calcular(){

            // Obtener cantidad de meses desde el input

            let meses =
            parseInt(
                document.getElementById("meses").value
            );

            // Contenedor de resultados

            let resultado =
            document.getElementById("resultado");

            // Limpiar resultados anteriores

            resultado.innerHTML = "";

            // Validación del input

            if(meses <= 0 || isNaN(meses)){

                resultado.innerHTML = `

                    <div class="resultado-top">

                        <h3>Error</h3>

                        <p>
                            Ingrese una cantidad válida de meses.
                        </p>

                    </div>

                `;

                return;
            }

            // Variables Fibonacci

            let a = 0;

            let b = 1;

            let c;

            // Variable para acumular el ahorro total

            let total = 0;

            // Variable donde se almacenarán las tarjetas HTML

            let cards = "";

            // Ciclo principal Fibonacci

            for(let i = 1; i <= meses; i++){

                // Calcular siguiente número Fibonacci

                c = a + b;

                a = b;

                b = c;

                // Acumular ahorro total

                total += a;

                // Crear tarjetas visuales por mes

                cards += `

                    <div class="mes-card">

                        <h4>
                            Mes ${i}
                        </h4>

                        <p>
                            Ahorro: Bs. ${a}
                        </p>

                    </div>

                `;
            }

            // Mostrar resultados finales

            resultado.innerHTML = `

                <div class="resultado-top">

                    <h3>
                        Resultado del ahorro
                    </h3>

                    <p>
                        Siguiendo el patrón Fibonacci durante
                        <strong>${meses}</strong> meses,
                        el ahorro acumulado sería:
                    </p>

                    <h2>
                        Bs. ${total}
                    </h2>

                </div>

                <div class="cards-meses">

                    ${cards}

                </div>

            `;
        }