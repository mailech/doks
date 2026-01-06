const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Docker Mongo URL
const MONGO_URL =
  " mongodb://root:example@mongo:27017/appdb3?authSource=admin";

// 🔹 DEFINE SCHEMA IN SAME FILE
const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    age: Number,
  },
  { timestamps: true }
);

// 🔹 CREATE MODEL IN SAME FILE
const User = mongoose.model("User", userSchema);

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ MongoDB connected");

    // 🚀 INSERT RECORDS VIA CODE
    await seedUsers();
  } catch (err) {
    console.error("❌ MongoDB error:", err);
  }
}

async function seedUsers() {
  const users = [
    { name: "Subhash", email: "subhash@example.com", age: 22 },
    { name: "Rahul", email: "rahul@example.com", age: 24 },
    { name: "Ananya", email: "ananya@example.com", age: 23 },
  ];

  for (const user of users) {
    await User.updateOne(
      { email: user.email },      // prevent duplicates
      { $setOnInsert: user },
      { upsert: true }
    );
  }

  console.log("📦 Records seeded successfully");
}

connectDB();

app.get("/", (req, res) => {
  res.send("Server running & records seeded 🚀");
});

app.get("/greet", (req, res) => {
  res.send("Greetings from Docker-Compose3 server.js");
});

app.get("/h11", (req, res) => {
  res.send("Greetings from Docker-Compose3 server.js");
});

app.listen(2000, () => {
  console.log("🚀 Server running on port 2000");
});
