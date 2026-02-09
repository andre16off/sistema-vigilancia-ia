const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware vitales
app.use(express.json());
app.use(cors()); // Permite que React (puerto 5173) hable con Node (puerto 3000)

const ARCHIVO_HISTORIAL = 'historial.json';

// Inicializar archivo si no existe
if (!fs.existsSync(ARCHIVO_HISTORIAL)) {
    fs.writeFileSync(ARCHIVO_HISTORIAL, JSON.stringify([], null, 2));
    console.log("📄 Archivo historial.json creado.");
}

// --- RUTA 1: RECIBIR ALERTA (Desde Python) ---
app.post('/alerta', (req, res) => {
    try {
        const nuevaAlerta = req.body;
        // Leemos, Agregamos, Guardamos
        const data = fs.readFileSync(ARCHIVO_HISTORIAL, 'utf-8');
        const historial = JSON.parse(data);
        historial.push(nuevaAlerta);
        fs.writeFileSync(ARCHIVO_HISTORIAL, JSON.stringify(historial, null, 2));
        
        console.log(`🚨 Alerta Recibida: ${nuevaAlerta.timestamp}`);
        res.status(200).send({ message: "Guardado" });
    } catch (error) {
        console.error("Error al guardar:", error);
    }
});

// --- RUTA 2: ENVIAR DATOS (A React) ---
app.get('/api/historial', (req, res) => {
    try {
        const data = fs.readFileSync(ARCHIVO_HISTORIAL, 'utf-8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.json([]); // Si falla, envía lista vacía
    }
});

// --- RUTA 3: BORRAR TODO (El botón de limpiar) ---
app.delete('/api/historial', (req, res) => {
    try {
        // SOBREESCRIBIMOS el archivo con un array vacío []
        fs.writeFileSync(ARCHIVO_HISTORIAL, JSON.stringify([], null, 2));
        
        console.log("=================================");
        console.log("🗑️  HISTORIAL BORRADO POR EL USUARIO");
        console.log("=================================");
        
        res.status(200).send({ message: "Historial vaciado" });
    } catch (error) {
        console.error("No se pudo borrar:", error);
        res.status(500).send({ error: "Fallo al borrar" });
    }
});

app.listen(port, () => {
    console.log(`🚀 Servidor listo en http://localhost:${port}`);
});