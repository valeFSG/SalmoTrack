// =====================================================
// SalmoTrack — Consultas (READ)
// Base: salmotrack_bd | Colección: ciclos_cultivo
// =====================================================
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