var express = require("express");

var app = express();
app.get('/greeting', function(req,resp){ // '/' - url
    resp.send("hello from api"); // create, read, update and delete
});

app.listen(9000, ()=> console.log("api started listening..."));