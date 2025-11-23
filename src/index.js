const express = require("express");
const cors = require("cors");
const { swaggerUi, specs } = require("./swagger");
const categorias = require("./routes/categorias");
const noticias = require("./routes/noticias");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Define endereço do swagger
app.use(
  "/api",
  swaggerUi.serve,
  swaggerUi.setup(specs, {
    customCss: ".swagger-ui .topbar { display: none }", // Remove a barra de identificação do swagger.
    customSiteTitle: "Documentação da API de exemplo",
  })
);

// rotas
app.use("/categorias", categorias);
app.use("/noticias", noticias);

// servidor
app.listen(port, () => {
  console.log(`Servidor executando em http://localhost:${port}`);
});
