
import express ,{ json,Request ,Response} from "express"
import mongoose from "mongoose"




const app= express()

app.use(json())
//connect to mongodb
mongoose.connect('mongodb://localhost:27017/fitness').then((result)=>{

}).catch((error)=>{
    console.log("Error occured")
})


//schemas
const workoutSchema= new mongoose.Schema({
    type: String,
    duration:Number,
    caloriesBurned:{type:Number, default:0},
    date: {type:Date, default:Date.now}
})

// create a model inorder to  perform CRUD operateion
const Workout = mongoose.model('Workout',workoutSchema)









app.listen(3000 , ()=>{
    console.log("ohla from mongoose , on port 3000")
})