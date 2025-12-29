import { Link } from "react-router-dom";

function RecipeCard({ meal }) {
  return (
    <div className="card">
      <img src={meal.strMealThumb} />
      <h3>{meal.strMeal}</h3>
      <Link to={`/recipe/${meal.idMeal}`}>View</Link>
    </div>
  );
}

export default RecipeCard;
