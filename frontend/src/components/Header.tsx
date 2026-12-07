import { Link } from "react-router";
import "./Header.css";

export default function Header() {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <Link className="text_burger" to="/">
              Miam miam !
            </Link>
          </li>
          <li>
            <Link className="text_burger" to="/createRecette">
              Ajouter une recette !
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
