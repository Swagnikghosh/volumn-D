import { Permissions } from "../models/permissions.model.js"

export const permissionCreatecontroller = async (req, res) => {
  try {
    const { resource, action } = req.body;

    if (!resource || !action) {
      return res.status(400).json({ success: false, message: "Resource and Action is required" })
    }

    const exixtingPermission = await Permissions.findOne({ resource, action });
    if (exixtingPermission) return res.status(400).json({ success: false, message: "Permission already exixt" });

    const permission = new Permissions({
      resource, action
    })
    await permission.save();
    return res.status(201).json({ success: true, message: "Permission created successfully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}

export const permissionGetcontroller = async (req, res) => {
  try {
    const permissions = await Permissions.find();
    return res.status(200).json({
      success: true,
      permissions,
      message: "Permissions fetched successpullyy"
    })
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}

export const permissionDeletecontroller = async (req, res) => {
  try {
    const { id } = req.params;
    const permission = await Permissions.findByIdAndDelete(id);
    if (!permission) {
      return res.status(404).json({
        status: true,
        message: "Permisssion not found"
      })
    }
    return res.status(200).json({
      success: true,
      message: "Permissions deleted successfullyy"
    })
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}