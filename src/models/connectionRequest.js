const mongoose = require("mongoose");

const connectionRequestchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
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

const connectionRequestModel = new mongoose.model(
  "connectionrequest",
  connectionRequestchema,
);

module.exports = connectionRequestModel;
