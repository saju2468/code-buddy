const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");

const { userAuth } = require("./middlewares/auth");

// const validator = require("validator");

app.use(express.json());
app.use(cookieParser());

//create user

app.post("/signup", async (req, res) => {
  try {
    //data validation

    validateSignUpData(req);

    //password encryption

    const { firstName, lastName, emailId, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    console.log(passwordHash);

    //creating new instance of the model

    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    await user.save();
    res.send("user added succesfully...");
  } catch (err) {
    res.status(400).send("error sending to the user:" + err.message);
  }
});

//login

app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    const user = await User.findOne({ emailId, emailId });

    if (!user) {
      throw new Error("user not exist");
    }

    const isPasswordValid = await user.validatePassword(password);

    if (isPasswordValid) {
      const token = await user.getJWT();
      console.log(token);

      res.cookie("token", token, { httpOnly: true });

      res.send("login succesfully..");
    } else {
      throw new Error("password not matching ...  ");
    }
  } catch (err) {
    res.status(500).send("login issue :" + err.message);
  }
});

//profile

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(500).send("Error = " + err.message);
  }
});

//get all users

app.get("/users", async (req, res) => {
  try {
    const users = await User.findOne({ emailId: req.body.emailId });

    if (users.length === 0) {
      res.status(401).send("user not found");
    } else {
      res.send(users);
    }
  } catch (err) {
    res.status(500).send("something went wrong :" + err.message);
  }
});

//send connection request

app.post("/sendConnectionRequest", userAuth, async (req, res) => {
  const user = req.user;
  console.log("hello how are you !!!");

  res.send(user.firstName + "  " + "send the connection request");
});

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
