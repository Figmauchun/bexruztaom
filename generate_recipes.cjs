const fs = require('fs');

const cuisines = ['uzbek', 'italian', 'turkish', 'korean', 'french', 'american', 'indian', 'mexican', 'japanese', 'chinese'];
const mealTimes = ['breakfast', 'lunch', 'dinner'];
const difficulties = ['easy', 'medium', 'hard'];
const weathers = ['hot', 'cold', 'any'];
const categories = ['main', 'salad', 'dessert', 'soup'];

const ingredientsList = [
  'kartoshka', 'piyoz', 'sabzi', 'pomidor', 'boding', 'tuxum', "tovuq_goshti", 
  "mol_goshti", 'guruch', 'makaron', 'un', 'qatiq', 'sut', 'pishloq', "yog'", 
  'sarimsoq', 'bulgor_qalampiri', 'kashnich', 'shivit', 'karam', 'qoziqorin',
  'qiyma', 'baliq', 'kolbasa', 'zaytun', 'makkajoxori', 'nohat', 'tuz', 'muruch',
  'shakar', 'asal', 'yongok', 'mayiz', 'olma', 'banan', 'qulupnay'
];

const images = [
  "https://images.unsplash.com/photo-1590593162201-f67611a18b87?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a5a?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop"
];

const adjectives = ["Mazali", "Ajoyib", "Tez", "Maxsus", "Uy", "Qarsillagan", "Yumshoq", "Issiq"];
const nouns = ["Palov", "Sho'rva", "Salat", "Qovurma", "Manti", "Somsa", "Shashlik", "Bifshteks", "Gulyash", "Lag'mon"];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomRecipe(id) {
  const name = `${getRandomItem(adjectives)} ${getRandomItem(nouns)} ${id}`;
  const cuisine = getRandomItem(cuisines);
  const meal_time = getRandomItem(mealTimes);
  const difficulty = getRandomItem(difficulties);
  const weather = getRandomItem(weathers);
  const category = getRandomItem(categories);
  const image = getRandomItem(images);
  
  const numIngredients = Math.floor(Math.random() * 6) + 3; // 3 to 8
  const selectedIngredients = new Set();
  while(selectedIngredients.size < numIngredients) {
    selectedIngredients.add(getRandomItem(ingredientsList));
  }
  
  const time = Math.floor(Math.random() * 9 + 2) * 5; // 10 to 55 mins
  
  const stepsCount = Math.floor(Math.random() * 4) + 3; // 3 to 6
  const steps = [];
  let remainingTime = time;
  
  for(let i=0; i<stepsCount; i++) {
    const stepTime = i === stepsCount - 1 ? remainingTime : Math.floor(Math.random() * (remainingTime / 2)) + 1;
    remainingTime -= stepTime;
    if(remainingTime < 0) remainingTime = 0;
    
    steps.push({
      instruction: `Qadam ${i+1}: Masalliqlarni tayyorlang va ${stepTime} daqiqa davomida ishlang.`,
      time: stepTime || 1
    });
  }
  
  return {
    id: id.toString(),
    name,
    cuisine,
    meal_time,
    ingredients: Array.from(selectedIngredients),
    time,
    difficulty,
    weather,
    category,
    image,
    steps
  };
}

const recipes = [];

// Adding initial real recipes
const realRecipes = [
  {
    "id": "1",
    "name": "Osh (Palov)",
    "cuisine": "uzbek",
    "meal_time": "dinner",
    "ingredients": ["mol_goshti", "guruch", "sabzi", "piyoz", "yog'"],
    "time": 60,
    "difficulty": "hard",
    "weather": "any",
    "category": "main",
    "image": "https://images.unsplash.com/photo-1590593162201-f67611a18b87?q=80&w=600&auto=format&fit=crop",
    "steps": [
      { "instruction": "Go'sht, piyoz va sabzini to'g'rang.", "time": 10 },
      { "instruction": "Qozonda yog'ni qizdiring va go'shtni qovuring.", "time": 15 },
      { "instruction": "Piyoz va sabzini qo'shib qovurishni davom eting.", "time": 10 },
      { "instruction": "Suv quyib qaynatib oling, so'ng guruchni soling.", "time": 5 },
      { "instruction": "Guruch suvni tortgach, dimlab qo'ying.", "time": 20 }
    ]
  },
  {
    "id": "2",
    "name": "Spaghetti Bolognese",
    "cuisine": "italian",
    "meal_time": "dinner",
    "ingredients": ["makaron", "qiyma", "pomidor", "piyoz", "sarimsoq"],
    "time": 30,
    "difficulty": "medium",
    "weather": "any",
    "category": "main",
    "image": "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=600&auto=format&fit=crop",
    "steps": [
      { "instruction": "Makaronni qaynoq suvda pishirib oling.", "time": 10 },
      { "instruction": "Tovada piyoz va sarimsoqni qovuring, keyin qiymani qo'shing.", "time": 10 },
      { "instruction": "Pomidor sousini qo'shib, past olovda qaynatib oling.", "time": 10 }
    ]
  },
  {
    "id": "3",
    "name": "Achchiq-Chuchuk",
    "cuisine": "uzbek",
    "meal_time": "lunch",
    "ingredients": ["pomidor", "piyoz", "tuz"],
    "time": 15,
    "difficulty": "easy",
    "weather": "hot",
    "category": "salad",
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
    "steps": [
      { "instruction": "Pomidor va piyozni juda yupqa qilib to'g'rang.", "time": 10 },
      { "instruction": "Tuz va maydalangan qalampir bilan aralashtiring.", "time": 5 }
    ]
  },
  {
    "id": "4",
    "name": "Menemen",
    "cuisine": "turkish",
    "meal_time": "breakfast",
    "ingredients": ["tuxum", "pomidor", "bulgor_qalampiri", "piyoz"],
    "time": 15,
    "difficulty": "easy",
    "weather": "any",
    "category": "main",
    "image": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=600&auto=format&fit=crop",
    "steps": [
      { "instruction": "Piyoz va qalampirni sariyog'da qovuring.", "time": 5 },
      { "instruction": "To'g'ralgan pomidorni qo'shib, yumshaguncha pishiring.", "time": 5 },
      { "instruction": "Tuxumlarni chaqib soling va biroz aralashtirib pishiring.", "time": 5 }
    ]
  },
  {
    "id": "5",
    "name": "Koreyscha Achchiq Ramen",
    "cuisine": "korean",
    "meal_time": "lunch",
    "ingredients": ["makaron", "tuxum", "piyoz"],
    "time": 15,
    "difficulty": "easy",
    "weather": "cold",
    "category": "main",
    "image": "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=600&auto=format&fit=crop",
    "steps": [
      { "instruction": "Suv qaynatib, ramen lapshasini va ziravorlarini soling.", "time": 5 },
      { "instruction": "Tuxumni butunlay qaynoq suvga chaqib soling.", "time": 3 },
      { "instruction": "Pishgach, ustiga yashil piyoz va kunjut yog'i seping.", "time": 2 }
    ]
  }
];

recipes.push(...realRecipes);

for(let i=6; i<=1005; i++) {
  recipes.push(generateRandomRecipe(i));
}

fs.writeFileSync('src/data/recipes.json', JSON.stringify(recipes, null, 2));
console.log('Generated 1005 recipes');
