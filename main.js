import server from "./config/server.js";
import { AppDataSource } from "./config/data-source.js";

async function bootstrap() {
  try {
  
    await AppDataSource.initialize();
    console.log("Banco de dados conectado com sucesso!");

    await server.listen({ port: 3000, host: "0.0.0.0" });
    console.log(" Servidor rodando em http://localhost:3000");

  } catch (err) {
    console.error(" Erro ao iniciar a aplicação:", err);
    process.exit(1);
  }
}

bootstrap();
