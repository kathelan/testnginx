import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use("/app-a", express.static("app-a"));

app.get("/app-a/", (_req, res) => {
  res.redirect(302, "/app-a/client-context");
});

app.get("/app-a/client-context", (req, res) => {
  res.sendFile(path.join(__dirname, "app-a", "client-context.html"));
});

app.listen(port, () => {
  console.log(`frontend-a listening on ${port}`);
});
