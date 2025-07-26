import   express , {Request,Response} from 'express';

const app= express()

app.get('/',(req:Request,res:Response)=>{
   res.send("hellllllo this is express server") 
})


app.get('/product',(req:Request,res:Response)=>{
    res.json([
        {id:1, name:"one"},
        {id:2, name:"two"}
    ])

})

app.post('/product',(req:Request,res:Response)=>{
    const newProduct ={id:3,name:"three"}
    res.status(201).json(newProduct)
})

app.put('/product/:id',(request:Request,response:Response)=>{
    const id= request.params.id
    response.json({ message:`product${id} updated `})

})

app.delete('/product/:id',(req:Request,res:Response)=>{
    const id = req.params.id
    res.json({message:`product at${id}deleted successfully`})
})



//serving static files
app.use(express.static('public'))



app.listen(3000,()=>{
    console.log("server run on port 3000 in express framwork and in nodemon")
})