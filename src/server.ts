// import { createServer, IncomingMessage, ServerResponse } from "http";

//  const server =createServer((req:IncomingMessage,res:ServerResponse)=>{
//     res.statusCode=200
//     res.setHeader("content-type","text/pn")
//     res.end("hi this is frist node server")

//  })


//  server.listen(3000,()=>{
//     console.log("server started on port 3000 (http:localhost:3000)")
//  })
import   express , {Request,Response} from 'express';

const app= express()

app.get('/',(req:Request,res:Response)=>{
   res.send("hellllllo this is express server") 
})

app.listen(3000,()=>{
    console.log("server run on port 3000 in express framwork")
})