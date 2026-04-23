const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 In-memory data (no database)
let users = [];
let currentChallenge = {};

// Test route
app.get("/", (req, res) => {
    res.json({ message: "Backend running 🚀" });
});

// Signup
app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: "User already exists" });
    }

    const user = {
        id: Date.now(),
        name,
        email,
        password,
        totalCalories: 0,
        totalDays: 0,
        challengesCompleted: 0
    };

    users.push(user);

    res.json({ message: "User created", user });
});

// Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login success", user });
});

// Get users (demo ke liye)
app.get("/users", (req, res) => {
    res.json(users);
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});