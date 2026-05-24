        // =========================
        // BOTÓN PRINCIPAL
        // =========================

        document
        .getElementById("btnVerificar")
        .addEventListener("click", verificarNumero);


        // =========================
        // FUNCIÓN PRINCIPAL
        // =========================

        function verificarNumero(){

            // Obtener número ingresado

            let numero =
            parseInt(
                document.getElementById("numero").value
            );

            // Contenedor de resultados

            let resultado =
            document.getElementById("resultado");

            // Limpiar resultados anteriores

            resultado.innerHTML = "";

            // Validar número

            if(numero <= 1 || isNaN(numero)){

                resultado.innerHTML = `

                    <div class="resultado-card">

                        <h2>Error</h2>

                        <br>

                        <p>
                            Ingrese un número válido mayor a 1.
                        </p>

                    </div>

                `;

                return;
            }

            // Contador de divisores

            let divisores = 0;

            // Ciclo para verificar divisores

            for(let i = 1; i <= numero; i++){

                // Verificar si la división es exacta

                if(numero % i == 0){

                    divisores++;
                }

            }

            // Verificar si es primo

            if(divisores == 2){

                resultado.innerHTML = `

                    <div class="resultado-card">

                        <h2>
                            Código analizado: ${numero}
                        </h2>

                        <div class="estado primo">

                            ✓ El código es un número primo

                        </div>

                        <br>

                        <p>
                            Nivel de seguridad:
                            <strong>ALTO</strong>
                        </p>

                        <br>

                        <p>
                            El número solamente tiene
                            dos divisores exactos:
                            1 y ${numero}.
                        </p>

                    </div>

                `;
            }

            else{

                resultado.innerHTML = `

                    <div class="resultado-card">

                        <h2>
                            Código analizado: ${numero}
                        </h2>

                        <div class="estado no-primo">

                            ✕ El código NO es primo

                        </div>

                        <br>

                        <p>
                            Nivel de seguridad:
                            <strong>BAJO</strong>
                        </p>

                        <br>

                        <p>
                            El número tiene más de
                            dos divisores exactos.
                        </p>

                    </div>

                `;
            }

        }