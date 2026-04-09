const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


app.use(express.json());

mongoose.connect("mongodb+srv://ar334060_db_user:yrfUyTdW8Q4tto2N@cluster0.nvyz6v4.mongodb.net/?appName=Cluster0")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


app.listen(3000, () => {
    console.log("Server running on port 3000");
});