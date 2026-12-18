import mongoose from "mongoose";

const tweetSchema = new mongoose.Schema({
  text: String,
  imageUrl: String,
});

export default mongoose.model("Tweet", tweetSchema);
