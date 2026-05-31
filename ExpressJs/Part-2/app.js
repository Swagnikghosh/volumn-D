const express = require('express')
const path = require('path')
const session = require('express-session')
const MongoDBStore = require('connect-mongodb-session')(session)
const { hostRouter } = require('./routes/hostRouter')
const userRouter = require('./routes/userRouter')
const { authRouter } = require("./routes/authRouter")
const rootDir = require("./utils/pathUtil")
const errors = require("./controllers/errors")
//const {mongoConnect} = require('./utils/databaseUtil')
const { default: mongoose } = require('mongoose')
const multer = require("multer")
const app = express()

app.set('view engine', 'ejs');
app.set('views', 'views')

const DB_PATH = "mongodb+srv://root:root@database.ewhiy72.mongodb.net/airbnb?appName=Database"
const store = new MongoDBStore({
    uri: DB_PATH,
    collection: 'sessions'
})
app.use("/", (req, res, next) => {
    console.log(req.url, req.method)
    next()
})

const randomString = (len) => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let result = "";
    for (let i = 0; i < len; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, randomString(10) + '-' + file.originalname);
    },

});
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/png') {
        cb(null, true);
    }
    else {
        cb(null, false);
    }
}
const multerOptions = {
    storage, fileFilter
}

app.use("/uploads", express.static(path.join(rootDir, 'uploads')))
app.use(express.static(path.join(rootDir, 'public')))
app.use(express.urlencoded())
app.use(multer(multerOptions).single('homeImage'))
app.use(session({
    secret: "Knowledge gate Ai with complete coding",
    resave: false,
    saveUninitialized: false,
    store: store
}));
app.use((req, res, next) => {
    req.isLoggedIn = req.session.isLoggedIn;
    console.log("Cookie checked middleware", req.get('cookie'));
    next();
})
app.use("/user", userRouter);
app.use("/host", (req, res, next) => {
    if (req.isLoggedIn) {
        next();
    }
    else {
        res.redirect("/login");
    }
});
app.use("/host", hostRouter);
app.use(authRouter);
app.use(errors.pageNotFound)
const PORT = 3000



mongoose.connect(DB_PATH).then(() => {
    console.log("connected to mongo");
    app.listen(PORT, () => {
        console.log(`Server running on PORT:${PORT}`);
    })

}).catch(err => {
    console.log("Error while connecting to mongo", err);
})