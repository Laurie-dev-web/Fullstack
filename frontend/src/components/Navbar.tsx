function NavBar({ setCategorie }) {
  return (
    <nav>
      <button onClick={() => setCategorie("Entrée")}>Entrée</button>

      <button onClick={() => setCategorie("Plat")}>Plat</button>

      <button onClick={() => setCategorie("Dessert")}>Dessert</button>
    </nav>
  );
}

export default NavBar;
