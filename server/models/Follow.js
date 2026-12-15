// CampusVibe · supplied model (Week 6). Read it: the unique index stops anyone following twice.
const mongoose = require("mongoose");

const followSchema = new mongoose.Schema({
  followerId: { type: String, ref: "User", required: true },    // who follows
  followingId: { type: String, ref: "User", required: true }    // whom they follow
}, { timestamps: true });

followSchema.index({ followerId: 1, followingId: 1 }, { unique: true });

module.exports = mongoose.model("Follow", followSchema);
