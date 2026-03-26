const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "You need to fill the user name"],
  },
  email: {
    type: String,
    required: [true, "You need to fill the email to process further"],
  },
  password: {
    type: String,
    required: [true, "You need to fill the password to process further"],
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
