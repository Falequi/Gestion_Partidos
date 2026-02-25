-- AlterTable
ALTER TABLE "Jugador" ADD COLUMN     "fecha_registro" TEXT,
ADD COLUMN     "foto_url" TEXT;

-- AlterTable
ALTER TABLE "Partido" ADD COLUMN     "convocatoria_abierta" BOOLEAN DEFAULT false,
ADD COLUMN     "estado_convocatoria" TEXT,
ADD COLUMN     "limite_pago" TEXT,
ADD COLUMN     "max_jugadores" INTEGER DEFAULT 28,
ADD COLUMN     "min_jugadores" INTEGER DEFAULT 22;

-- AlterTable
ALTER TABLE "Partido_Jugadores" ADD COLUMN     "convocado" BOOLEAN DEFAULT false,
ADD COLUMN     "fecha_confirmacion" TEXT,
ADD COLUMN     "fecha_pago" TEXT,
ADD COLUMN     "llego" TEXT,
ADD COLUMN     "monto_pagado" INTEGER,
ADD COLUMN     "multa_aplicada" INTEGER DEFAULT 0,
ADD COLUMN     "orden_pago" INTEGER,
ADD COLUMN     "rol_partido" TEXT;
