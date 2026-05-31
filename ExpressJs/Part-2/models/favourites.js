const mongoose = require("mongoose")


const favouriteSchema = mongoose.Schema({
  id: { type: String, required: true }
})


module.exports = mongoose.model("favourites", favouriteSchema)

