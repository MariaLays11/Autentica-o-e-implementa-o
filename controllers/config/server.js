import Fastify from "fastify";
import userRouter from "../routes/userRoutes.js";

const server = Fastify({
  logger: true, 
});


server.register(userRouter, { prefix: "/users" });

server.get("/", async () => {
  return { message: "Hello Fastify!" };
});

export default server;
