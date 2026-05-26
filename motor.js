function combinarFactores(fc1, fc2) {
    if (fc1 >= 0 && fc2 >= 0) {
        return fc1 + fc2 * (1 - fc1);
    }
    if (fc1 < 0 && fc2 < 0) {
        return fc1 + fc2 * (1 + fc1);
    }
    return (fc1 + fc2) / (1 - Math.min(Math.abs(fc1), Math.abs(fc2)));
}

function evaluarSistemaExperto(datos) {
    let resultadosReglas = {
        H1: [],
        H2: [],
        H3: []
    };

    if (datos.r1 === "no") resultadosReglas.H1.push(0.75);
    if (datos.r2 === "si") resultadosReglas.H3.push(0.80);
    if (datos.r3 === "si") resultadosReglas.H2.push(0.65);
    if (datos.r4 === "si") resultadosReglas.H1.push(0.70);

    if (datos.perfilRiesgo === "conservador") resultadosReglas.H1.push(0.80);
    if (datos.perfilRiesgo === "arriesgado") resultadosReglas.H2.push(0.75);
    if (datos.experiencia === "ninguna") resultadosReglas.H1.push(0.70);
    if (datos.experiencia === "posee") resultadosReglas.H2.push(0.72);

    if (datos.r9 > 0.2) resultadosReglas.H1.push(0.60 * datos.r9);
    if (datos.r10 < -0.2) resultadosReglas.H1.push(0.65 * Math.abs(datos.r10));
    if (datos.r11 > 0.2) resultadosReglas.H2.push(0.68 * datos.r11);
    if (datos.r11 < -0.2) resultadosReglas.H3.push(-0.55 * Math.abs(datos.r11));

    if (datos.r13 === "si") resultadosReglas.H3.push(0.70);
    if (datos.r14 === "no") resultadosReglas.H3.push(0.75);
    if (datos.r15 === "si") resultadosReglas.H3.push(0.65);

    let hipotesisFinales = { H1: 0, H2: 0, H3: 0 };

    for (let hipotesis in resultadosReglas) {
        let factores = resultadosReglas[hipotesis];
        if (factores.length === 0) {
            hipotesisFinales[hipotesis] = 0;
            continue;
        }
        let fcAcumulado = factores[0];
        for (let i = 1; i < factores.length; i++) {
            fcAcumulado = combinarFactores(fcAcumulado, factores[i]);
        }
        hipotesisFinales[hipotesis] = fcAcumulado;
    }

    return hipotesisFinales;
}

function obtenerInterpretacion(fc) {
    if (fc >= 0.80) return { texto: "Certeza muy fuerte", color: "text-emerald-400" };
    if (fc >= 0.60) return { texto: "Recomendación favorable", color: "text-blue-400" };
    if (fc >= 0.40) return { texto: "Evidencia moderada", color: "text-amber-400" };
    if (fc >= 0.00) return { texto: "Evidencia insuficiente", color: "text-gray-500" };
    return { texto: "Evidencia en contra", color: "text-rose-500" };
}