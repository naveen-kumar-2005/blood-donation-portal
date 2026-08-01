import mongoose from "mongoose";
import Donor from "../../models/Donor.js";

export const updateDonor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid donor id",
      });
    }

    const donor = await Donor.findById(id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: "Donor not found",
      });
    }

    if (donor.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this donor profile",
      });
    }

    const allowedFields = [
      "fullName",
      "age",
      "gender",
      "bloodGroup",
      "phone",
      "city",
      "state",
      "address",
      "lastDonationDate",
      "available",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        donor[field] = req.body[field];
      }
    });

    const updatedDonor = await donor.save();

    return res.status(200).json({
      success: true,
      message: "Donor profile updated successfully",
      data: updatedDonor,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        error: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while updating donor profile",
      error: error.message,
    });
  }
};
