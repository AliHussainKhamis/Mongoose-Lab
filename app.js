const mongoose = require('mongoose')
const Recipe = require('./models/Recipe')

const MONGO_URI = 'mongodb+srv://AliHussain:1234@cluster0.0qtnn7b.mongodb.net/Recipe?retryWrites=true&w=majority&appName=Cluster0';


async function conntectToDB() { //connection to the database
    try {
        await mongoose.connect(MONGO_URI)
        console.log("Connected to Database")
    }
    catch (error) {
        console.log("Error Occured", error)
    }
}

conntectToDB()

async function createRecipe(newRecipe) {
    try {
        const createdRecipe = await Recipe.create(newRecipe)

    }
    catch (error) {
        console.log(error)
    }
}

async function getAllRecipes() {
    try {
        const foundRecipe = await Recipe.find()

        if (foundRecipe.length === 0) {
            console.log('No Recipe')
            return
        }

        foundRecipe.forEach(recipe => {
            console.log(`${recipe.name} is a ${recipe.difficulty} recipe and takes ${recipe.prepTime} minutes to prepare.`)
        })
    }
    catch (error) {
        console.log(error)
    }
}

async function updateRecipe(recipeId, newRecipeData) {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(recipeId, newRecipeData, { new: true })

        if (!updatedRecipe) {
            console.log("Recipe not found hence not updated")
        }
        else {
            console.log("Updated Recipe: ", updateRecipe)
        }
    }
    catch (error) {
        console.log(error)
    }
}

async function deleteRecipe(recipeId) {
    try {
        const deleteRecipe = await Recipe.findByIdAndDelete(recipeId)
        if (!deleteRecipe) {
            console.log('Could not delete the Recipe')
        }
        else {
            console.log('Recipe successfully deleted')
        }
    }
    catch (error) {
        console.log(error)
    }
}

async function getRecipeById(id) {
    try {
        const getId = await Recipe.findById(id)

        if (!getId) {
            console.log("Doesnt exist this id")
        }
    else{
         console.log("Recipe: ",getId)
        }
    }
    catch(error){
        console.log(error)
    }
}

//////

async function run() {
    //   const newRecipe = {
    //     name: "Um Ali",
    //     ingredients: ["Puff Pastry", "Milk"],
    //     instructions: "Bake at 180°C",
    //     prepTime: 120,
    //     difficulty: "Medium"
    //   };
    //   await createRecipe(newRecipe); 1


    //   await getAllRecipes() //2


    // const id = '6893b31ea9154d3567a69aef'

    // const updated = {
    //     prepTime: 100,
    //     difficulty: 'Easy'
    // }
    // await updateRecipe(id,updated)  // 3

    // const deleted = '6893b31ea9154d3567a69aef'
    // await deleteRecipe(deleted) //4

    const recipeId1 = '6893bfe230dad39d98e6e03a'
    await getRecipeById(recipeId1) //5

}

run()

