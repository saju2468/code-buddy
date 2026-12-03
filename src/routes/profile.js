const express = require("express");
const profileRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const { validateProfileEditData } = require("../utils/validation");

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(500).send("Error = " + err.message);
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateProfileEditData(req)) {
      throw new Error("invalid edit request");
    }
    const LoggedInUser = req.user;

    Object.keys(req.body).forEach((key) => (LoggedInUser[key] = req.body[key]));

    await LoggedInUser.save();

    res.json({
      message: `${LoggedInUser.firstName}, your profile updated successfully!`,
      data: LoggedInUser,
    });
  } catch (err) {
    res.status(400).send("Errors in edit:" + err.message);
  }
});

module.exports = profileRouter;
