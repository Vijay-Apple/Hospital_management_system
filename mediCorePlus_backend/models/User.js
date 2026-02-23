const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },

        password: {
            type: String,
            required: true,
        },

        role: {
            type: String,
            enum: ["patient", "doctor", "admin"],
            default: "patient",
        },

        status: {
            type: String,
            enum: ["pending", "approved"],
            default: function () {
                return this.role === "doctor" ? "pending" : "approved";
            },
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
