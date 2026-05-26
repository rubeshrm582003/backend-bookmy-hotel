const mongoose = require('mongoose');

const hotelSchema = mongoose.Schema({
    id: {
        type: Number,
        unique: true,
        required: true
    },

    name: {
        type: String,
        required: [true, 'Hotel name is required'],
        trim: true,
        minlength: [3, 'Hotel name must contain at least 3 characters'],
        maxlength: [100, 'Hotel name cannot exceed 100 characters']
    },

    city: {
        type: String,
        required: [true, 'City is required'],
        trim: true
    },

    type: {
        type: String,
        required: [true, 'Hotel type is required'],
        trim: true
    },

    address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true
    },

    distance: {
        type: Number,
        required: [true, 'Distance is required'],
        min: [0, 'Distance cannot be negative']
    },

    ratings: {
        type: Number,
        required: [true, 'Ratings are required'],
        min: [0, 'Ratings cannot be less than 0'],
        max: [5, 'Ratings cannot be greater than 5'],
        default: 0
    },

    category: {
        type: [String],
        required: [true, 'Category is required']
    },

    images: {
        type: [String],
        required: [true, 'Images are required']
    },

    rooms: {
        type: [String],
        required: [true, 'Rooms are required']
    },

    cheapestPrice: {
        type: Number,
        required: [true, 'Cheapest price is required'],
        min: [0, 'Price cannot be negative']
    },

    feature: {
        type: Boolean,
        default: false
    },

    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [20, 'Description must contain at least 20 characters']
    }

}, {
    timestamps: true
});

const Hotel = mongoose.model('Hotel', hotelSchema);

module.exports = Hotel;
