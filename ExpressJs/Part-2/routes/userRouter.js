const express = require('express')
const path = require('path')
const userRouter = express.Router()
const homesController = require("../controllers/user/homes_user")
const { homes } = require('../routes/hostRouter')
const rootDir = require("../utils/pathUtil")


userRouter.get("/", homesController.getHomes)
userRouter.get("/mybookings", homesController.getBookings)
userRouter.get("/favourites/:homeid", homesController.postFavourites)
userRouter.get('/myfavourites', homesController.getFavourites)
userRouter.get("/favouritesdelete/:homeid", homesController.deleteFavourites)
userRouter.get("/viewhotel/:homeid", homesController.viewHotel)
module.exports = userRouter