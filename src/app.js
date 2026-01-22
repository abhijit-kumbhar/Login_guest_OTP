const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", require("./routes/auth.route"));

// Global error handler
app.use(require("./middlewares/error.middleware"));

module.exports = app;
