const Hotel = require('./../models/hotel')



exports.createHotel = async (req, res) => {
    try {
        const hotel = Hotel(req.body);
        const newhotel = await hotel.save()
        const hotels = await Hotel.find()
            .where('city').equals('Chennai')
            .where('ratings').equals(4.2)
        // const hotel = await Hotel.create(req.body);
        res.status(201).json({
            status: 'success',
            data: {
                hotel: hotel
            }

        })

    } catch (error) {
        res.status(500).json({
            status: 'Fail',
            message: 'Failed to create a Document'
        })
    }
};



exports.getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find();
        res.status(200).json({
            status: 'success',
            count: hotels.length,
            data: [
                hotels
            ]
        })
    } catch (error) {
        res.status(500).json({
            status: 'Fail',
            message: 'Failed to load the data'
        })
    }
};



//Get localhost:3000/api/v1/hotels
exports.getHotelById = async (req, res) => {
    try {
        const id = req.params.id;
        const hotel = await Hotel.findById(id);
        res.status(200).json({
            status: 'success',
            data: {
                hotel: hotel
            }
        });
    }
    catch (error) {
        res.status(500).json({
            status: 'fail',
            meaasge: "failed to load the data"
        })
    }
};


exports.updateHotel = async (req, res) => {
    try {
        const id = req.params.id;
        const hotel = await Hotel.updateOne({ _id: id }, req.body, {});
        res.status(200).json({
            status: 'success',
            data: {
                hotel: hotel
            }
        })
    }
    catch (error) {
        res.status(500).json({
            status: 'fail',
            message: 'Failed to update the hotel'
        });
    }
};

exports.deleteHotel = async (req, res) => {
    try {
        const id = req.params.id;
        const hotel = await Hotel.findByIdAndDelete(id);
        res.status(204).json({
            status: 'success',
            data: null
        })
    }
    catch (error) {
        res.status(500).json({
            status: 'fail',
            message: 'Failed to delete the hotel'
        })
    }
};


