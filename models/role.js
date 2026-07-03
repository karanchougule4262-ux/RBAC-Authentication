const mongoose = require("mongoose");

const userRoleSchema = new mongoose.Schema(
  {
    roleName: {
      type: String,
      required: [true, "Role name is required"],
      unique: true,
      trim: true,
      lowercase: true,       // store as "admin", not "Admin"
      enum: ["admin", "hr", "employee", "manager"], // optional: restrict values
    },

    permissions: [          
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",  
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    strict: true,
    collection: "UserRoles",
  }
);

const UserRole = mongoose.model("UserRole", userRoleSchema);

module.exports = UserRole;