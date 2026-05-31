
const mongo = require("mongodb")

const mongoClient = mongo.MongoClient;

const mongoUrl = "mongodb+srv://root:root@database.ewhiy72.mongodb.net/?appName=Database";

let _db;

const mongoConnect = (callback) => {
  mongoClient.connect(mongoUrl).then(client => {
    //console.log(client);
    callback(client);
    _db=client.db('airbnb');
  }).catch(err => {
    console.log("Error while connecting to Mongo", err);
  })
}


const getDB=()=>{
  if(!_db){
    throw new Error("Mongo not connected")
  }
  return _db
}

exports.mongoConnect = mongoConnect;
exports.getDB=getDB;
