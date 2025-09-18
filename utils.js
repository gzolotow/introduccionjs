function mostrarResultado(texto) {
    const contenedor = document.getElementById('resultado');
    const p = document.createElement('p');
    p.textContent = texto;
    contenedor.appendChild(p);
  }
  
  function mostrarPreformateado(texto) {
    const contenedor = document.getElementById('resultado');
    const pre = document.createElement('pre');
    pre.textContent = texto;
    contenedor.appendChild(pre);
  }
  
  function limpiarResultados() {
    document.getElementById('resultado').innerHTML = '<h2>Resultado</h2>';
  }
  