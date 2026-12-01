const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://sajusj777_db_user:z9M3pXxfFffsbkKV@namastenode.fjgva0t.mongodb.net/codebuddy",
  );
};

module.exports = connectDB;
