import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());

app.use(json());

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

app.get("/Recettes", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM recette");
  res.json(rows);
});

app.get("/Recettes/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, title, video_game, type_plat, description, portions_par_personne FROM recette WHERE id=$1",
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});

app.delete("/Recettes/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM recette WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.post("/createRecettes", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO recette (title, video_game, type_plat, description, portions_par_personne) VALUES ($1, $2, $3, $4, $5)`,
    [
      req.body.title,
      req.body.video_game,
      req.body.type_plat,
      req.body.description,
      req.body.portions_par_personne,
    ],
  );
  res.json(rows[0]);
});

app.put("/editRecette/:id", async (req, res) => {
  const { rows } = await db.query(
    `UPDATE recette SET title=$1, description=$2 WHERE id=$3`,
    [req.body.title, req.body.description, Number(req.params.id)],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
