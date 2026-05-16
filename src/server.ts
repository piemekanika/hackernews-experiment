import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { getTodayStories } from "./hn.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.set("views", path.join(__dirname, "..", "views"));
app.set("view engine", "pug");
app.use("/public", express.static(path.join(__dirname, "..", "public")));

app.get("/", async (_req, res) => {
  const stories = await getTodayStories();
  res.render("index", { stories });
});

app.listen(PORT, () => console.log(`Server running → http://localhost:${PORT}`));
