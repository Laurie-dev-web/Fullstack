import type { SubmitEvent } from "react";
import "./CreateRecettePage.css";
import { useNavigate } from "react-router";

export default function CreateRecettePage() {
  const navigate = useNavigate();

  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/createRecettes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Ajout d'une nouvelle recette :</h1>
      <form onSubmit={hSubmit}>
        <label className="Nom_repas">
          Nom du repas
          <input type="text" name="title" />
        </label>
        <label>
          Nom du Jeu video
          <input type="text" name="video_game" />
        </label>
        <label>
          Type de plat
          <select name="type_plat" required>
            <option value="Entrée">Entrée</option>
            <option value="Plat">Plat</option>
            <option value="Dessert">Dessert</option>
          </select>
        </label>
        <label>
          Nombre de personne
          <input
            type="number"
            id="quantite"
            min="1"
            max="20"
            step="1"
            name="portions_par_personne"
          />
        </label>
        <label>
          Description
          <textarea name="description"></textarea>
        </label>
        <button type="submit" onClick={() => navigate("/")}>
          Enregistrer
        </button>
      </form>
    </>
  );
}
