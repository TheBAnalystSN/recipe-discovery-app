import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function RecipeDetail() {
  const { id } = useParams();
  const { data } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const { addFavorite, removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  if (!data) return null;
  const meal = data.meals[0];

  return (
    <div>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} />

      {isFavorite(id) ? (
        <button onClick={() => removeFavorite(id)}>Remove Favorite</button>
      ) : (
        <button onClick={() => addFavorite(id)}>Add Favorite</button>
      )}
    </div>
  );
}

export default RecipeDetail;
