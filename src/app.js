const express = require("express");
const connectDB = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

//database connection

connectDB()
  .then(() => {
    console.log("db connected successfully");
    app.listen(3000, () => {
      console.log("hello successfully server started");
    });
  })
  .catch((err) => {
    console.log("db connection failed");
  });
