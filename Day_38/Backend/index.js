const express = require("express");
const app =express();

const port = 8080;

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/register",(req,res)=>{
    let {user,pass}=req.query;
    res.send(`standard GET request. Welcome ${user}`);
})

app.post("/register",(req,res)=>{
    let {user,pass}=req.body;
    res.send(`standard POST request. welcome ${user}`);
})


app.listen(port, ()=>{
    console.log(`listening to port ${port}`);
})