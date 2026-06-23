const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const cookieParser = require("cookie-parser")
const cors = require("cors")

dotenv.config({quiet:true})
const app = express();
const authRoutes = require("./routes/authRoutes")

// middlewares
app.use(express.json());
app.use(cookieParser());

app.use(cors({
        origin: "http://localhost:3000", // frontend url
    credentials: true,
}))

//routes
app.use("/api/auth",authRoutes)

app.get("/",(req, res)=>{
     res.send("Server has been started")
})

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Mongodb database is connected")
    app.listen(process.env.PORT , ()=>{
    console.log(`Server runs at port ${process.env.PORT}`)
})
}).catch((error)=>{
    console.error(error)
})


