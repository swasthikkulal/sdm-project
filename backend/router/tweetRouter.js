import express from "express";
import {
  createTweet,
  getTweets,
  updateTweet,
  deleteTweet,
} from "../controller/tweetController.js";

const router = express.Router();

router.post("/tweets", createTweet);
router.get("/tweets", getTweets);
router.put("/tweets/:id", updateTweet);
router.delete("/tweets/:id", deleteTweet);

export default router;
