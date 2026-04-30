const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/web_akanksha")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
  secret: "akanksha_secret_key",
  resave: false,
  saveUninitialized: false,
}));

app.use(passport.initialize());
app.use(passport.session());

// Make current user available in all views
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.get("/", (req, res) => {
  res.render("home");
});

app.use("/", authRoutes);
app.use("/products", productRoutes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
