// =====================================================
// SalmoTrack — Eliminaciones (DELETE)
// Base: salmotrack_bd | Colección: ciclos_cultivo
// =====================================================
use('salmotrack_bd');

// D1. deleteOne: SIE-0011 se registró dos veces (es igual a SIE-0007)
db.ciclos_cultivo.deleteOne({ codigo_siembra: "SIE-0011" });

// D2. deleteMany: borrar solo los registros de prueba
db.ciclos_cultivo.deleteMany({ etiquetas: "prueba" });

// Verificar: deben quedar 8 documentos
db.ciclos_cultivo.countDocuments();