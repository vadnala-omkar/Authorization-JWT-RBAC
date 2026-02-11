const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const app = express();
const port = 3000; 
const JWT_SCRECT = process.env.JWT_SCRECT
// JWT_SCRECT_key = "mysecretkey";

app.use(bodyParser.json());
app.use(cors({origin: '*'}));
app.use(express.urlencoded({ extended: true }));

const authMiddleware = (req, res, next)=>{
    const bearerToken = req.headers.authorization;
    console.log("Bearer Token:", bearerToken);
    if(!bearerToken || !bearerToken.startsWith('Bearer ')){
        return res.status(401).send("Bearer token is missing or invalid");
    }
    const token = bearerToken.split(' ')[1];
    console.log("Extracted Token:", token);
    const decodedToken = jwt.verify(token, JWT_SCRECT);
    if(decodedToken.user_Role !== 'admin'){
        return res.status(403).send("Bearer token is not valid");
    }else{
        next();
    }

}

const portUsers = {
    "omkar":{
        Id: 1,
        name: "omkar",
        role: "admin",
        password: "omkar"
    },
    "gowtham":{
        Id: 2,
        name: "gowthamr",
        role: "student",
        password: "gowtham"
    }
}


app.get('/', (req, res)=>{
    res.send('hello world');
    console.log('hello world');
})
app.post('/login',(req, res)=>{
    const {username, password} = req.body;
    let user = portUsers[username];
    if(user.password == password){
        const userPayload = {
            user_Id:user.Id,
            user_Role: user.role
        }
        const token = jwt.sign(userPayload, JWT_SCRECT, {expiresIn: '1h'})
        console.log("Token generated:", token);
        res.status(200).send({message:"Login successful", token:token});
    }else{
        res.status(401).send("Login failed");
    }
})

app.get('/students-data', authMiddleware, (req, res)=>{
    const studentsData = {
        'omkar':{
            name: 'omkar',
            age: 25,
            grade: 'A'
        },
        'gowtham':{
            name: 'gowtham',
            age: 24,
            grade: 'B'
        }
    }
    res.status(200).send({data:studentsData, message:"Students data fetched successfully"});
})

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})