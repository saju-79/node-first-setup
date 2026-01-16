const express = require("express");
const coors = require("cors");
const app = express();
const port =process.env.PORT || 5000;
 
app.use(coors());
app.use(express.json());

app.get("/" , (req , res) =>{
    res.send("hello world");

})


const user  =[
    {id:1 , name : "sajdu"  , email: "sajus98@gmail.com"},
    {id:2 , name : "saju"  , email: "sajusd98@gmail.com"},
    {id:3 , name : "sajud"  , email: "saju98s@gmail.com"},
    {id:4 , name : "sadju"  , email: "sajsu98@gmail.com"},
    {id:5 , name : "sasju"  , email: "sajuxs98@gmail.com"}
];


app.post ("/users" , (req ,  res) =>{
    console.log("hitting the post");
    console.log(req.body);
    const newUser = req.body;
    newUser.id = user.length + 1 ;
    user.push(newUser) ;
    res.send(newUser)
})





app.get("/users" , (req , res) =>{
    res.send(user);

})
app.listen(port , () =>{
    console.log(`server is running on port ${port}`)
})