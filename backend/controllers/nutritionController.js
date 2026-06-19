const Nutrition = require('../models/Nutrition');
const axios = require('axios');

// Search Nutrition Database
const searchNutrition = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Please provide a search query' });
    }

    // Check local database first
    const localResults = await Nutrition.find({
      foodName: { $regex: query, $options: 'i' }
    }).limit(10);

    // If API key is available, try external API
    let externalResults = [];
    if (process.env.SPOONACULAR_API_KEY) {
      try {
        const response = await axios.get(`https://api.spoonacular.com/food/products/search`, {
          params: {
            query,
            number: 10,
            apiKey: process.env.SPOONACULAR_API_KEY
          }
        });

        externalResults = response.data.products.map(product => ({
          foodName: product.title,
          calories: product.nutrition?.calories || 0,
          protein: product.nutrition?.proteins || 0,
          carbs: product.nutrition?.carbohydrates || 0,
          fat: product.nutrition?.fat || 0,
          imageUrl: product.image,
          source: 'Spoonacular'
        }));
      } catch (apiError) {
        console.log('External API error, using local results only');
      }
    }

    const allResults = [...localResults, ...externalResults];
    res.json(allResults);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Foods
const getAllFoods = async (req, res) => {
  try {
    const foods = await Nutrition.find().limit(50);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add Food to Database
const addFood = async (req, res) => {
  try {
    const { foodName, servingSize, calories, protein, carbs, fat, fiber, sugar, sodium, imageUrl } = req.body;

    const nutrition = new Nutrition({
      foodName,
      servingSize,
      calories,
      protein,
      carbs,
      fat,
      fiber,
      sugar,
      sodium,
      imageUrl,
      source: 'Manual'
    });

    await nutrition.save();
    res.status(201).json({
      message: 'Food added successfully',
      nutrition
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  searchNutrition,
  getAllFoods,
  addFood
};
