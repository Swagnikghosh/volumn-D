const { check, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs")
const User = require("../models/users")
const getLogin = (req, res) => {
  res.render("login", { isLoggedIn: false, errors: [], oldInput: {} });
};
const postLogin = async (req, res) => {
  console.log(req.body);
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    console.log("hello")
    return res.status(422).render("login", {
      pageTitle: "Login",
      currentPage: "login",
      isLoggedIn: false,
      errors: ["User does not exist"],
      oldInput: { email }
    })
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(422).render("login", {
      pageTitle: "Login",
      currentPage: "login",
      isLoggedIn: false,
      errors: ["incorrect password"],
      oldInput: { email },
      user: {}
    })
  }
  req.session.isLoggedIn = true;
  req.session.user = {
    _id: user._id.toString(),   // important: string, not ObjectId
    email: user.email,
    userType: user.userType
  };
  req.session.save((err) => {
    if (err) return res.redirect("/login");
    res.redirect(user.userType === "host" ? "/user" : "/user");
  });



}
const postLogout = (req, res) => {
  console.log(req.body);
  req.session.destroy(() => {
    res.redirect("/login");
  })

}
const getSignup = (req, res) => {
  res.render("signup", {
    isLoggedIn: false,
    errors: [],
    oldInput: {},
    user: {}
  });
}
const postSignup = [
  check("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),
  check("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),
  check("email")
    .normalizeEmail()
    .isEmail()
    .withMessage("Enter a valid email"),
  check("password")
    .notEmpty()
    .withMessage("Password is required"),
  check("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Password and confirm password must be same"),
  check("userType")
    .isIn(["user", "host"])
    .withMessage("Select a valid user type"),
  check("termsAccepted")
    .custom((value) => value === "on")
    .withMessage("Please accept terms and conditions"),
  (req, res) => {
    const { firstName, lastName, email, password, userType } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).render("signup", {
        isLoggedIn: false,
        errors: errors.array().map((err) => err.msg),
        oldInput: { firstName, lastName, email, userType },
        user: req.session.user
      });
    }
    bcrypt.hash(password, 12).then((hashedpassword) => {
      const user = new User({ firstName, lastName, email, password: hashedpassword, userType });
      return user.save();
    })
      .then(() => {
        if (userType === "user") {
          res.redirect("/user");
        }
        else {
          res.redirect("/host");
        }

      }).catch(err => {
        console.log("error while saving the user");
        return res.status(422).render("signup", {
          isLoggedIn: false,
          errors: [err.message],
          oldInput: { firstName, lastName, email, userType },
          user: req.session.user
        });
      })

  }
];
exports.getLogin = getLogin
exports.postLogin = postLogin
exports.postLogout = postLogout
exports.getSignup = getSignup
exports.postSignup = postSignup
