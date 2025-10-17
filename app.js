import express from "express"
import mongoose from "mongoose"
import userModel from "./models/userSchema.js"
import cors from "cors"

const URI=`mongodb+srv://Adios:Adios123@mydatabase.g958czc.mongodb.net/?retryWrites=true&w=majority&appName=mydatabase`

mongoose.connect(URI)
.then((res)=>{
    console.log("mongo db connect")
})
.catch((error)=>{
    console.log(error.message)
})


const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())




app.post("/createTodo",async(req,res)=>{
    try {

        // console.log("data come from frontend",req.body)
        await userModel.create(req.body)

        res.json({
            message:"todo created"
        })
    } catch (error) {
        res.json({
            message:error.message
        })
    }
})


app.get("/getAllTodo",async(req,res)=>{
    try {
        const allTodo=await userModel.find()

        res.json({
            message:"all values ffatched",
            data:allTodo
        })
    } catch (error) {
        res.json({
            message:error.message
        })
    }
})


app.put("/updateTodo/:id",async(req,res)=>{
    try {
        const updateTodo=await userModel.findByIdAndUpdate(req.params.id,req.body,{new:true})

        res.json({
            message:"todos value updated"
        })
    } catch (error) {
        res.json({
            message:error.message
        })
    }
})



app.delete("/deleteTodo/:id",async(req,res)=>{
    try {
        const updateTodo=await userModel.findByIdAndDelete(req.params.id)

        res.json({
            message:"todos value DELETED"
        })
    } catch (error) {
        res.json({
            message:error.message
        })
    }
})



app.get("/deleteAllTodo",async(req,res)=>{
    try {
        const updateTodo=await userModel.deleteMany()

        res.json({
            message:"todos value DELETED"
        })
    } catch (error) {
        res.json({
            message:error.message
        })
    }
})



app.listen(5000,()=>console.log("server running"))
