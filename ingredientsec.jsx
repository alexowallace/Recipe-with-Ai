export default function Ingredientsec({ ingredients, getrecipe , toggleRecipeShown }) {
  const ingrelist = ingredients.map((ingredient, index) => (
    <li key={`${ingredient}-${index}`}>{ingredient}</li>
  ));

  

  return (
    <>
      {ingredients.length > 0 && (
        <section>
          <h2 className="ingreonhand">Ingredients on hand:</h2>
          <ul className="ingredients-list" aria-live="polite">
            {ingrelist}
          </ul>

          {ingrelist.length > 3 && (
            <div className="get-recipe-container">
              <div>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button onClick={toggleRecipeShown}>Get a recipe</button>
            </div>
          )}
        </section>
      )}
    </>
  );
}
