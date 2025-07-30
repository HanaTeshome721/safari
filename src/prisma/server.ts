
import express ,{ json,Request ,Response} from "express"
import {PrismaClient} from "@prisma/client"


const app= express()
const prisma= new PrismaClient()


// middleware to parse json  requests
app.use(json())

// CRUD


//create a new workout
app.post('/workouts', async (req:Request,res:Response)=>{
    const { type,duration, caloriesBurned,}=req.body
    const workout= await prisma.workout.create({
        
        data:{type,duration,caloriesBurned}
    })
    

    res.status(201).json(workout)

})


// get all workouts
app.get('/workouts', async (req:Request,res:Response)=>{
const workouts= await prisma.workout.findMany()
res.status(200).json(workouts)
})


//update  workout
app.put('/workouts/:id', async (req:Request, res:Response)=>{
    const {id}= req.params
    const { type,duration,caloriesBurned}=req.body
    const workout = await prisma.workout.update(
      { where:{ id : Number(id)},
       data: {type, duration, caloriesBurned},
    }
    )

    res.status(203).json(workout)

})


// delete workout

app.delete('/mongo-workouts/:id', async (req:Request, res:Response)=>{
    const {id}=req.params
    await prisma.workout.delete({
        where: {id: Number(id)}
    })

    res.status(204).send()

})


app.listen(3000 , ()=>{
    console.log("ohla from prisma , on port 3000")
})