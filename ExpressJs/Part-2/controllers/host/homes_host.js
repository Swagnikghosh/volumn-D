
const Home = require("../../models/home")
const getAddHome = (req, res, next) => {
  console.log("in get add home")
  res.render('host/addHome', { pageTitle: 'Add home', editing: false, isLoggedIn: req.isLoggedIn, user: req.session.user })

}
const postAddHome = (req, res, next) => {
  const { houseName, location, price, rating } = req.body;
  console.log(req.file)
  console.log(req.body)
  if (!req.file) {
    console.log("No image provided");
    res.redirect("/host/add-home");
  }
  const homeImage = `/uploads/${req.file.filename}`
  const home = new Home({ houseName, price, location, homeImage, rating });
  home.save().then(() => {
    console.log("Home saved succesfully");
  })
  res.render('host/homeadded', { pageTitle: 'Home added', type: 'add', isLoggedIn: req.isLoggedIn, user: req.session.user })

}
const editHomePost = (req, res, next) => {
  const { id, houseName, price, location, rating } = req.body;
  Home.findById(id).then((home) => {
    home.houseName = houseName
    home.price = price
    home.location = location
    home.rating = rating
    if (req.file) {
      home.homeImage = `/uploads/${req.file.filename}`;
    }
    home.save().then(() => {
      console.log("Home saved succesfully");
      res.render('host/homeadded', { pageTitle: 'home updated', type: 'edit', isLoggedIn: req.isLoggedIn, user: req.session.user });
    }).catch((err) => {
      console.log("Error while saving home", err);
    })
  }).catch((err) => {
    console.log("Home not foung", err);
  })

}
const getHomes = (req, res, next) => {
  Home.find().then(registeredHomes => {
    res.render('host/hostHomeList', { homes: registeredHomes, pageTitle: 'My Homes', isLoggedIn: req.isLoggedIn, user: req.session.user })
  });

  // console.log("home is ", homes)

  //res.sendFile(path.join(rootDir,'views','home.html'))
}
const editHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true'
  console.log("EDIT ROUTE HIT:", req.params.homeId);
  Home.findById(homeId).then(home => {
    if (!home) {
      console.log("Home not found");
      return res.redirect('/host/hostHomeList');

    }
    res.render('host/addHome', { editing: editing, home: home, isLoggedIn: req.isLoggedIn, user: req.session.user });

  })

}
const deleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log('Came to delete ', homeId);
  Home.findByIdAndDelete(homeId).then(() => {
    res.redirect("/host/myhomes");
  }).catch(error => {
    console.log('Error while deleting ', error);
  })
};
exports.getAddHome = getAddHome
exports.postAddHome = postAddHome
exports.getHomes = getHomes
exports.editHome = editHome
exports.editHomePost = editHomePost
exports.deleteHome = deleteHome

