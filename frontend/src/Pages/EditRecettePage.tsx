import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Recette } from "../types/Recettes";

export default function EditRecettePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recette, setRecette] = useState<Recette | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/Recettes/${id}`);
      const cleanData = (await rawData.json()) as Recette;
      setRecette(cleanData);
    }
    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/editRecette/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/`);
  };

  if (recette === null) {
    return <p>Waiting for Log n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition du Log n°{id}: {recette.title}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Titre
          <input type="text" name="title" defaultValue={recette.title} />
        </label>
        <label>
          Contenu
          <textarea
            name="description"
            defaultValue={recette.description}
          ></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
