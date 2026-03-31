import express from "express";

const app = express();
const PORT = 3000;

let usuarios = [];

async function cargarUsuarios() {
	try {
		const response = await fetch("https://jsonplaceholder.typicode.com/users");

		if (!response.ok) {
			throw new Error(`Error HTTP: ${response.status}`);
		}

		usuarios = await response.json();

		console.log("=== TODOS LOS USUARIOS ===");
		console.log(usuarios);
		console.log("Usuarios cargados correctamente");
	} catch (error) {
		console.error("Error al cargar usuarios:", error.message);
	}
}

// Mostrar todos
app.get("/usuarios", (_req, res) => {
	res.json(usuarios);
});

// Filtro 1: por ciudad
app.get("/usuarios/ciudad/:ciudad", (req, res) => {
	const ciudad = req.params.ciudad.toLowerCase();

	const filtrados = usuarios.filter(
		(user) => user.address.city.toLowerCase() === ciudad,
	);

	res.json(filtrados);
});

// Filtro 2: por empresa
app.get("/usuarios/empresa/:empresa", (req, res) => {
	const empresa = req.params.empresa.toLowerCase();

	const filtrados = usuarios.filter(
		(user) => user.company.name.toLowerCase().includes(empresa),
	);

	res.json(filtrados);
});

// Filtro 3: email que termine en .biz
app.get("/usuarios/email/biz", (_req, res) => {
	const filtrados = usuarios.filter((user) => user.email.endsWith(".biz"));
	res.json(filtrados);
});

// Filtro 4: username que empiece con C
app.get("/usuarios/username/c", (_req, res) => {
	const filtrados = usuarios.filter((user) =>
		user.username.toLowerCase().startsWith("c"),
	);

	res.json(filtrados);
});

// Filtro 5: ids mayores a 5
app.get("/usuarios/id/mayor/:numero", (req, res) => {
	const numero = Number(req.params.numero);

	const filtrados = usuarios.filter((user) => user.id > numero);

	res.json(filtrados);
});

async function iniciarServidor() {
	await cargarUsuarios();

	app.listen(PORT, () => {
		console.log(`Servidor corriendo en http://localhost:${PORT}`);
	});
}

iniciarServidor();