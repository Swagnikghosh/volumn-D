const mongoose = require("mongoose");
const favourites = require('./favourites')

const homeSchema = mongoose.Schema({
  houseName: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  rating: { type: Number, required: true },
  homeImage: { type: String },
});

homeSchema.pre('findByIdAndDelete', async function (next) {
  const homeId = this.getQuery()._id;
  console.log(homeId);
  await favourites.deleteMany({ id: homeId });
  next();
})
module.exports = mongoose.model('Home', homeSchema)