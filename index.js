const express = require("express");
const app = express();

const path = require("path");

let port = 8080;

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "./views"));

app.use(express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
    res.render("index");
});
app.listen(port, (req,res) => {
    console.log(`The app is listening to port ${port}.`);
})
app.get("/packages", (req,res) => {
    res.render("packages");
});

