const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔗 Connect to local MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/myDatabase")
  .then(() => console.log("MongoDB connected (local)"))
  .catch(err => console.error(err));

// 📄 Schema
const FormSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const FormModel = mongoose.model("FormData", FormSchema);

// 🏠 Home route with form
app.get("/", (req, res) => {
  res.send(`
    <h1>Submit Form</h1>
    <form action="/submit" method="post">
      <label>Name:</label><br/>
      <input type="text" name="name" required/><br/>
      <label>Email:</label><br/>
      <input type="email" name="email" required/><br/><br/>
      <button type="submit">Submit</button>
    </form>
  `);
});

// 📥 Form submission route
app.post("/submit", async (req, res) => {
  try {
    const data = new FormModel(req.body);
    await data.save();
    // Redirect to success page
    res.redirect("/success");
  } catch (error) {
    res.send(`<h2>Error: ${error.message}</h2><a href="/">Go Back</a>`);
  }
});

// ✅ Success page
app.get("/success", (req, res) => {
  res.send(`
    <h1>Data submitted successfully!</h1>
    <a href="/">Go Back</a>
  `);
});

// 🚀 Start server on all interfaces
app.listen(5000, '0.0.0.0', () => console.log("Server running on http://0.0.0.0:5000"));

