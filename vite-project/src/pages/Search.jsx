import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";

function Search() {
  const [params] = useSearchParams();
  const query = params.get("query");

  const { data, loading } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (loading) return <p>Loading...</p>;
  if (!data || !data.meals) return <p>No results found.</p>;

  return (
    <div>
      {data.meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}

export default Search;
