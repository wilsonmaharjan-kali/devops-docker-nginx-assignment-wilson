const express=require("express");

const app=express();

app.get("/",(req,res)=>{

res.send("Welcome to Wilson's Docker App");

});

app.get("/health",(req,res)=>{

res.json({

status:"ok"

});

});

app.listen(5000,()=>{

console.log("Server running");

});
