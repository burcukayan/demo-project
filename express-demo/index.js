const express = require('express');
const app = express();
const port = 3009;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/', (req, res) => {
  console.log(req.body);
  
  if (!req.body.name || !req.body.age) {
    return res.status(400).send('Name and age are required!');
  } else {
    const {name, age} = req.body;
    res.send({data: {name: name.toUpperCase(), age: age}});
  }
});

app.put('/', (req, res) => {
  res.send('Data updated!');
});

app.delete('/', (req, res) => {
  res.send('Data deleted!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
