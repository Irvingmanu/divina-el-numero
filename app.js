import express from "express";
import cors from "cors";
// 1. Creamos la instancia de la app
const app = express();
// 2. La librería cors abre el acceso al navegador
app.use(cors());
// 3. Middleware para entender JSON
app.use(express.json())

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

app.get("/partidas", (req, res) => {
    res.status(200).json(partidas)
})

function generarId(partidas){
    return partidas.length + 1
}

app.post("/partidas", (req, res) => {
const { jugador } = req.body;
const nuevaPartida = {
    id: generarId(partidas),
    jugador: jugador,
    numeroSecreto: Math.floor(Math.random() * 10) + 1,
    intentos: 0,
    estado: "EN_CURSO",
    ganado: false
}


partidas.push(nuevaPartida)
res.status(201).json(nuevaPartida);
});

app.put("/partidas/:id/adivinar", (req, res) => {
   const idPartida = Number(req.params.id);
    const numero = Number(req.body.numero);

    const partida = partidas.find(p => p.id === idPartida);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "La partida ya finalizo" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({ mensaje: "El numero secreto es mayor" });
    } else if (numero > partida.numeroSecreto) {
        return res.status(200).json({ mensaje: "El numero secreto es menor" });
    } else {
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        return res.status(200).json({ 
            mensaje: "adivinaste!", 
            partida 
        });
    }
});

export default app;