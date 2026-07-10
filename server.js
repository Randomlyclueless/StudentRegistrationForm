const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function(req, res) {
    res.send("Server is working");
});

app.post("/students", function(req, res) {
    const student = req.body;

    console.log(student);

    res.send("Student received");
});

app.listen(3000, function() {
    console.log("Server running on port 3000");
});