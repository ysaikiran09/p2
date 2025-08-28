let express = require("express");
const { dbConnection } = require("./dbConnection");
const { ObjectId } = require("mongodb");
let app=express();

app.use(express.json());

app.get("/student-read",async(req,res)=>{
    let myDB = await dbConnection();
    let studentCollection = myDB.collection("students");
    let data = await studentCollection.find().toArray();

    let resObj = {
        status:1,
        msg:"Student Collection",
        data
    }
    
    res.send(resObj);
})

app.post("/student-insert",async (req,res)=>{
    let myDB = await dbConnection();
    let studentCollection = myDB.collection("students");

    // let obj={
    //     username:req.body.username,
    //     password:req.body.password
    // }

    let {username,password}=req.body;

    let obj={username,password};

    let insertRes= await studentCollection.insertOne(obj);

    let resObj = {
        status:1,
        msg:"Data Insert",
        insertRes
    }

    res.send(resObj);
})

app.delete("/student-delete/:id",async (req,res)=>{
    let {id}=req.params;
    let myDB = await dbConnection();
    let studentCollection = myDB.collection("students");

    let delRes=await studentCollection.deleteOne({_id:new ObjectId(id)})

    let resObj={
        status:1,
        msg:'Data Delete',
        delRes
    }

    res.send(resObj)
}) 

app.put("/student-update/:id",async(req,res)=>{
    let {id}=req.params;
    let {username,password}=req.body;
    let obj={username,password};

    let myDB = await dbConnection();
    let studentCollection = myDB.collection("students");

    let updateRes = await studentCollection.updateOne({_id:new ObjectId(id)},{$set:{username,password}})
    let resObj={
        status:1,
        msg:"Date Update",
        updateRes
    }
    res.send(resObj);
})


app.listen("8000");