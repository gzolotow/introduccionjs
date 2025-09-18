function ejecutarEjercicio() {
    limpiarResultados();
    const valor = document.getElementById('ejercicio').value;
    switch (valor) {
      case '1': ejercicio1(); break;
      case '2': ejercicio2(); break;
      case '3': ejercicio3(); break;
      case '4': ejercicio4(); break;
      case '5': ejercicio5(); break;
      case '6': ejercicio6(); break;
      case '7': ejercicio7(); break;
      case '8': ejercicio8(); break;
      case '9': ejercicio9(); break;
      case '10': ejercicio10(); break;
      case '11': ejercicio11(); break;
      default: mostrarResultado("Seleccioná un ejercicio válido.");
    }
  }
  
  // Ejercicio 1: Calculadora de edad
  function ejercicio1() {
    const nombre = prompt("¿Tu nombre?");
    const fecha = prompt("ingresa tu fecha de nacimiento: AAAA/MM/DD");
    const edad = calcularEdad(fecha);
    mostrarResultado(`Hola ${nombre}, tenés ${edad} años.`);
  }
  
  function calcularEdad(fechaStr) {
    const hoy = new Date();
    const nacimiento = new Date(fechaStr);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const m = hoy.getMonth() - nacimiento.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
  }
  
  // Ejercicio 2: Tirando fruta
  function ejercicio2() {
    const frutas = ['Manzana','Banana','Naranja','Pera','Mango','Kiwi','Uva','Durazno','Cereza','Sandía'];
    const fruta = prompt("¿Qué fruta buscás?");
    if (frutas.includes(fruta)) {
      mostrarResultado(`Sí, tenemos ${fruta}!`);
    } else {
      mostrarResultado(`No, no tenemos ${fruta}.`)
      mostrarResultado("Frutas disponibles: " + frutas.join(', '));;
    }
  }
  
  // Ejercicio 3: Comparando datos y tipos
  function ejercicio3() {
    mostrarResultado(`10 == '10' → ${10 == '10'}`);
    mostrarResultado(`10 === '10' → ${10 === '10'}`);
    mostrarResultado(`Tipo de 10.6 → ${typeof 10.6}`);
    mostrarResultado(`true == 1 → ${true == 1}`);
  }
  
  // Ejercicio 4: Yo objeto
  function ejercicio4() {
    const ciudad = {
      nombre: "Almagro",
      fechaFundacion: "1850-01-01",
      poblacion: 120000,
      extension: 2.6
    };
    for (let clave in ciudad) {
      mostrarResultado(`${clave}: ${ciudad[clave]}`);
    }
  }
  
  // Ejercicio 5: Doble de elementos
  function ejercicio5() {
    const entrada = prompt("Números separados por coma");
    const arr = entrada.split(',').map(n => parseFloat(n.trim()));
    const dobles = arr.map(n => n * 2);
    mostrarResultado("Original: " + arr.join(', '));
    mostrarResultado("Dobles: " + dobles.join(', '));
  }
  
  // Ejercicio 6: Triángulo de asteriscos
  function ejercicio6() {
    let tri1 = '', tri2 = '';
    for (let i = 1; i <= 5; i++) tri1 += '*'.repeat(i) + '\n';
    for (let i = 5; i >= 1; i--) tri2 += '*'.repeat(i) + '\n';
    mostrarPreformateado(tri1);
    mostrarPreformateado(tri2);
  }
  
  // Ejercicio 7: Nombres con 'A'
  function ejercicio7() {
    const entrada = prompt("Nombres separados por coma");
    const nombres = entrada.split(',').map(n => n.trim());
    const conA = nombres.filter(n => n.charAt(0).toUpperCase() === 'A');
    mostrarResultado("Nombres con A: " + conA.join(', '));
  }
  
  // Ejercicio 8: Reemplazar palabras
  function ejercicio8() {
    const texto = prompt("Texto original");
    const palabra = prompt("Palabra a reemplazar");
    const reemplazo = prompt("Palabra nueva");
    const resultado = texto.split(palabra).join(reemplazo);
    mostrarResultado("Texto modificado: " + resultado);
  }
  
  // Ejercicio 9: Cortar texto
  function ejercicio9() {
    const texto = prompt("Texto completo");
    const cantidad = parseInt(prompt("¿Cuántos caracteres querés mostrar?"));
    if (isNaN(cantidad)) {
      mostrarResultado("Ingresá un número válido.");
      return;
    }
    const cortado = texto.substring(0, cantidad);
    mostrarResultado("Texto cortado: " + cortado);
  }
  
  // Ejercicio 10: String con separador
  function ejercicio10() {
    const entrada = prompt("Elementos separados por coma");
    const lista = entrada.split(',').map(e => e.trim());
    mostrarResultado("Con separador: " + lista.join(' - '));
  }
  
  // Ejercicio 11: Calculadora de recaudación
  function ejercicio11() {
    const pedidos = prompt("Pedidos en formato nombre:total separados por coma");
    const items = pedidos.split(',').map(i => i.trim());
    let total = 0;
    let errores = [];
    items.forEach(item => {
      const partes = item.split(':');
      if (partes.length !== 2 || isNaN(parseFloat(partes[1]))) {
        errores.push(item);
      } else {
        total += parseFloat(partes[1]);
      }
    });
    if (errores.length) {
      mostrarResultado("Formato incorrecto en: " + errores.join(', '));
    }
    mostrarResultado("Recaudación total: $" + total.toFixed(2));
  }
  