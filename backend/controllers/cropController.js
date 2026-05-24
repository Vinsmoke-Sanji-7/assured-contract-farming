const Crop = require("../models/Crop");

// ADD CROP
const addCrop = async (req, res) => {
  try {
    const { cropName, quantity, price, location } = req.body;

    const crop = await Crop.create({
      cropName,
      quantity,
      price,
      location,
      farmer: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Crop Added Successfully",
      crop,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// GET ALL CROPS
const getCrops = async (req, res) => {
  try {
    const crops = await Crop.find().populate(
      "farmer",
      "name email"
    );

    res.status(200).json({
      success: true,
      crops,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  addCrop,
  getCrops,
};