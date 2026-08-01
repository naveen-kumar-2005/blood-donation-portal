import Donor from "../../models/Donor.js";

export const getAllDonors = async (req, res) => {
  try {
    const {
      bloodGroup,
      city,
      state,
      available,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = { $regex: city, $options: "i" };
    if (state) filter.state = { $regex: state, $options: "i" };
    if (available !== undefined) filter.available = available === "true";

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNumber - 1) * limitNumber;

    const [donors, totalDonors] = await Promise.all([
      Donor.find(filter)
        .populate("userId", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber),
      Donor.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Donors fetched successfully",
      count: donors.length,
      total: totalDonors,
      page: pageNumber,
      totalPages: Math.ceil(totalDonors / limitNumber),
      data: donors,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching donors",
      error: error.message,
    });
  }
};
