import mongoose from "mongoose"
import { Permissions } from "./permissions.model.js"
import { User } from "./user.model.js"
const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  permissions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Permissions",
    }
  ]
  ,
  users: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ],
  createdAt: {
    type: Date,
    Default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

export const Role = mongoose.model('Role', roleSchema);