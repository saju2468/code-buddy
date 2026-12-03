const mongoose = require("mongoose");

const connectionRequestchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      ennum: {
        values: ["ignored", "interested", "accepted", "rejected"],
        message: `{values} is incorrect value`,
      },
    },
  },
  { timestamps: true },
);

connectionRequestchema.pre("save", function () {
  const connectionRequest = this;

  if (connectionRequest.senderId.equals(connectionRequest.receiverId)) {
    throw new Error("Cannot send the connection request to yourself !!");
  }
});

connectionRequestchema.index({
  senderId: 1,
  receiverId: 1,
});

const connectionRequestModel = new mongoose.model(
  "connectionrequest",
  connectionRequestchema,
);

module.exports = connectionRequestModel;
