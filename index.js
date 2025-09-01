  // index.js
  // CLI para el desafío Veterinaria
  const { registrar, leer } = require('./operaciones');

  const [, , operacion, ...args] = process.argv;

  function uso() {
    console.log(`
Uso:
  node index.js registrar <nombre> <edad> <animal> <color> <enfermedad>
  node index.js leer
  node index.js ayuda

Ejemplos:
  node index.js registrar Benito "2 años" perro blanco vomitos
  node index.js leer
    `.trim());
  }

  (async () => {
    switch (operacion) {
      case 'registrar': {
        const [nombre, edad, animal, color, enfermedad] = args;
        if ([nombre, edad, animal, color, enfermedad].some(v => v == null)) {
          console.error('Faltan argumentos para "registrar".');
          uso();
          process.exit(1);
        }
        await registrar(nombre, edad, animal, color, enfermedad);
        break;
      }
      case 'leer':
      case 'listar': {
        await leer();
        break;
      }
      case 'ayuda':
      default: {
        uso();
        break;
      }
    }
  })();
