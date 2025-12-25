// import foodSchema from "../models/foodSchema.js"
// import { v4 as uuid } from 'uuid'
// import { uploadFile } from "../services/storageService.js";


// export const createFood = async (req, res) => {
//     const fileUploadResult = await storageService.uploadFile(req.file.buffer, `${uuid()}.mp4`)

//     const foodItem = await foodSchema.create({
//         name: req.body.name,
//         description: req.body.description,
//         video: fileUploadResult.url,
//         foodPartner: req.foodPartner._id
//     })

//     res.status(201).json({
//         message: "Food created successfully",
//         food: foodItem
//     })

// }





import saveSchema from '../models/saveSchema.js'
import foodSchema from "../models/foodSchema.js";
import { v4 as uuid } from "uuid";
import { uploadFile } from "../services/storageService.js";
import likeSchema from '../models/likeSchema.js'

export const createFood = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Video file is required",
            });
        }

        const fileUploadResult = await uploadFile(
            req.file.buffer,
            `${uuid()}.mp4`
        );

        const foodItem = await foodSchema.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id,
        });

        res.status(201).json({
            success: true,
            message: "Food created successfully",
            food: foodItem,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


export const getFoodItems = async (req, res) => {
    const foodItems = await foodSchema.find({})
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    })
}



export const likeFood = async (req, res) => {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeSchema.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likeSchema.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodSchema.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likeSchema.create({
        user: user._id,
        food: foodId
    })

    await foodSchema.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}



export const saveFood = async (req, res) => {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveSchema.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveSchema.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodSchema.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveSchema.create({
        user: user._id,
        food: foodId
    })

    await foodSchema.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

export const getSaveFood = async (req, res) => {

    const user = req.user;

    const savedFoods = await saveSchema.find({ user: user._id }).populate('food');

    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({ message: "No saved foods found" });
    }

    res.status(200).json({
        message: "Saved foods retrieved successfully",
        savedFoods
    });

}

