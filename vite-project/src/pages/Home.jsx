import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

function Home() {
  const { data, loading, error } = useFetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!data) return null;

  return (
    <div>
      {data.categories.map((cat) => (
        <Link key={cat.idCategory} to={`/category/${cat.strCategory}`}>
          <p>{cat.strCategory}</p>
        </Link>
      ))}
    </div>
  );
}

export default Home;
