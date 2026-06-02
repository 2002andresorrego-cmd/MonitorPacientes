// Rangos clínicos de normalidad por defecto para adultos.
// El motor de alertas (HU005) compara cada signo vital con estos rangos.
// Más adelante (HU011) se pueden hacer configurables por paciente.
const RANGOS = {
  presionSistolica:  { min: 90,  max: 140, etiqueta: 'Presión sistólica' },
  presionDiastolica: { min: 60,  max: 90,  etiqueta: 'Presión diastólica' },
  frecuenciaCardiaca:{ min: 60,  max: 100, etiqueta: 'Frecuencia cardíaca' },
  temperatura:       { min: 36.0,max: 37.5, etiqueta: 'Temperatura' },
  saturacionOxigeno: { min: 95,  max: 100, etiqueta: 'Saturación de oxígeno' },
  glucosa:           { min: 70,  max: 110, etiqueta: 'Glucosa' }
};

// Recibe un registro de signos vitales y devuelve un arreglo con los problemas
// detectados (vacío si todo está normal).
function evaluarSignos(signo) {
  const problemas = [];
  for (const campo in RANGOS) {
    const valor = signo[campo];
    const rango = RANGOS[campo];
    if (valor < rango.min) {
      problemas.push(`${rango.etiqueta} baja (${valor}, mínimo normal ${rango.min})`);
    } else if (valor > rango.max) {
      problemas.push(`${rango.etiqueta} alta (${valor}, máximo normal ${rango.max})`);
    }
  }
  return problemas;
}

module.exports = { RANGOS, evaluarSignos };
