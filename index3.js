var express = require("express");

var app = express();
app.get('/', function(req,resp){ 
    resp.send("hello from api");
});
app.get('/wishes/:name', function(req,resp){ 
    var name = req.params.name;
    resp.send(`Hello ${name}`);
});
app.listen(9000, ()=> console.log("api started listening..."));