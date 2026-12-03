const express = require("express");
const { userAuth } = require("../middlewares/auth");
const connectionRequestModel = require("../models/connectionRequest");
const user = require("../models/user");
const userRouter = express.Router();

const USER_SAFE_DATA = "firstName lastName age skills gender";

userRouter.get("/user/requests/received", userAuth, async function (req, res) {
  try {
    const LoggedInUser = req.user;

    const connectionRequests = await connectionRequestModel
      .find({
        receiverId: LoggedInUser._id,
        status: "interested",
      })
      .populate("senderId", "firstName lastName");

    res.json({
      message: "data fetched successfully",
      data: connectionRequests,
    });
  } catch (err) {
    res.status(400).send("Error :" + err.message);
  }
});

userRouter.get("/user/connections", userAuth, async function (req, res) {
  try {
    const LoggedInUser = req.user;

    const connectionRequests = await connectionRequestModel
      .find({
        $or: [
          { senderId: LoggedInUser._id, status: "accepted" },
          { receiverId: LoggedInUser._id, status: "accepted" },
        ],
      })
      .populate("senderId", USER_SAFE_DATA)
      .populate("receiverId", USER_SAFE_DATA);

    const data = connectionRequests.map((row) => {
      if (row.senderId._id.toString() === LoggedInUser._id.toString()) {
        return row.receiverId;
      }
      return row.senderId;
    });

    res.json({ data });
  } catch (err) {
    res.status(400).send("Error :" + err.message);
  }
});

userRouter.get("/feed", userAuth, async function (req, res) {
  try {
    const loggedInuser = req.user;

    const page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    limit = limit > 50 ? 50 : limit;
    const skip = (page - 1) * limit;

    const connectionRequests = await connectionRequestModel
      .find({
        $or: [{ senderId: loggedInuser._id }, { receiverId: loggedInuser._id }],
      })
      .select("senderId receiverId");

    const hideUsersFromFeed = new Set();

    connectionRequests.forEach((req) => {
      hideUsersFromFeed.add(req.senderId.toString());
      hideUsersFromFeed.add(req.receiverId.toString());
    });

    console.log(hideUsersFromFeed);

    const users = await user
      .find({
        $and: [
          { _id: { $nin: Array.from(hideUsersFromFeed) } },
          { _id: { $ne: loggedInuser._id } },
        ],
      })
      .select(USER_SAFE_DATA)
      .skip(skip)
      .limit(limit);

    res.json({ data: users });
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
});

module.exports = userRouter;
