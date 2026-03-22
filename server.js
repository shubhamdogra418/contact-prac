const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorHandler");
const cookieParser = require("cookie-parser");

dotenv.config(); // loads .env file so process.env.PORT works

connectDB();

const app = express(); // creates your Express application

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

//we can write apis here also but thats a bad sign
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
