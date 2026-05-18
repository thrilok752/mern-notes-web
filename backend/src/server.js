import express from 'express';
import notesrouter from './Routes/Notesrouter.js';
import { connection_db } from './config/db.js';
import dotenv from 'dotenv'
import ratelimter from './middleware/ratelimiter.js';
import cors from 'cors';
const app = express();
dotenv.config();
const port=process.env.port|| 5001
connection_db().then(()=>{
app.listen(port,()=>{
    console.log('server started on PORT:',port)
});
})

app.use(cors({
    origin:'http://localhost:5173'
}))
app.use(express.json())
app.use(ratelimter)
// app.use((req,res,next) =>{
//     console.log(`req method is ${req.method} and req url is ${req.url}`)
//     next()
// })

app.use('/app/notes',notesrouter);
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

