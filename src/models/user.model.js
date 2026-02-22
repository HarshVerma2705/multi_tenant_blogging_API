const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    password_hash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["ADMIN", "MEMBER"],
      required: true
    },
    tenant_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tenant",
      required: true
    }
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: false }
  }
);


userSchema.index({ email: 1, tenant_id: 1 }, { unique: true });

module.exports = mongoose.model("User", userSchema);
