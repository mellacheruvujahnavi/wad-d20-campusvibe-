// CampusVibe · supplied model (Week 6). Read it: the unique index stops anyone reporting a post twice.
const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  _id: String,                                                    // "r1"
  postId: { type: String, ref: "Post", required: true },
  reporterId: { type: String, ref: "User", required: true },
  status: { type: String, enum: ["OPEN", "KEPT", "HIDDEN"], default: "OPEN" }
}, { timestamps: true });

reportSchema.index({ postId: 1, reporterId: 1 }, { unique: true });

module.exports = mongoose.model("Report", reportSchema);
