/** @format */

const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const dns = require("dns");
const Product = require("./Models/product");
const json = require("json");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

app = express();
app.use(express.json());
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
      res.render("index", { products: result });
    })
    .catch((err) => console.log(err));
});

app.get("/add", (req, res) => {
  res.render("create");
});
app.post("/add", (req, res) => {
  const item = req.body;
  const product = new Product(item);
  console.log(item);
  console.log(product);
  product
    .save()
    .then((result) => {
      console.log("inserted");
      res.redirect("/");
    })
    .catch((err) => console.log(err));
});

app.get("/:id", (req, res) => {
  const id = req.params.id;
  Product.findById(id)
    .then((result) => {
      res.render("details", { product: result });
    })
    .catch((err) => console.log(err));
});
app.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  Product.findById(id)
    .then((result) => {
      res.render("edit", { product: result });
    })
    .catch((err) => console.log(err));
});
app.put("/edit/:id", (req, res) => {
  const id = req.params.id;
  const item = req.body;
  Product.findByIdAndUpdate(id, item, { new: true, runValidators: true })
    .then((result) => {
      console.log("updated");
      res.json({ redirect: "/" });
    })
    .catch((err) => console.log(err));
});
app.delete("/:id", (req, res) => {
  const id = req.params.id;
  Product.findByIdAndDelete(id)
    .then((result) => {
      console.log(result);
      console.log("delete");
      res.json({ redirect: "/" });
    })
    .catch((err) => console.log(err));
});
app.listen(3000);
