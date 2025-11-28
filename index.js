const express = require('express'); const app = express();
const buildings = require('./buildings.json')

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <form action="/defenses" method="post">
      <label for="name">Name:</label>
      <input type="text" id="name" name="name" required><br><br>

      <label for="level">Level:</label>
      <input type="integers" id="level" name="level" required><br><br>

      <input type="submit" value="Submit">
    </form>
  `);
});

app.post('/defenses', (req, res) => {
  const name = req.body.name;
  const level = req.body.level;
  res.send(buildings.find(obj => obj.Name === name && obj.Level === level));
});

app.listen(3000, () => { console.log('server started')});