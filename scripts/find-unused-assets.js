
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const SRC_DIR = path.join(__dirname, '../src');
const INDEX_HTML = path.join(__dirname, '../index.html');

// Helper to get all files in a directory recursively
function getFiles(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(getFiles(file));
        } else {
            results.push(file);
        }
    });
    return results;
}

function findUnusedAssets() {
    console.log('🔍 Scanning for unused assets...');

    const publicFiles = getFiles(PUBLIC_DIR);
    // Filter for common image/asset types
    const assetFiles = publicFiles.filter(file => /\.(png|jpg|jpeg|webp|svg|gif|ico|webmanifest)$/i.test(file));

    const srcFiles = getFiles(SRC_DIR);
    let allContent = srcFiles.map(file => fs.readFileSync(file, 'utf8')).join('\n');

    if (fs.existsSync(INDEX_HTML)) {
        allContent += fs.readFileSync(INDEX_HTML, 'utf8');
    }

    const unusedFiles = [];

    assetFiles.forEach(assetPath => {
        const filename = path.basename(assetPath);
        // Simple check: does the filename appear in the source code?
        if (!allContent.includes(filename)) {
            unusedFiles.push(filename);
        }
    });

    if (unusedFiles.length === 0) {
        console.log('✅ All assets appear to be used!');
        fs.writeFileSync('unused_assets.log', 'No unused assets found.');
    } else {
        console.log(`⚠️  Found ${unusedFiles.length} potentially unused assets.`);
        const logContent = unusedFiles.join('\n');
        fs.writeFileSync('unused_assets.log', logContent);
        console.log('Results written to unused_assets.log');
    }
}

findUnusedAssets();
