// Metas de Repetido (averias reiteradas) e Infancia del portal Tigo, zona norte.
// Nuevas metas del Anexo 04 (contrato FSC 2026-2029): Repetido 3,90 % e Infancia 1,70 %.
// NUEVAS_ACTIVAS = true: aplicadas y publicadas el 31-12-2026, a pedido del usuario (con diciembre incluido).
// Para volver a 4 % y 2,5 %, ponerlo en false.
const NUEVAS_ACTIVAS = true;

// Primer mes que se compara con las metas nuevas; los anteriores conservan las suyas.
const DESDE = '2026-12';

const ANTES = { rep: 4, inf: 2.5 };
const NUEVAS = { rep: 3.9, inf: 1.7 };

// Repetido del mes con meta propia (2 %). En false usa la misma del Repetido Reparado.
// Para probar sin publicar: variable METAS_REPM=1.
const REPM_PROPIA = true;
const META_REPM = 2;
const repmPropia = REPM_PROPIA || process.env.METAS_REPM === '1';

const activas = NUEVAS_ACTIVAS || process.env.METAS_NUEVAS === '1';
const vigentes = activas ? NUEVAS : ANTES;

module.exports = {
  activas,
  DESDE,
  ANTES,
  // En % (3.9) y en fraccion (0.039), segun lo que use cada generador.
  rep: vigentes.rep,
  repm: repmPropia ? META_REPM : vigentes.rep,
  REPM: +((repmPropia ? META_REPM : vigentes.rep) / 100).toFixed(4),
  inf: vigentes.inf,
  REP: +(vigentes.rep / 100).toFixed(4),
  INF: +(vigentes.inf / 100).toFixed(4),
  // Metas de un mes 'AAAA-MM'.
  deMes: (slug) => (activas && String(slug) >= DESDE ? NUEVAS : ANTES),
  repmDeMes: (slug) => (String(slug) < DESDE ? ANTES.rep : repmPropia ? META_REPM : activas ? NUEVAS.rep : ANTES.rep),
};
