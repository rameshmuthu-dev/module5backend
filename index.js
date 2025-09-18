const express = require("express");
const app = express();
const dbconnectDB = require("./config/db");
const cors = require("cors");
const userRouter = require("./routes/UserRoutes");
const TaskRouter = require("./routes/TaskRoutes");


const port = process.env.PORT || 8080;

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// dbconnectDB
dbconnectDB();

//Routes
app.use("/user",userRouter);
app.use("/tasks",TaskRouter)


app.get("/", (req, res) => {
    res.send("API WORKING")
})

app.listen(port, () => {
    console.log(`server running on ${port}`)
})



