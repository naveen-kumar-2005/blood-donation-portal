import mongoose from "mongoose";
import Donor from "../../models/Donor.js";

export const getSingleDonor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid donor id",
      });
    }

    const donor = await Donor.findById(id).populate("userId", "name email");

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: "Donor not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Donor fetched successfully",
      data: donor,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching donor",
      error: error.message,
    });
  }
};
