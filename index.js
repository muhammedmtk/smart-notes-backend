const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const User = require('./models/User');
const Note = require('./models/Note');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');

//load environment variables
dotenv.config();

const app = express();

//middelware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

//route

app.get('/', (req, res)=>{
    res.json({message: 'smart notes API is running'})
});
app.get('/api/test', async(req, res) =>{
    const usersCount = await User.countDocuments();
    const notesCount = await Note.countDocuments();
    res.json({
        message: 'Models are working!',
        usersCount,
        notesCount,
    });
});

//connect to database
connectDB();

//start server
const PORT = process.env.PORT ||5000;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});
