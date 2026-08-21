const express = require("express");
const app = express();
const port = 3009;

app.use(express.json());

app.get("/v1/users", (req, res) => {
  const users = [
    { id: 1, username: "burcu", email: "burcu@example.com" },
    { id: 2, username: "sahin", email: "sahin@example.com" },
  ];

  res.json(users);
});

app.post("/v1/users", (req, res) => {
  const { username, email } = req.body;

  if (!username || !email) {
    return res.status(400).json({ error: "username ve email is required!" });
  }

  res.status(201).json({
    username: username,
    email: email,
    createdAt: new Date().toISOString(),
  });
});

app.post("/v2/users", (req, res) => {
  const { name, surname, email } = req.body;

  if (!name || !surname || !email) {
    return res
      .status(400)
      .json({ error: "name, surname ve email alanlarının tamamı zorunludur!" });
  }

  res.status(201).json({
    name: name,
    surname: surname,
    email: email,
    createdAt: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
