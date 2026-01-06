
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const PUBLIC_DIR = path.join(__dirname, '../public');
const QUALITY = 80;

// Helper to get recursive files
function getFiles(dir) {
    const subdirs = fs.readdirSync(dir);
    const files = subdirs.map((subdir) => {
        const res = path.resolve(dir, subdir);
        return fs.statSync(res).isDirectory() ? getFiles(res) : res;
    });
    return files.flat();
}

async function convertImages() {
    console.log('🚀 Starting image conversion to WebP...');

    try {
        const files = getFiles(PUBLIC_DIR);
        const imageFiles = files.filter(file =>
            /\.(png|jpg|jpeg)$/i.test(file) && !file.endsWith('.webp')
        );

        if (imageFiles.length === 0) {
            console.log('No PNG or JPG images found to convert.');
            return;
        }

        console.log(`Found ${imageFiles.length} images. Processing...`);

        let convertedCount = 0;

        for (const file of imageFiles) {
            const ext = path.extname(file);
            const newFile = file.replace(ext, '.webp');

            // Skip if webp already exists (optional, remove check to overwrite)
            if (fs.existsSync(newFile)) {
                // console.log(`Skipping ${path.basename(file)} (WebP exists)`);
                // continue;
            }

            await sharp(file)
                .webp({ quality: QUALITY })
                .toFile(newFile);

            console.log(`✅ Converted: ${path.basename(file)} -> ${path.basename(newFile)}`);
            convertedCount++;
        }

        console.log(`\n🎉 Done! Converted ${convertedCount} images to WebP.`);
        console.log('👉 Next Step: Update your code to reference .webp extensions instead of .png/.jpg');

    } catch (error) {
        if (error.code === 'MODULE_NOT_FOUND') {
            console.error('\n❌ Error: "sharp" library is missing.');
            console.error('👉 Please run: npm install sharp\n');
        } else {
            console.error('An error occurred:', error);
        }
    }
}

convertImages();
