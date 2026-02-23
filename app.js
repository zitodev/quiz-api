require('dotenv').config()
const express = require('express');
const app = express();
const router = require('./routes/quizRoute')
const authRouter = require('./routes/authRoute')

const connectDB =  require('./database/db');

app.use(express.json());

const port = 5000

app.use('/quiz', router)
app.use('/auth', authRouter)


connectDB().then(()=>{
    app.listen(port, ()=>{
        console.log(`server is running in port ${port}`);
        
    })
}).catch((err)=>{
    console.error(err.message);
    
})