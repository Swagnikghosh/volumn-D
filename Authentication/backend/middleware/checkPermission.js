import { User } from "../models/user.model.js"

export const checkPermissions = (resource, action) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.userId).populate({
        path: "roles",
        populate: {
          path: "permissions",
        },
      });


      if (!user) return resource.status(400).json({ success: false, message: " user not found" });

      if (user.roles.some((role) => role.name === "admin")) {
        return next();
      }


      const hasPermission = user.roles.some((role) =>
        role.permissions.some(
          (permission) =>
            permission.resource === resource && permission.action === action
        )
      );
      if (!hasPermission) return res.status(403).json({ success: false, message: "Access denied" });

      next();

    } catch (error) {
      console.log(error);
      return res.status(403).json({ success: false, message: error.message });
    }
  }
}