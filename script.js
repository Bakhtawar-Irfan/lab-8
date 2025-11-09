// Pre-existing recipes
let recipes = [
  {
    id: 1,
    title: "Egg and Yogurt",
    ingredients: "Eggs, Yogurt, Salt, Pepper",
    instructions: "Mix eggs and yogurt together. Add salt and pepper, then cook until ready.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5cRVhBFOCIaveh-6-_MEw8OjLC8z4MyGVpw&s"
  },
  {
    id: 2,
    title: "Red Sauce Pasta",
    ingredients: "Pasta, Tomato Sauce, Garlic, Olive Oil, Spices",
    instructions: "Boil pasta, prepare sauce with tomatoes and garlic, then mix together.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGj5fp8DwKOgB02Y1w-suEvsEg_E0eYYdO_A&s"
  },
  {
    id: 3,
    title: "Pizza",
    ingredients: "Pizza dough, Cheese, Tomato sauce, Vegetables",
    instructions: "Spread sauce on dough, add toppings, and bake until golden.",
    image: "https://assets.surlatable.com/m/15a89c2d9c6c1345/72_dpi_webp-REC-283110_Pizza.jpg"
  },
  {
    id: 4,
    title: "Biryani",
    ingredients: "Rice, Chicken, Spices, Yogurt, Fried Onions",
    instructions: "Cook rice and chicken with spices, layer and steam for rich flavor.",
    image: "https://static.toiimg.com/thumb/53094793.cms?imgsize=178546&width=800&height=800"
  },
  {
    id: 5,
    title: "Sandwich",
    ingredients: "Bread, Lettuce, Tomato, Cheese, Mayo",
    instructions: "Layer the ingredients between bread slices and serve fresh.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7DlnjaG5WcuHZUH6sguixdby3xNAMj3lC_g&s"
  }
];

const form = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');

// Display recipes when page loads
window.onload = displayRecipes;

// Handle Add Recipe
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const ingredients = document.getElementById('ingredients').value;
  const instructions = document.getElementById('instructions').value;
  const imageFile = document.getElementById('image').files[0];

  let imageURL = '';
  if (imageFile) {
    imageURL = URL.createObjectURL(imageFile);
  }

  const recipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    image: imageURL || 'https://via.placeholder.com/200'
  };

  recipes.push(recipe);
  form.reset();
  displayRecipes();
});

// Display all recipes
function displayRecipes() {
  recipeList.innerHTML = '';
  recipes.forEach((r) => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <img src="${r.image}" alt="${r.title}">
      <h3>${r.title}</h3>
      <p><strong>Ingredients:</strong> ${r.ingredients}</p>
      <p><strong>Instructions:</strong> ${r.instructions}</p>
      <button onclick="editRecipe(${r.id})">Edit</button>
      <button onclick="deleteRecipe(${r.id})">Delete</button>
    `;
    recipeList.appendChild(card);
  });
}

// Delete a recipe
function deleteRecipe(id) {
  recipes = recipes.filter(r => r.id !== id);
  displayRecipes();
}

// Edit a recipe
function editRecipe(id) {
  const recipe = recipes.find(r => r.id === id);
  if (recipe) {
    document.getElementById('title').value = recipe.title;
    document.getElementById('ingredients').value = recipe.ingredients;
    document.getElementById('instructions').value = recipe.instructions;
    deleteRecipe(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
