import express from "express";
import csv from "csv-parser";
import { Readable } from "stream";

const app = express();
const PORT = 3001;

let paises = [];

async function cargarCSV() {
	try {
		const response = await fetch(
			"https://raw.githubusercontent.com/cs109/2014_data/master/countries.csv",
		);

		if (!response.ok) {
			throw new Error(`Error HTTP: ${response.status}`);
		}

		const textoCSV = await response.text();
		const resultados = [];

		const stream = Readable.from(textoCSV);

		return new Promise((resolve, reject) => {
			stream
				.pipe(csv())
				.on("data", (data) => resultados.push(data))
				.on("end", () => {
					paises = resultados;

					console.log("=== TODOS LOS PAÍSES ===");
					console.log(paises);
					console.log("CSV convertido a JSON correctamente");

					resolve();
				})
				.on("error", (error) => {
					reject(error);
				});
		});
	} catch (error) {
		console.error("Error al cargar CSV:", error.message);
	}
}

// Mostrar todos
app.get("/paises", (req, res) => {
	res.json(paises);
});

// Filtro 1: buscar por nombre exacto
app.get("/paises/nombre/:nombre", (req, res) => {
	const nombre = req.params.nombre.toLowerCase();

	const filtrados = paises.filter(
		(pais) => pais.Country.toLowerCase() === nombre,
	);

	res.json(filtrados);
});

// Filtro 2: nombres que empiezan con A
app.get("/paises/inicial/a", (req, res) => {
	const filtrados = paises.filter((pais) =>
		pais.Country.toLowerCase().startsWith("a"),
	);

	res.json(filtrados);
});

// Filtro 3: nombres que contienen "land"
app.get("/paises/contiene/land", (req, res) => {
	const filtrados = paises.filter((pais) =>
		pais.Country.toLowerCase().includes("land"),
	);

	res.json(filtrados);
});

// Filtro 4: longitud mayor a 10
app.get("/paises/longitud/mayor/10", (req, res) => {
	const filtrados = paises.filter((pais) => pais.Country.length > 10);
	res.json(filtrados);
});

// Filtro 5: nombres que terminan en "ia"
app.get("/paises/final/ia", (req, res) => {
	const filtrados = paises.filter((pais) =>
		pais.Country.toLowerCase().endsWith("ia"),
	);

	res.json(filtrados);
});

async function iniciarServidor() {
	await cargarCSV();

	app.listen(PORT, () => {
		console.log(`Servidor corriendo en http://localhost:${PORT}`);
	});
}

iniciarServidor();