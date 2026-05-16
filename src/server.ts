import Fastify from "fastify";
import path from "path";
import { fileURLToPath } from "url";
import fastifyStatic from "@fastify/static";
import fastifyView from "@fastify/view";
import fastifyPug from "pug";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fastify = Fastify({ logger: false });
const PORT = 3000;

fastify.register(fastifyStatic, {
  root: path.join(__dirname, "..", "public"),
  prefix: "/public/",
});

fastify.register(fastifyView, {
  engine: { pug: fastifyPug },
  root: path.join(__dirname, "..", "views"),
});

fastify.get("/", async (_req, reply) => {
  const { getTodayStories } = await import("./hn.js");
  const stories = await getTodayStories();
  return reply.view("index", { stories });
});

fastify.listen({ port: PORT }, (err) => {
  if (err) throw err;
  console.log(`Server running → http://localhost:${PORT}`);
});
