const mongoose = require("mongoose");

const HouseSchema = new mongoose.Schema({

    area: Number,

    bedrooms: Number,

    bathrooms: Number,

    location: String,

    predictedPrice: String

});

module.exports = mongoose.model("House", HouseSchema);