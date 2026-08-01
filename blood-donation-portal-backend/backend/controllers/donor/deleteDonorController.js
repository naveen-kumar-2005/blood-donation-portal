import mongoose from "mongoose";
import Donor from "../../models/Donor.js";

export const deleteDonor = async (req, res) => {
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
        message: "You are not authorized to delete this donor profile",
      });
    }

    await donor.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Donor profile deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while deleting donor profile",
      error: error.message,
    });
  }
};
