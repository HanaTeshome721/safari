import { error } from "console"
import express from "express"
import mongoose from "mongoose"


const app= express()
mongoose.connect('mongodb://localhost:27017/fitness').then((result)=>{

}).catch((error)=>{
    console.log("Error occured")
})

app.listen(3000 , ()=>{
    console.log("ohla from mongoose , on port 3000")
})