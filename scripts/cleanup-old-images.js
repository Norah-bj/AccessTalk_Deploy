
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');

function getFiles(dir) {
    const subdirs = fs.readdirSync(dir);
    const files = subdirs.map((subdir) => {
        const res = path.resolve(dir, subdir);
        return fs.statSync(res).isDirectory() ? getFiles(res) : res;
    });
    return files.flat();
}

async function cleanupImages() {
    console.log('🧹 Starting cleanup of old PNG/JPG images...');

    const files = getFiles(PUBLIC_DIR);
    const imageFiles = files.filter(file => /\.(png|jpg|jpeg)$/i.test(file));

    let deletedCount = 0;
    let skippedCount = 0;

    for (const file of imageFiles) {
        const ext = path.extname(file);
        const webpFile = file.replace(ext, '.webp');

        if (fs.existsSync(webpFile)) {
            fs.unlinkSync(file);
            console.log(`🗑️ Deleted: ${path.basename(file)} (WebP exists)`);
            deletedCount++;
        } else {
            console.log(`⚠️ Skipped: ${path.basename(file)} (No WebP found)`);
            skippedCount++;
        }
    }

    console.log(`\n🎉 Cleanup complete!`);
    console.log(`Total deleted: ${deletedCount}`);
    console.log(`Total preserved: ${skippedCount}`);
}

cleanupImages();
