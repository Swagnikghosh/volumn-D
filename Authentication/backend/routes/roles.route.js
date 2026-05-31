import express from "express"
import { verifyToken } from "../middleware/verifyToken.js"
import { roleCreatecontroller, roleDeletecontroller, roleGetcontroller } from "../controller/role.controller.js"
import { checkPermissions } from "../middleware/checkPermission.js"

const router = express.Router();

router.post("/create", verifyToken, checkPermissions('roles', 'CREATE'), roleCreatecontroller);

router.get("/", verifyToken, checkPermissions('roles', 'READ'), roleGetcontroller);

router.delete("/:id", verifyToken, checkPermissions('roles', 'DELETE'), roleDeletecontroller);

export default router