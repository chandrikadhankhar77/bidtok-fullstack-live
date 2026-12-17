const cloudinary = require('cloudinary').v2;

// Neon PostgreSQL + Render Environment Variables के साथ Cloudinary कनेक्शन
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

async function uploadMedia(filePath) {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'bidtok-listings',
    resource_type: 'auto' // फ़ोटो और वीडियो दोनों अपने आप सपोर्ट करेगा
  });
  return result.secure_url;
}

module.exports = { uploadMedia };
