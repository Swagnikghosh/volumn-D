
const Home = require("../../models/home")
const Favourites = require("../../models/favourites")
const mongoose = require("mongoose");
const User = require("../../models/users")

const getHomes = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render('store/home-list', { homes: registeredHomes, pageTitle: "All Homes", isLoggedIn: req.isLoggedIn, user: req.session.user })
  })

}

const getFavourites = async (req, res, next) => {
  const userId = new mongoose.Types.ObjectId(req.session.user._id);
  const user = await User.findById(userId).populate('favourites');

  res.render("store/favourite-list", {
    homes: user.favourites,
    pageTitle: "My favourites",
    isLoggedIn: req.isLoggedIn,
    user: req.session.user
  })
  // console.log("home is ", homes)

  //res.sendFile(path.join(rootDir,'views','home.html'))
}
const postFavourites = async (req, res, next) => {
  const userId = new mongoose.Types.ObjectId(req.session.user._id);
  const id = req.params.homeid;
  const user = await User.findById(userId);
  if (!user.favourites.includes(id)) {
    user.favourites.push(id);
    await user.save();
  }
  res.redirect('/user/');

}
const getBookings = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render('store/bookings', { homes: registeredHomes, pageTitle: "Get Bookings", isLoggedIn: req.isLoggedIn, user: req.session.user })
  })
  // console.log("home is ", homes)

  //res.sendFile(path.join(rootDir,'views','home.html'))
}
const deleteFavourites = async (req, res, next) => {
  const userId = new mongoose.Types.ObjectId(req.session.user._id);
  let homeId = req.params.homeid;
  const user = await User.findById(userId);
  user.favourites.pull(homeId); // removes matching element
  await user.save();
  res.redirect("/user/")

}

const viewHotel = async (req, res, next) => {
  const hotelId = req.params.homeid;
  const hotel = await Home.findById(hotelId);
  res.render("store/viewhotel", { pageTitle: "View Hotel", home: hotel, isLoggedIn: req.session.isLoggedIn, user: req.session.user })


}
exports.getBookings = getBookings
exports.getFavourites = getFavourites
exports.getHomes = getHomes
exports.getFavourites = getFavourites
exports.postFavourites = postFavourites
exports.deleteFavourites = deleteFavourites
exports.viewHotel = viewHotel
//exports.homes = homes
