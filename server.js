const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));

const users = [
    {
        "id": 1,
        "name": "John",
        "image" : "john.png",
        "gender": "male"
    },
    {
        "id": 2,
        "name": "Jane",
        "image" : "jane.png",
        "gender": "female"
    }
]
app.get("/api/users", function(req, res){
    if(users.length === 0){
        res.status(404).json({message: "No users found"});
    }
    res.status(200).json(users);
});



app.listen(port, function(){
    console.log("Server is running on port 3000");
});