const express = require("express");
const cors = require("cors");
require("dotenv").config();
const passport = require("./utils/passportSetup");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors({ origin: "*" }));
app.use(passport.initialize());

app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "OAuth JWT Auth Service Running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
