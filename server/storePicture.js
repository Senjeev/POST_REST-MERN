import { v2 as cloudinary } from "cloudinary";

const failure = (status, message) => Object.assign(new Error(message), { status });

// Uploads a picture to Cloudinary and returns its public address
export const storePicture = async (file) => {
  if (!file) return undefined;
  try {
    // Cloudinary reads CLOUDINARY_URL on import, before dotenv has loaded .env
    cloudinary.config(true);
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "postrest", resource_type: "image", timeout: 60000 },
          (error, uploaded) => (error ? reject(error) : resolve(uploaded))
        )
        .end(file.buffer);
    });
    return result.secure_url;
  } catch (err) {
    console.error(`Picture upload failed: ${err.message}`);
    if (err.http_code === 400)
      throw failure(400, "This file could not be read as a picture");
    throw failure(502, "Could not save the picture. Please try again later");
  }
};
