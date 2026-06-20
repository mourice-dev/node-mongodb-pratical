/** @format */

const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const dns = require("dns");
const Product = require("./Models/product");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

app = express();

app.use(morgan("dev"));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extend: true }));

const DBURL =
  "mongodb+srv://nshutikope_db_user:maurice1234@cluster0.js5ufxz.mongodb.net/stock?retryWrites=true&w=majority";

mongoose
  .connect(DBURL)
  .then((result) => console.log("database connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
   Product.find()
    .sort({ createdAt: -1 })
    .then((result) => {
      console.log(result);
      res.render("index", { products: result });
    })
    .catch((err) => console.log(err));
});
app.get("/add", (req, res) => {
  res.render("create");
});
app.post("/add", (req, res) => {
  const item = req.body;
  const product = new Product(item );
  console.log(item);
  console.log(product);
    product
      .save()
      .then((result) => {
        console.log("inserted");
        res.render("index");
      })
      .catch((err) => console.log(err));
});
app.listen(3000);
