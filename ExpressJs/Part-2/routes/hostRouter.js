const express = require('express')
const path = require('path')
const hostRouter = express.Router()

const rootDir = require("../utils/pathUtil")
const homesController = require("../controllers/host/homes_host")
hostRouter.get("/add-home/:homeId", homesController.editHome);
hostRouter.get("/add-home", homesController.getAddHome)
hostRouter.post("/add-home", homesController.postAddHome)
hostRouter.post("/edit-home", homesController.editHomePost);
hostRouter.get('/myhomes', homesController.getHomes)



hostRouter.get("/delete-home/:homeId", homesController.deleteHome);

exports.hostRouter = hostRouter
