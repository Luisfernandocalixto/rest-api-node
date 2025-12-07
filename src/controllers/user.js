const User = require('../models/user.js');
const Car = require('../models/cars.js');
module.exports = {

    index: async (req, res, next) => {
        try {
            const users = await User.find({});
            res.status(200).json(users);

        } catch (error) {
            res.status(500).json("Error show users");

        }
    },

    newUser: async (req, res, next) => {
        try {
            const newUser = new User(req.body);
            const user = await newUser.save();
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json("Error adding users");

        }
    },

    getUser: async (req, res, next) => {
        try {
            const { userId } = req.params;
            const user = await User.findById(userId);
            res.status(200).json(user);

        } catch (error) {
            res.status(500).json("Error show user");

        }
    },

    replaceUser: async (req, res, next) => {
        try {
            const { userId } = req.params;
            const newUser = req.body;
            await User.findByIdAndUpdate(userId, newUser);
            res.status(200).json({ success: true });

        } catch (error) {
            res.status(500).json("Error replace user");

        }
    },

    updateUser: async (req, res, next) => {
        try {
            const { userId } = req.params;
            const newUser = req.body;
            await User.findByIdAndUpdate(userId, newUser);
            res.status(200).json({ success: true });

        } catch (error) {
            res.status(500).json("Error update user");

        }
    },

    deleteUser: async (req, res, next) => {
        try {

            const { userId } = req.params;
            await User.findByIdAndDelete(userId);
            res.status(200).json({ success: true });
        } catch (error) {
            res.status(500).json("Error delete user");

        }
    },

    getUsersCars: async (req, res, next) => {
        try {
            const { userId } = req.params;
            const user = await User.findById(userId).populate('cars');
            res.status(200).json(user);

        } catch (error) {
            res.status(500).json("Error show user and cars");

        }
    },

    newUserCar: async (req, res, next) => {
        try {
            const { userId } = req.params;
            const newCar = new Car(req.body);
            const user = await User.findById(userId);
            newCar.seller = user;
            await newCar.save();
            user.cars.push(newCar);
            await user.save();
            res.status(200).json(user);

        } catch (error) {
            console.log(error);

            res.status(500).json('Error server,Error saved card');

        }
    },


};
