import { v2 as cloudinary } from "cloudinary";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

export async function POST() {
    try {
        await requireAdmin();

        if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
            return NextResponse.json({ error: "Cloudinary is not configured." }, { status: 500 });
        }

        const timestamp = Math.floor(Date.now() / 1000);
        const folder = "ra1nningday-portfolio/projects";
        const signature = cloudinary.utils.api_sign_request(
            { folder, timestamp },
            process.env.CLOUDINARY_API_SECRET
        );

        return NextResponse.json({
            apiKey: process.env.CLOUDINARY_API_KEY,
            cloudName: process.env.CLOUDINARY_CLOUD_NAME,
            folder,
            signature,
            timestamp,
        });
    } catch {
        return NextResponse.json({ error: "You are not allowed to upload images." }, { status: 401 });
    }
}
