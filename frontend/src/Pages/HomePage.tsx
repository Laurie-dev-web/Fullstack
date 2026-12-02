import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Recette } from "../types/Recettes";
import "./HomePage.css";
import NavBar from "../components/Navbar";

export default function HomePage() {
  const [recettes, setrecettes] = useState<Recette[]>([]);
  const [categorie, setCategorie] = useState("");

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3000/Recettes");
      const cleanData = (await rawData.json()) as Recette[];
      setrecettes(cleanData);
    }
    fetchData();
  }, []);

  const recettesFiltrees = recettes.filter(
    (recette) => categorie === "" || recette.type_plat === categorie,
  );

  return (
    <section className="container">
      <h1 className="title">
        pixel&poêle
        <NavBar setCategorie={setCategorie} />
      </h1>
      <div className="recettes-grid">
        {recettesFiltrees.map((recette) => (
          <article key={recette.id} className="article">
            <Link to={`/recettes/${recette.id}`}>
              <p>{recette.title}</p>
              <p>{recette.video_game}</p>
              <p>{recette.portions_par_personne}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
