require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const House = require("./models/House");

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("✅ MongoDB Connected Successfully");

})

.catch((err) => {

    console.log("❌ MongoDB Error");

    console.log(err.message);

});

app.get("/", (req, res) => {

    res.send("Backend Running");

});

app.post("/predict", async (req, res) => {

    try {

        const house = new House({

            area: req.body.area,

            bedrooms: req.body.bedrooms,

            bathrooms: req.body.bathrooms,

            location: req.body.location,

            predictedPrice: "₹87 Lakhs"

        });

        await house.save();

        res.json({

            price: "₹87 Lakhs"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});

app.listen(process.env.PORT, () => {

    console.log(`Server Running on Port ${process.env.PORT}`);

});