import React from "react";
import Recipe from "./Recipe";
import Ingredientsec from "./ingredientsec";

export default function Face() {
  const [ingredients, setIngredients] = React.useState([
    "all the main spices",
    "pasta",
    "canned tomatoes",
    "ground beef",
  ]);

  const [recipeShown, setRecipeShown] = React.useState(false);

  function getrecipe() {
    setRecipeShown(true);
  }
function toggleRecipeShown() {
  setRecipeShown((prevShown) => !prevShown);
}
   

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newIngredient = formData.get("ingredient");
    if (newIngredient && newIngredient.trim() !== "") {
      setIngredients([...ingredients, newIngredient.trim()]);
    }
    event.currentTarget.reset();
  }

  return (
    <main>
      <form className="ingre-form" onSubmit={submit}>
        <input type="text" aria-label="add ingredient" name="ingredient" />
        <button type="submit" >+ Add ingredient</button>
      </form>

      <Ingredientsec ingredients={ingredients} getrecipe={getrecipe}  toggleRecipeShown={toggleRecipeShown}/>

      {recipeShown && <Recipe />}
    </main>
  );
}
