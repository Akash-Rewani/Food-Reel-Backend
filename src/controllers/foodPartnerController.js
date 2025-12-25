import foodPartnerSchema from "../models/foodPartnerSchema.js";
import foodSchema from "../models/foodSchema.js";

export const getFoodPartnerById = async (req, res) => {
    try {
        const foodPartnerId = req.params.id;

        const foodPartner = await foodPartnerSchema.findById(foodPartnerId);
        const foodItemsByFoodPartner = await foodSchema.find({ foodPartner: foodPartnerId })

        if (!foodPartner) {
            return res.status(404).json({
                success: false,
                message: "Food partner not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Food partner retrieved successfully",
            foodPartner: {
                ...foodPartner.toObject(),
                foodItems: foodItemsByFoodPartner,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



