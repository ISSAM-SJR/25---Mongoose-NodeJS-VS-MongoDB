require('dotenv').config({ path: '..env'}); // ✅ Correct .env path
console.log('🔍 Loaded MONGO_URI:', process .env.MONGO_URI);

const express = require('express');
const mongoose = require('mongoose');
const Person = require('./models/Person');

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// ✅ Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI) .then(() => console.log('✅ Connected to MongoDB')) .catch((err) => console.error('❌ Connection error:', err));

// 🧪 Route: Create one person
app.get('/create-one', async (req, res) => {
  const person = new Person({
    name: 'Issam',
    age: 30,
    favoriteFoods: ['couscous', 'pizza'],
  });

  try {
    const data = await person.save();
    res.send(`✅ Person saved: ${JSON.stringify(data)}`);
  } catch (err) {
    res.send('❌ Error saving person');
  }
});

// 🧪 Route: Create many people
app.get('/create-many', async (req, res) => {
  const arrayOfPeople = [
    { name: 'John', age: 25, favoriteFoods: ['pasta'] },
    { name: 'Mary', age: 22, favoriteFoods: ['burritos'] },
    { name: 'Ali', age: 28, favoriteFoods: ['hamburger'] },
  ];

  try {
    const data = await Person.create(arrayOfPeople);
    res.send(`✅ Multiple people added: ${JSON.stringify(data)}`);
  } catch (err) {
    res.send('❌ Error creating people');
  }
});

// 🧪 Route: Find by name
app.get('/find-mary', async (req, res) => {
  try {
    const data = await Person.find({ name: 'Mary' });
    res.send(`🔍 Found Mary: ${JSON.stringify(data)}`);
  } catch (err) {
    res.send('❌ Error finding Mary');
  }
});

// 🧪 Route: Find one by favorite food
app.get('/find-burritos', async (req, res) => {
  try {
    const data = await Person.findOne({ favoriteFoods: 'burritos' });
    res.send(`🔍 Found burrito lover: ${JSON.stringify(data)}`);
  } catch (err) {
    res.send('❌ Error finding burrito lover');
  }
});

// 🧪 Route: Show form to find by ID
app.get('/find-by-id', (req, res) => {
  res.render('findById');
});

// 🧪 Route: Handle form submission
app.post('/find-person', async (req, res) => {
  const { personId } = req.body;

  try {
    const data = await Person.findById(personId);
    if (!data) {
      return res.send(`<h3 style="color:red;">❌ Person not found or invalid ID</h3>`);
    }
    res.send(`
      <h3>✅ Person Found:</h3>
      <ul>
        <li><strong>Name:</strong> ${data.name}</li>
        <li><strong>Age:</strong> ${data.age}</li>
        <li><strong>Favorite Foods:</strong> ${data.favoriteFoods.join(', ')}</li>
      </ul>
    `);
  } catch (err) {
    res.send(`<h3 style="color:red;">❌ Error finding person</h3>`);
  }
});

// 🧪 Route: Chain query helpers
app.get('/search-burritos', async (req, res) => {
  try {
    const data = await Person.find({ favoriteFoods: 'burritos' })
      .sort('name')
      .limit(2)
      .select('-age');
    res.send(`🔗 Chained query result: ${JSON.stringify(data)}`);
  } catch (err) {
    res.send('❌ Error chaining query');
  }
});

// 🚀 Start the server
app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
