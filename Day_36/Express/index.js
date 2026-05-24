 const express = require("express");
 const app= express();

 const port =3000;
 app.listen(port,()=>{
    console.log(`App is listening at port number ${3000}`);
 })

//  app.use((req, res)=>{
//     console.log("Request Received");
//     res.send({
//         name:"Rohit",
//         age:22
//     });
//  })

app.get("/",(req,res)=>{
    res.send("Hello, I am root");
})

// app.get("/apple",(req,res)=>{
//     res.send("You contacted apple path");
// })

// app.get("/orange",(req,res)=>{
//     res.send("You contacted orange path");
// })
// app.post("/",(req, res)=>{
//     res.send("you send a post request");
// })

app.get("/:username/:id",(req,res)=>{
    let {username, id}=req.params;
    res.send(`${username}, ${id}`);

})

app.get("/search",(req, res)=>{
    let {q}=req.query;
    if(!q){
        res.send("<h1>Nothing Searched</h1>")
    }
    res.send(`search result for query: ${q}`);
});
