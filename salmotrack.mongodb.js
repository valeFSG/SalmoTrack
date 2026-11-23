use('salmotrack_bd');
db.ciclos_cultivo.drop();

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