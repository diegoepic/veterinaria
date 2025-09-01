// operaciones.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, 'citas.json');

function ensureFile() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, '[]', 'utf8');
  }
}

function safeLoad() {
  ensureFile();
  const raw = fs.readFileSync(FILE, 'utf8') || '[]';
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (e) {
    // Si el JSON está corrupto, respalda y reinicia.
    const backup = FILE.replace(/\.json$/, `.bak.${Date.now()}.json`);
    fs.writeFileSync(backup, raw, 'utf8');
    fs.writeFileSync(FILE, '[]', 'utf8');
    return [];
  }
}

function save(citas) {
  fs.writeFileSync(FILE, JSON.stringify(citas, null, 2), 'utf8');
}

async function leer() {
  try {
    const citas = safeLoad();
    if (citas.length === 0) {
      console.log('No hay citas registradas.');
      return;
    }
    console.log('Citas registradas:');
    citas.forEach((c, i) => {
      console.log(
        `${i + 1}. Nombre: ${c.nombre}, Edad: ${c.edad}, Tipo: ${c.animal}, ` +
        `Color: ${c.color}, Enfermedad: ${c.enfermedad}` +
        (c.id ? `, ID: ${c.id}` : '') +
        (c.timestamp ? `, Fecha: ${c.timestamp}` : '')
      );
    });
    // Vista en tabla (opcional)
    try {
      console.table(citas);
    } catch {}
  } catch (err) {
    console.error('Error al leer las citas:', err.message);
  }
}

function genId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

async function registrar(nombre, edad, animal, color, enfermedad) {
  try {
    // Validaciones mínimas
    [nombre, edad, animal, color, enfermedad].forEach((v, idx) => {
      if (typeof v !== 'string' || v.trim() === '') {
        throw new Error('Argumento inválido en posición ' + (idx + 1));
      }
    });

    const citas = safeLoad();
    const nuevaCita = {
      id: genId(),
      nombre: nombre.trim(),
      edad: edad.trim(),
      animal: animal.trim(),
      color: color.trim(),
      enfermedad: enfermedad.trim(),
      timestamp: new Date().toISOString(),
    };
    citas.push(nuevaCita);
    save(citas);

    console.log('✅ Cita registrada con éxito.');
  } catch (err) {
    console.error('Error al registrar la cita:', err.message);
  }
}

module.exports = { leer, registrar };
