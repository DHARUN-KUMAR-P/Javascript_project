var express = require("express");

var app = express();
app.get('/greeting', function(req,resp){ 
    resp.send("hello from api");
});
app.get('/time', function(req,resp){ // '/' - url
    var time = new time().toLocateTimeString();
    resp.send(`Time is: ${time}`); // create, read, update and delete
});

app.get('/date', function(req,resp){ // '/' - url
    var date = new Date().toLocateDateString();
    resp.send(`Date is: ${Date}`); // create, read, update and delete
});

app.listen(9000, ()=> console.log("api started listening..."));
