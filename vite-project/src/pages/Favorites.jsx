import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return <p>No favorites yet.</p>;
  }

  return (
    <ul>
      {favorites.map((id) => (
        <li key={id}>{id}</li>
      ))}
    </ul>
  );
}

export default Favorites;
