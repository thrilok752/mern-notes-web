import express from 'express';
import notesrouter from './Routes/Notesrouter.js';
import { connection_db } from './config/db.js';
import dotenv from 'dotenv'
import ratelimter from './middleware/ratelimiter.js';
import cors from 'cors';
import path from 'path'
const app = express();
dotenv.config();
const port=process.env.port|| 5001
const __dirname =path.resolve()
connection_db().then(()=>{
app.listen(port,()=>{
    console.log('server started on PORT:',port)
});
})
if(process.env.NODE_ENV !== "production"){
    app.use(cors({
        origin:'http://localhost:5173',
    }))
}

app.use(express.json());
app.use(ratelimter);
// app.use((req,res,next) =>{
//     console.log(`req method is ${req.method} and req url is ${req.url}`)
//     next()
// })

app.use('/app/notes',notesrouter);
if (process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")));
    app.get("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
    })
}

// app.get('/app/notes', (req,res) =>{
//     res.status(200).send('you got 10 notes')
// });

// app.post('/app/notes', (req,res) =>{
//     res.status(201).json({'msg': 'notes posted successfully'})
// });

// app.put('/app/notes/:id', (req,res) =>{
//     res.status(200).json({'msg': 'notes updated succuessfully'})
// });

// app.delete('/app/notes/:id', (req,res) =>{
//     res.status(200).json({'msg':'notes deleted successfully'})
// });

