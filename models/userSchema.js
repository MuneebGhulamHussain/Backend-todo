import mongoose from "mongoose"

const userSchema=new mongoose.Schema({
    todoValue:String
})

const userModel=mongoose.model("todo",userSchema)

export default userModel