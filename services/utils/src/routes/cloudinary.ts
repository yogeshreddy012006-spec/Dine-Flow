import express from "express";
import cloudinary from "cloudinary";

const router = express.Router();

router.post("/upload", async (req, res) => {
    try {
        const { buffer } = req.body;

        console.log("Uploading to Cloudinary...");

        const cloud = await cloudinary.v2.uploader.upload(buffer);

        console.log("Upload Success:", cloud.secure_url);

        res.json({
            url: cloud.secure_url,
        });

    } catch (error: any) {
        console.log("========== CLOUDINARY ERROR ==========");
        console.log(error);
        console.log("======================================");

        res.status(500).json({
            message: error.message,
        });
    }
});

export default router;