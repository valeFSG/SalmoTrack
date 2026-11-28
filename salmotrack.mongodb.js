// v=====================================================v SalmoTrack LIMPIEZA v=====================================================v
// Elimina la base anterior completa (colecciones y documentos viejos)
use('salmotrack_bd');
db.dropDatabase();

// Verificar: no debe quedar ninguna colección
db.getCollectionNames();

// v=====================================================v SalmoTrack Creacion (CREATE) v=====================================================v
use('salmotrack_bd');

db.ciclos_cultivo.insertOne({
  codigo_siembra: "SIE-0001",
  estado: "ABIERTA",
  activa: true,
  fecha_siembra: new Date("2026-03-10"),
  peces_sembrados: 10000,
  peces_en_agua: 8000,
  peso_promedio_g: 80.5,
  centro: { nombre: "Centro Angelmo", comuna: "Puerto Montt", region: "Los Lagos" },
  jaula: { numero: 1, capacidad_max_peces: 12000, volumen_m3: 8500.5, estado: "EN_COSECHA" },
  especie: { nombre_comun: "Salmón del Atlántico", nombre_cientifico: "Salmo salar" },
  etiquetas: ["salmon_atlantico", "los_lagos", "cosecha_parcial"],
  cosechas: [
    { fecha: new Date("2026-10-20"),
      planta: { nombre: "Planta Chinquihue", comuna: "Puerto Montt" },
      cantidad_peces: 2000, peso_total_kg: 8000, estado: "PROGRAMADA" }
  ],
  historial_estados: [
    { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2026-03-10") },
    { anterior: "EN_CULTIVO", nuevo: "EN_COSECHA", fecha: new Date("2026-10-20") }
  ]
});



db.ciclos_cultivo.insertMany([
  { codigo_siembra: "SIE-0002", estado: "COSECHADA", activa: false,
    fecha_siembra: new Date("2025-06-01"),
    peces_sembrados: 5000, peces_en_agua: 0, peso_promedio_g: 60.0,
    centro: { nombre: "Centro Angelmo", comuna: "Puerto Montt", region: "Los Lagos" },
    jaula: { numero: 2, capacidad_max_peces: 8000, volumen_m3: 6000, estado: "VACIA" },
    especie: { nombre_comun: "Trucha arcoíris", nombre_cientifico: "Oncorhynchus mykiss" },
    etiquetas: ["trucha", "los_lagos", "cosecha_completa"],
    cosechas: [
      { fecha: new Date("2026-01-20"), planta: { nombre: "Planta Calbuco Sur", comuna: "Calbuco" },
        cantidad_peces: 5000, peso_total_kg: 25000, estado: "ENTREGADA" } ],
    historial_estados: [
      { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2025-06-01") },
      { anterior: "EN_CULTIVO", nuevo: "EN_COSECHA", fecha: new Date("2026-01-20") },
      { anterior: "EN_COSECHA", nuevo: "VACIA", fecha: new Date("2026-01-20") } ] },

  { codigo_siembra: "SIE-0003", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-05-15"),
    peces_sembrados: 6000, peces_en_agua: 6000, peso_promedio_g: 75.0,
    centro: { nombre: "Centro Angelmo", comuna: "Puerto Montt", region: "Los Lagos" },
    jaula: { numero: 3, capacidad_max_peces: 8000, volumen_m3: 6000, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Trucha arcoíris", nombre_cientifico: "Oncorhynchus mykiss" },
    etiquetas: ["trucha", "los_lagos", "en_engorda"],
    cosechas: [],
    historial_estados: [ { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2026-05-15") } ] },

  { codigo_siembra: "SIE-0004", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-02-01"),
    peces_sembrados: 15000, peces_en_agua: 15000, peso_promedio_g: 95.2,
    centro: { nombre: "Centro Reloncaví", comuna: "Cochamó", region: "Los Lagos" },
    jaula: { numero: 1, capacidad_max_peces: 18000, volumen_m3: 12000, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Salmón del Atlántico", nombre_cientifico: "Salmo salar" },
    etiquetas: ["salmon_atlantico", "los_lagos", "en_engorda"],
    alerta_sanitaria: "Revisión de piojo de mar pendiente",
    cosechas: [],
    historial_estados: [ { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2026-02-01") } ] },

  { codigo_siembra: "SIE-0005", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2025-12-10"),
    peces_sembrados: 12000, peces_en_agua: 7000, peso_promedio_g: 88.0,
    centro: { nombre: "Centro Reloncaví", comuna: "Cochamó", region: "Los Lagos" },
    jaula: { numero: 2, capacidad_max_peces: 15000, volumen_m3: 10000, estado: "EN_COSECHA" },
    especie: { nombre_comun: "Salmón coho", nombre_cientifico: "Oncorhynchus kisutch" },
    etiquetas: ["salmon_coho", "los_lagos", "cosecha_parcial"],
    cosechas: [
      { fecha: new Date("2026-11-05"), planta: { nombre: "Planta Chinquihue", comuna: "Puerto Montt" },
        cantidad_peces: 5000, peso_total_kg: 21000, estado: "ENTREGADA" } ],
    historial_estados: [
      { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2025-12-10") },
      { anterior: "EN_CULTIVO", nuevo: "EN_COSECHA", fecha: new Date("2026-11-05") } ] },

  { codigo_siembra: "SIE-0006", estado: "CERRADA", activa: false,
    fecha_siembra: new Date("2025-03-01"),
    peces_sembrados: 8000, peces_en_agua: 0, peso_promedio_g: 70.0,
    centro: { nombre: "Centro Quellón Norte", comuna: "Quellón", region: "Los Lagos" },
    jaula: { numero: 1, capacidad_max_peces: 10000, volumen_m3: 7000, estado: "MANTENCION" },
    especie: { nombre_comun: "Salmón del Atlántico", nombre_cientifico: "Salmo salar" },
    etiquetas: ["salmon_atlantico", "chiloe", "centro_inactivo"],
    motivo_cierre: "Mortalidad de 500 peces",
    cosechas: [
      { fecha: new Date("2025-12-15"), planta: { nombre: "Planta Calbuco Sur", comuna: "Calbuco" },
        cantidad_peces: 7500, peso_total_kg: 30000, estado: "ENTREGADA" } ],
    historial_estados: [
      { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2025-03-01") },
      { anterior: "EN_CULTIVO", nuevo: "EN_COSECHA", fecha: new Date("2025-12-15") },
      { anterior: "EN_COSECHA", nuevo: "MANTENCION", fecha: new Date("2025-12-20") } ] },

  { codigo_siembra: "SIE-0007", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-04-20"),
    peces_sembrados: 9000, peces_en_agua: 9000, peso_promedio_g: 82.3,
    centro: { nombre: "Centro Huar", comuna: "Calbuco", region: "Los Lagos" },
    jaula: { numero: 1, capacidad_max_peces: 10000, volumen_m3: 7500, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Salmón coho", nombre_cientifico: "Oncorhynchus kisutch" },
    etiquetas: ["salmon_coho", "calbuco", "en_engorda"],
    cosechas: [],
    historial_estados: [ { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2026-04-20") } ] },

  { codigo_siembra: "SIE-0008", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-01-05"),
    peces_sembrados: 11000, peces_en_agua: 4000, peso_promedio_g: 110.4,
    centro: { nombre: "Centro Huar", comuna: "Calbuco", region: "Los Lagos" },
    jaula: { numero: 2, capacidad_max_peces: 12000, volumen_m3: 8500, estado: "EN_COSECHA" },
    especie: { nombre_comun: "Salmón del Atlántico", nombre_cientifico: "Salmo salar" },
    etiquetas: ["salmon_atlantico", "calbuco", "cosecha_parcial"],
    cosechas: [
      { fecha: new Date("2026-10-28"), planta: { nombre: "Planta Calbuco Sur", comuna: "Calbuco" },
        cantidad_peces: 4000, peso_total_kg: 18000, estado: "ENTREGADA" },
      { fecha: new Date("2026-11-10"), planta: { nombre: "Planta Chinquihue", comuna: "Puerto Montt" },
        cantidad_peces: 3000, peso_total_kg: 14000, estado: "EN_PROCESO" } ],
    historial_estados: [
      { anterior: "VACIA", nuevo: "EN_CULTIVO", fecha: new Date("2026-01-05") },
      { anterior: "EN_CULTIVO", nuevo: "EN_COSECHA", fecha: new Date("2026-10-28") } ] },

  { codigo_siembra: "SIE-0009", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-11-01"),
    peces_sembrados: 500, peces_en_agua: 500, peso_promedio_g: 50.0,
    centro: { nombre: "Centro Angelmo", comuna: "Puerto Montt", region: "Los Lagos" },
    jaula: { numero: 9, capacidad_max_peces: 1000, volumen_m3: 500, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Trucha arcoíris", nombre_cientifico: "Oncorhynchus mykiss" },
    etiquetas: ["prueba"], cosechas: [], historial_estados: [] },

  { codigo_siembra: "SIE-0010", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-11-02"),
    peces_sembrados: 800, peces_en_agua: 800, peso_promedio_g: 50.0,
    centro: { nombre: "Centro Angelmo", comuna: "Puerto Montt", region: "Los Lagos" },
    jaula: { numero: 9, capacidad_max_peces: 1000, volumen_m3: 500, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Trucha arcoíris", nombre_cientifico: "Oncorhynchus mykiss" },
    etiquetas: ["prueba"], cosechas: [], historial_estados: [] },

  { codigo_siembra: "SIE-0011", estado: "ABIERTA", activa: true,
    fecha_siembra: new Date("2026-04-20"),
    peces_sembrados: 9000, peces_en_agua: 9000, peso_promedio_g: 82.3,
    centro: { nombre: "Centro Huar", comuna: "Calbuco", region: "Los Lagos" },
    jaula: { numero: 1, capacidad_max_peces: 10000, volumen_m3: 7500, estado: "EN_CULTIVO" },
    especie: { nombre_comun: "Salmón coho", nombre_cientifico: "Oncorhynchus kisutch" },
    etiquetas: ["salmon_coho", "calbuco", "duplicado"],
    cosechas: [], historial_estados: [] }
]);

// Verificar: deben ser 11 documentos (1 + 10)
db.ciclos_cultivo.countDocuments();

// v=====================================================v SalmoTrack Consultas (READ) v=====================================================v

use('salmotrack_bd');

// R1. Siembras activas (proyección sin _id)
db.ciclos_cultivo.find(
  { activa: true },
  { _id: 0, codigo_siembra: 1, estado: 1, peces_en_agua: 1 }
);

// R2. Rango con $gte / $lte: siembras entre 8.000 y 12.000 peces
db.ciclos_cultivo.find(
  { peces_sembrados: { $gte: 8000, $lte: 12000 } },
  { _id: 0, codigo_siembra: 1, peces_sembrados: 1 }
);

// R3. Lista con $in: siembras ABIERTAS o COSECHADAS
db.ciclos_cultivo.find(
  { estado: { $in: ["ABIERTA", "COSECHADA"] } },
  { _id: 0, codigo_siembra: 1, estado: 1 }
);

// R4. Arreglo con $all: salmón del Atlántico con cosecha parcial
db.ciclos_cultivo.find(
  { etiquetas: { $all: ["salmon_atlantico", "cosecha_parcial"] } },
  { _id: 0, codigo_siembra: 1, etiquetas: 1 }
);

// R5. $nin: solo registros reales (sin prueba ni duplicado)
db.ciclos_cultivo.find(
  { etiquetas: { $nin: ["prueba", "duplicado"] } },
  { _id: 0, codigo_siembra: 1 }
);

// R6. Subdocumento: siembras de centros en Calbuco
db.ciclos_cultivo.find(
  { "centro.comuna": "Calbuco" },
  { _id: 0, codigo_siembra: 1, "centro.nombre": 1, "jaula.numero": 1 }
);

// R7. Arreglo de subdocumentos: cosechas enviadas a Planta Chinquihue
db.ciclos_cultivo.find(
  { "cosechas.planta.nombre": "Planta Chinquihue" },
  { _id: 0, codigo_siembra: 1, cosechas: 1 }
);

// R8. $or: jaulas en cosecha o con alerta sanitaria
db.ciclos_cultivo.find(
  { $or: [ { "jaula.estado": "EN_COSECHA" }, { alerta_sanitaria: { $exists: true } } ] },
  { _id: 0, codigo_siembra: 1, "jaula.estado": 1, alerta_sanitaria: 1 }
);

// R9. sort + limit: las 3 siembras activas con más peces en el agua
db.ciclos_cultivo.find(
  { activa: true },
  { _id: 0, codigo_siembra: 1, peces_en_agua: 1 }
).sort({ peces_en_agua: -1 }).limit(3);

// R10. distinct: especies que cultiva la empresa
db.ciclos_cultivo.distinct("especie.nombre_comun");

// R11. aggregate: peces y kilos cosechados por planta
db.ciclos_cultivo.aggregate([
  { $unwind: "$cosechas" },
  { $group: {
      _id: "$cosechas.planta.nombre",
      total_peces: { $sum: "$cosechas.cantidad_peces" },
      total_kg: { $sum: "$cosechas.peso_total_kg" }
  } },
  { $sort: { total_kg: -1 } }
]);

// v=====================================================v SalmoTrack Actualizaciones (UPDATE) v=====================================================v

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

// v=====================================================v SalmoTrack BORRADOS (DELETE) v=====================================================v

use('salmotrack_bd');

// D1. deleteOne: SIE-0011 se registró dos veces (es igual a SIE-0007)
db.ciclos_cultivo.deleteOne({ codigo_siembra: "SIE-0011" });

// D2. deleteMany: borrar solo los registros de prueba
db.ciclos_cultivo.deleteMany({ etiquetas: "prueba" });

// Verificar: deben quedar 8 documentos
db.ciclos_cultivo.countDocuments();