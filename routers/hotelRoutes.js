const express = require("express");

const hotelsController = require("../controllers/hotelsController");

const hotelRouter = express.Router();

hotelRouter
    .route("/")
    .get(hotelsController.getAllHotels)
    .post(hotelsController.createHotel);

hotelRouter
    .route("/:id")
    .get(hotelsController.getHotelById)
    .patch(hotelsController.updateHotel)
    .delete(hotelsController.deleteHotel);

module.exports = hotelRouter;
