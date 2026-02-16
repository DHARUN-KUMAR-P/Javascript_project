const express = require("express");
const app = express ();
app.use(express.json());
let users = [
    {id:1, name: "dharun", mobileno: 975689012, address: "bangalore", age:20},
    {id:2, name: "kumar", mobileno: 975689912, address: "hyderabad", age:20}
];
app.post("/users",(req,res) => {
    const newUser = {
        id: users.length +1,
        name: req.params.name,
        age: req.params.age,
        mobileno: req.params.age,
        address: req.params.age 
    };                
    users.push(newUser);
    res.send(newUser);
});
app.get("/users", (req, res) => {
  res.send(users);
});
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found");
  res.send(user);
});
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found");
  user.name = req.body.name;
  user.age = req.body.age;
  user.mobileno = req.body.mobileno;
  user.address = req.body.address;
  res.send(user);
});
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send("User deleted");
}); 
app.listen(9000, ()=> console.log("api started listening..."));