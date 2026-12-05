
const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method === "GET" && req.url === "/api/favorito") {

        res.writeHead(200);

        const respuesta = {
            nombre: "Ana Nufio",
            cancion_favorita: "Strawberry Fields Forever - The Beatles",
            version: "1.0.0"
        };

        res.end(JSON.stringify(respuesta, null, 2));

    } else {

        res.writeHead(404);

        const error = {
            mensaje: "Ruta no encontrada"
        };

        res.end(JSON.stringify(error));
    }
});

server.listen(PORT, () => {
    console.log("API REST - AYD1");
    console.log("Version: 1.0.0");
    console.log("Servidor ejecutandose correctamente");
    console.log(`URL: http://localhost:${PORT}/api/favorito`);
});
