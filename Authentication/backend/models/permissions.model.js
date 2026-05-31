import mongoose from "mongoose"


const permissionSchema = new mongoose.Schema({
  resource: {
    type: String,
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ["CREATE", "READ", "UPDATE", "DELETE"]
  }
})

export const Permissions = mongoose.model('Permissions', permissionSchema);