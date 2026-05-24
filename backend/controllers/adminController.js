const User = require("../models/User");
const Contract = require("../models/Contract");

const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalFarmers = await User.countDocuments({
      role: "farmer",
    });

    const totalBuyers = await User.countDocuments({
      role: "buyer",
    });

    const totalContracts = await Contract.countDocuments();

    res.status(200).json({
      totalUsers,
      totalFarmers,
      totalBuyers,
      totalContracts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin stats",
    });
  }
};

module.exports = {
  getAdminStats,
};