import { useState } from "react";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState("");

  const searchMeals = async () => {
    if (!ingredient) {
      setError("Please enter an ingredient.");
      return;
    }
    try {
      setError("");
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await res.json();
      if (data.meals) {
        setMeals(data.meals);
      } else {
        setMeals([]);
        setError("No meals found. Try another ingredient.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🍲 Recipe Ideas for Taylor</h1>
      <input
        type="text"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        placeholder="Enter an ingredient (e.g. chicken)"
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={searchMeals}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
        {meals.map((meal) => (
          <div key={meal.idMeal} style={{ margin: "10px", border: "1px solid #ccc", padding: "10px" }}>
            <h3>{meal.strMeal}</h3>
            <img src={meal.strMealThumb} alt={meal.strMeal} width="200" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
