document.addEventListener("DOMContentLoaded", function () {
    let pasoActual = 1;
    const totalPasos = 4;

    const botonAtras = document.getElementById("boton-atras");
    const botonSiguiente = document.getElementById("boton-siguiente");
    const barraProgreso = document.getElementById("barra-progreso");
    const columnaFormulario = document.getElementById("columna-formulario");
    const columnaResultados = document.getElementById("columna-resultados");

    const controlR9 = document.getElementById("evidencia-r9");
    const controlR10 = document.getElementById("evidencia-r10");
    const controlR11 = document.getElementById("evidencia-r11");

    function actualizarNavegacion() {
        for (let i = 1; i <= totalPasos; i++) {
            const pasoElemento = document.getElementById(`paso-${i}`);
            const indicadorElemento = document.getElementById(`indicador-paso-${i}`);
            
            if (i === pasoActual) {
                pasoElemento.classList.add("activo");
                indicadorElemento.className = "text-emerald-400 font-bold transition-colors";
            } else {
                pasoElemento.classList.remove("activo");
                indicadorElemento.className = "text-gray-500 font-medium transition-colors";
            }
        }

        barraProgreso.style.width = `${(pasoActual / totalPasos) * 100}%`;

        if (pasoActual === 1) {
            botonAtras.classList.add("invisible");
        } else {
            botonAtras.classList.remove("invisible");
        }

        if (pasoActual === totalPasos) {
            botonSiguiente.textContent = "Finalizar";
            botonSiguiente.classList.remove("bg-emerald-600", "hover:bg-emerald-500");
            botonSiguiente.classList.add("bg-indigo-600", "hover:bg-indigo-500");
        } else {
            botonSiguiente.textContent = "Siguiente";
            botonSiguiente.classList.remove("bg-indigo-600", "hover:bg-indigo-500");
            botonSiguiente.classList.add("bg-emerald-600", "hover:bg-emerald-500");
        }
    }

    botonSiguiente.addEventListener("click", function () {
        if (pasoActual < totalPasos) {
            pasoActual++;
            actualizarNavegacion();
        } else {
            mostrarResultadosFinales();
        }
    });

    botonAtras.addEventListener("click", function () {
        if (pasoActual > 1) {
            pasoActual--;
            actualizarNavegacion();
        }
    });

    function actualizarEtiquetaDeslizante(valor, elementoId, mapaTextos) {
        const elemento = document.getElementById(elementoId);
        let texto = mapaTextos.medio;
        if (valor > 0.2) texto = mapaTextos.alto;
        if (valor < -0.2) texto = mapaTextos.bajo;
        elemento.textContent = `${texto} (${valor})`;
    }

    controlR9.addEventListener("input", function () {
        actualizarEtiquetaDeslizante(parseFloat(this.value), "valor-r9", { alto: "Alta Liquidez", medio: "Normal", bajo: "Baja Liquidez" });
    });

    controlR10.addEventListener("input", function () {
        actualizarEtiquetaDeslizante(parseFloat(this.value), "valor-r10", { alto: "Morosidad Alta", medio: "Normal", bajo: "Morosidad Baja" });
    });

    controlR11.addEventListener("input", function () {
        actualizarEtiquetaDeslizante(parseFloat(this.value), "valor-r11", { alto: "Estable / Crecimiento", medio: "Estable", bajo: "Alta Volatilidad" });
    });

    function mostrarResultadosFinales() {
        const datosEvidencias = {
            r1: document.getElementById("evidencia-r1").value,
            r2: document.getElementById("evidencia-r2").value,
            r3: document.getElementById("evidencia-r3").value,
            r4: document.getElementById("evidencia-r4").value,
            perfilRiesgo: document.getElementById("evidencia-perfil-riesgo").value,
            experiencia: document.getElementById("evidencia-experiencia").value,
            r9: parseFloat(controlR9.value),
            r10: parseFloat(controlR10.value),
            r11: parseFloat(controlR11.value),
            r13: document.getElementById("evidencia-r13").value,
            r14: document.getElementById("evidencia-r14").value,
            r15: document.getElementById("evidencia-r15").value
        };

        const resultados = evaluarSistemaExperto(datosEvidencias);

        actualizarControlesGraficos("h1", resultados.H1);
        actualizarControlesGraficos("h2", resultados.H2);
        actualizarControlesGraficos("h3", resultados.H3);

        let mejorHipotesis = "H1";
        if (resultados.H2 > resultados[mejorHipotesis]) mejorHipotesis = "H2";
        if (resultados.H3 > resultados[mejorHipotesis]) mejorHipotesis = "H3";

        const contenedorPrincipal = document.getElementById("contenedor-principal");
        const interpretacion = obtenerInterpretacion(resultados[mejorHipotesis]);

        let mapeoTitulos = {
            H1: "Instrumentos de Renta Fija (DPF / Bonos)",
            H2: "Fondos de Inversión",
            H3: "No es recomendable invertir actualmente"
        };

        contenedorPrincipal.innerHTML = `
            <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Recomendado:</h4>
            <h3 class="text-sm font-bold text-white mb-1 text-center">${mapeoTitulos[mejorHipotesis]}</h3>
            <p class="text-2xl font-black text-emerald-400 my-0.5">${(resultados[mejorHipotesis] * 100).toFixed(2)}%</p>
            <p class="text-[11px] font-bold ${interpretacion.color} uppercase tracking-widest">${interpretacion.texto}</p>
        `;

        columnaFormulario.classList.remove("md:col-span-3");
        columnaFormulario.classList.add("md:col-span-2");
        
        columnaResultados.classList.remove("hidden");
        setTimeout(() => {
            columnaResultados.classList.remove("opacity-0");
            columnaResultados.classList.add("opacity-100");
        }, 50);
    }

    function actualizarControlesGraficos(idHipotesis, valor) {
        const porcentaje = Math.max(0, valor * 100);
        document.getElementById(`cf-${idHipotesis}`).textContent = `${(valor * 100).toFixed(2)}%`;
        document.getElementById(`barra-${idHipotesis}`).style.width = `${porcentaje}%`;
    }

    actualizarNavegacion();
});