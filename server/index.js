const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser')
const UserModel = require('./models/User')

// Define Movie Schema
const movieSchema = new mongoose.Schema({
    title: String,
    img: String,
    imgName: String,
    trailer: String,
    video: String,
    genre: String
});
// Create Movie model
const Movie = mongoose.model('Movie', movieSchema);

//Define a list schema
const listSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    type: { type: String },
    genre: { type: String },
    content: { type: Array }
});
//Create list model
const List = mongoose.model("List", listSchema);


mongoose.connect("mongodb+srv://santhosh:santhosh@cluster0.meubxrc.mongodb.net/watchify?retryWrites=true&w=majority")
.then(()=>console.log("Db Connect Successfully !"))
.catch(err=>console.log(err));

app.use(express.urlencoded({ extended: true }));

app.use(express.json())
app.use(cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(cookieParser());


//Dashboard

const verifyUser = (req, res, next) =>{
    const token = req.cookies.token;
    if(!token){
        return res.json("Token is missing !")
    }else{
        jwt.verify(token, "jwt-secret-key", (err, decoded) =>{
            if(err){
                return res.json("Error eith Toekn !")
            }else{
                if(decoded.role === "admin"){
                    next()
                }else{
                    return res.json("Not Admin !")
                }
            }
        })
    }
}

app.get('/dashboard', verifyUser, (req,res)=>{
    res.json("Success")
})

//User Login_Register
//Register
app.post('/register', (req, res)=>{
    const {email, password} = req.body;
    bcrypt.hash(password, 10)
    .then(hash => {
        UserModel.create({email, password: hash})
        .then(user =>res.json("Success"))
        .catch(err => res.json(err))
    }).catch(err => res.json(err))
})

//Login
app.post("/login", (req, res) => {
    const {email, password} = req.body;
    UserModel.findOne({email: email})
    .then(user => {
        if(user){
            bcrypt.compare(password, user.password, (err, response) => {
                if(response){
                    const token = jwt.sign({email: user.email, role: user.role},
                        "jwt-secret-key", {expiresIn: '1d'})
                        res.cookie('token', token)
                        return res.json({Status: "Success", role: user.role})
                }else{
                    return res.json("The password is incorrect")
                }
            })
        }else{
            return res.json("No record existed")
        }
    })
})

// Admin Function
//Get of all users
app.get('/users', (req, res) => {
    UserModel.find()
        .then(users => res.json(users))
        .catch(err => res.json(err));
});


// Deletion endpoint
app.delete('/delete/:userId', (req, res) => {
    const userId = req.params.userId;
  
    UserModel.findByIdAndDelete(userId)
      .then(() => res.json("User deleted successfully"))
      .catch(err => res.json(err));
  });
  

//Movies
app.post('/movies', async (req, res) => {
    try {
        const { title, img, imgName, trailer, video, genre } = req.body;
        const newMovie = new Movie({ title, img, imgName, trailer, video, genre });
        await newMovie.save();
        res.status(201).json(newMovie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all movies
app.get('/movies', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a single movie
app.get('/movies/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (movie == null) {
            return res.status(404).json({ message: 'Movie not found' });
        }
        res.json(movie);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Update a movie
app.put('/movies/:id', async (req, res) => {
    try {
        const { title, genre } = req.body;
        const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, { title, img, imgName, trailer, video, genre }, { new: true });
        res.json(updatedMovie);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// Delete a movie
app.delete('/movies/:id', async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);
        res.json({ message: 'Movie deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

//LIST
// Create a new list
app.post("/lists", async (req, res) => {
    try {
        const newList = await List.create(req.body);
        res.status(201).json(newList);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all lists
app.get("/lists", async (req, res) => {
    try {
        const lists = await List.find();
        res.status(200).json(lists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a single list by ID
app.get("/lists/:id", async (req, res) => {
    try {
        const list = await List.findById(req.params.id);
        if (!list) {
            return res.status(404).json({ message: "List not found" });
        }
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update a list by ID
app.put("/lists/:id", async (req, res) => {
    try {
        const updatedList = await List.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedList) {
            return res.status(404).json({ message: "List not found" });
        }
        res.status(200).json(updatedList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a list by ID
app.delete("/lists/:id", async (req, res) => {
    try {
        const deletedList = await List.findByIdAndDelete(req.params.id);
        if (!deletedList) {
            return res.status(404).json({ message: "List not found" });
        }
        res.status(200).json({ message: "List deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
  

//Port assigning

const PORT = 8888;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});