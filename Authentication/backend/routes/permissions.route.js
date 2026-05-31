import express from "express"
import { verifyToken } from "../middleware/verifyToken.js"
import { permissionCreatecontroller, permissionGetcontroller, permissionDeletecontroller } from "../controller/permission.controller.js"

const router = express.Router();

router.post("/create", permissionCreatecontroller);

router.get("/all-permissions", permissionGetcontroller);

router.delete("/delete/:id", permissionDeletecontroller);

export default router