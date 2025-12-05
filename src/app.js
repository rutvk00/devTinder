const express = require("express");
const PORT = 3000;
const app = express();

app.use("/test" , (req, res) => {
    res.send("Welcome to Testing routes.");
})

app.use("/", (req, res) => {
    res.send("Welcome to express server");
});


app.listen(PORT, () => {
    console.log(`server is listening on ${PORT} port.`);
})