const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const connectionRequestModel = require("../models/connectionRequest");

requestRouter.post(
  "/request/send/:status/:userId",
  userAuth,
  async (req, res) => {
    try {
      const sender = req.user._id;
      const receiver = req.params.userId;
      const status = req.params.status;

      const connectReq = new connectionRequestModel({
        sender,
        receiver,
        status,
      });

      const data = await connectReq.save();

      res.json({
        message: "connection request sended successfully",
        data,
      });
    } catch (err) {
      res.status(400).send("request failed:" + err.message);
    }
  },
);

module.exports = requestRouter;
