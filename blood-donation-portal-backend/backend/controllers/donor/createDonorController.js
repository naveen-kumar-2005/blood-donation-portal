import Donor from "../../models/Donor.js";

export const createDonor = async (req, res) => {
  try {
    const {
      fullName,
      age,
      gender,
      bloodGroup,
      phone,
      city,
      state,
      address,
      lastDonationDate,
      available,
    } = req.body;

    if (
      !fullName ||
      !age ||
      !gender ||
      !bloodGroup ||
      !phone ||
      !city ||
      !state ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide fullName, age, gender, bloodGroup, phone, city, state and address",
      });
    }

    const existingDonorProfile = await Donor.findOne({ userId: req.user._id });

    if (existingDonorProfile) {
      return res.status(409).json({
        success: false,
        message: "A donor profile already exists for this user",
      });
    }

    const donor = await Donor.create({
      userId: req.user._id,
      fullName,
      age,
      gender,
      bloodGroup,
      phone,
      city,
      state,
      address,
      lastDonationDate: lastDonationDate || null,
      available: available !== undefined ? available : true,
    });

    return res.status(201).json({
      success: true,
      message: "Donor profile created successfully",
      data: donor,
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
      message: "Server error while creating donor profile",
      error: error.message,
    });
  }
};
