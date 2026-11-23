// =====================================================
// SalmoTrack — Actualizaciones (UPDATE)
// Base: salmotrack_bd | Colección: ciclos_cultivo
// =====================================================
use('salmotrack_bd');

// U1. Cosecha parcial de 3.000 peces en SIE-0001 ($inc + $push)
db.ciclos_cultivo.updateOne(
  { codigo_siembra: "SIE-0001" },
  {
    $inc: { peces_en_agua: -3000 },
    $push: { cosechas: {
      fecha: new Date("2026-11-20"),
      planta: { nombre: "Planta Chinquihue", comuna: "Puerto Montt" },
      cantidad_peces: 3000, peso_total_kg: 12000, estado: "PROGRAMADA" } }
  }
);

// U2. Cosecha final de los últimos 5.000: cierra la siembra y deja la jaula VACIA
db.ciclos_cultivo.updateOne(
  { codigo_siembra: "SIE-0001" },
  {
    $inc: { peces_en_agua: -5000 },
    $set: { estado: "COSECHADA", activa: false, "jaula.estado": "VACIA" },
    $push: {
      cosechas: {
        fecha: new Date("2026-11-22"),
        planta: { nombre: "Planta Chinquihue", comuna: "Puerto Montt" },
        cantidad_peces: 5000, peso_total_kg: 20000, estado: "PROGRAMADA" },
      historial_estados: { anterior: "EN_COSECHA", nuevo: "VACIA", fecha: new Date("2026-11-22") }
    }
  }
);

// U3. Operador posicional $: marcar como ENTREGADA la cosecha EN_PROCESO de SIE-0008
db.ciclos_cultivo.updateOne(
  { codigo_siembra: "SIE-0008", "cosechas.estado": "EN_PROCESO" },
  { $set: { "cosechas.$.estado": "ENTREGADA" } }
);

// U4. updateMany: pesaje mensual, +5 g a todas las jaulas en engorda
db.ciclos_cultivo.updateMany(
  { estado: "ABIERTA", "jaula.estado": "EN_CULTIVO" },
  { $inc: { peso_promedio_g: 5 } }
);

// U5. $unset: se resolvió la alerta sanitaria de SIE-0004
db.ciclos_cultivo.updateOne(
  { codigo_siembra: "SIE-0004" },
  { $unset: { alerta_sanitaria: "" } }
);

// Verificar cómo quedó SIE-0001 después de U1 y U2
db.ciclos_cultivo.find(
  { codigo_siembra: "SIE-0001" },
  { _id: 0, estado: 1, activa: 1, peces_en_agua: 1, "jaula.estado": 1, cosechas: 1, historial_estados: 1 }
);