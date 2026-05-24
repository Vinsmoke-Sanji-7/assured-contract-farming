const Contract = require("../models/Contract");

// CREATE CONTRACT
const createContract = async (req, res) => {
  try {
    const {
      cropName,
      quantity,
      price,
      duration,
    } = req.body;

    const contract = await Contract.create({
      cropName,
      quantity,
      price,
      duration,
      buyer: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Contract Created Successfully",
      contract,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// GET ALL CONTRACTS
const getContracts = async (req, res) => {
  try {
    const contracts = await Contract.find()
      .populate("buyer", "name email")
      .populate("farmer", "name email");

    res.status(200).json({
      success: true,
      contracts,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ACCEPT CONTRACT
const acceptContract = async (req, res) => {
  try {
    const contract = await Contract.findById(
      req.params.id
    );

    if (!contract) {
      return res.status(404).json({
        success: false,
        message: "Contract Not Found",
      });
    }

    contract.status = "accepted";

    contract.farmer = req.user.id;

    await contract.save();

    res.status(200).json({
      success: true,
      message: "Contract Accepted",
      contract,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// REJECT CONTRACT
const rejectContract = async (req, res) => {
  try {
    const contract = await Contract.findById(
      req.params.id
    );

    if (!contract) {
      return res.status(404).json({
        success: false,
        message: "Contract Not Found",
      });
    }

    contract.status = "rejected";

    await contract.save();

    res.status(200).json({
      success: true,
      message: "Contract Rejected",
      contract,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteContract = async (req, res) => {
  try {
    const contract = await Contract.findByIdAndDelete(
      req.params.id
    );

    if (!contract) {
      return res.status(404).json({
        message: "Contract not found",
      });
    }

    res.status(200).json({
      message: "Contract deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete contract",
    });
  }
};

module.exports = {
  createContract,
  getContracts,
  acceptContract,
  rejectContract,
  deleteContract,
};

