import Tweet from "../model/tweetModel.js";

// CREATE TWEET
export const createTweet = async (req, res) => {
  const { text, imageUrl } = req.body;
  const newTweet = await Tweet.create({ text, imageUrl });
  res.json({ success: true, message: "Tweet created", data: newTweet });
};

// GET ALL TWEETS
export const getTweets = async (req, res) => {
  const tweets = await Tweet.find();
  res.json({ success: true, message: "Tweets fetched", data: tweets });
};

// UPDATE TWEET
export const updateTweet = async (req, res) => {
  const { text } = req.body;
  const updatedTweet = await Tweet.findByIdAndUpdate(
    req.params.id,
    { text },
    { new: true }
  );
  res.json({ success: true, message: "Tweet updated", data: updatedTweet });
};

// DELETE TWEET
export const deleteTweet = async (req, res) => {
  await Tweet.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Tweet deleted" });
};
