function actualizarBoton() {
    const opcion = document.getElementById('opcionSelect').value;
    const boton = document.getElementById('btnAccion');

    if (opcion === 'primo' || opcion === 'par') {
        boton.innerText = 'Verificar';
    } else {
        boton.innerText = 'Calcular';
    }
}

function ejecutarOperacion() {
    const input = document.getElementById('inputNumero').value;
    const resultadoTexto = document.getElementById('resultadoTexto');
    const opcion = document.getElementById('opcionSelect').value;

    if (input === '' || isNaN(input) || input < 0) {
        resultadoTexto.innerHTML = "<strong>Resultado:</strong> Ingresa un número válido (≥ 0).";
        return;
    }

    const numero = parseInt(input);
    let resultado = "";

    switch (opcion) {
        case 'primo':
            resultado = esPrimo(numero) ? "Es primo" : "No es primo";
            break;
        case 'par':
            resultado = (numero % 2 === 0) ? "Es par" : "Es impar";
            break;
        case 'factorial':
            resultado = calcularFactorial(numero);
            break;
        case 'sumaPares':
            resultado = sumarPares(numero);
            break;
        case 'sumaImpares':
            resultado = sumarImpares(numero);
            break;
    }

    resultadoTexto.innerHTML = `<strong>Resultado:</strong> ${resultado}`;
}

function esPrimo(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

function calcularFactorial(n) {
    if (n === 0 || n === 1) return 1;
    let total = 1;
    for (let i = 2; i <= n; i++) {
        total *= i;
    }
    return total;
}

function sumarPares(n) {
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) suma += i;
    }
    return suma;
}

function sumarImpares(n) {
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 !== 0) suma += i;
    }
    return suma;
}