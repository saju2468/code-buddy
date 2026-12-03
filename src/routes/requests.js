const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const connectionRequestModel = require("../models/connectionRequest");
const User = require("../models/user");

requestRouter.post(
  "/request/send/:status/:userId",
  userAuth,
  async (req, res) => {
    try {
      const senderId = req.user._id;
      const receiverId = req.params.userId;
      const status = req.params.status;

      const allowedStatus = ["ignored", "interested"];

      if (!allowedStatus.includes(status)) {
        return res.status(404).json({
          message: "invalid status code : " + " " + status,
        });
      }

      const existingConnectionRequest = await connectionRequestModel.findOne({
        $or: [
          { senderId, receiverId },
          { senderId: receiverId, receiverId: senderId },
        ],
      });

      if (existingConnectionRequest) {
        return res
          .status(400)
          .send({ message: "Connection Request Already Exists !!" });
      }

      const receiver = await User.findById(receiverId);

      if (!receiver) {
        return res.status(404).send({ message: "User not found !!" });
      }

      const connectReq = new connectionRequestModel({
        senderId,
        receiverId,
        status,
      });

      const data = await connectReq.save();

      res.json({
        message:
          req.user.firstName +
          " sended connection request to " +
          receiver.firstName,
        data,
      });
    } catch (err) {
      res.status(404).send("request failed:" + err.message);
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const loggedInuser = req.user;

      const { status, requestId } = req.params;

      const allowedStatus = ["accepted", "rejected"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).send("status not allowed");
      }

      const connectionReq = await connectionRequestModel.findOne({
        _id: requestId,
        status: "interested",
        receiverId: loggedInuser._id,
      });

      if (!connectionReq) {
        return res.status(400).json({
          message: "connection request not found !",
        });
      }

      connectionReq.status = status;

      const data = await connectionReq.save();

      res.json({
        message: "connection Request " + status,
        data,
      });
    } catch (err) {
      res.status(400).send("showing error" + err.message);
    }
  },
);

module.exports = requestRouter;
