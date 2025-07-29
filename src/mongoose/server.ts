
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


// CRUD


//create a new workout
app.post('/mongo-workouts', async (req:Request,res:Response)=>{
    const { type,duration, caloriesBurned,}=req.body
    const workout= new Workout({type,duration,caloriesBurned})
    await workout.save()

    res.status(201).json(workout)

})


// get all workouts
app.get('/mongo-workouts', async (req:Request,res:Response)=>{
const workouts= await Workout.find()
res.status(200).json(workouts)
})


//update  workout
app.put('/mongo-workouts/:id', async (req:Request, res:Response)=>{
    const {id}= req.params
    const { type,duration,caloriesBurned}=req.body
    const workout = await Workout.findByIdAndUpdate(
        id,
        {type, duration, caloriesBurned},
        {new:true}
    )

    res.status(203).json(workout)

})


// delete workout

app.delete('/mongo-workouts/:id', async (req:Request, res:Response)=>{
    const {id}=req.params
    await Workout.findByIdAndDelete(id)

    res.status(204).send()

})


app.listen(3000 , ()=>{
    console.log("ohla from mongoose , on port 3000")
})