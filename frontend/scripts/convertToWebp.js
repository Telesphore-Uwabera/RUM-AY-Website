import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories to process
const directories = [
  path.join(__dirname, '../public'),
  path.join(__dirname, '../src/assets')
];

// Image extensions to convert
const imageExtensions = ['.jpg', '.jpeg', '.JPG', '.JPEG', '.png', '.PNG'];

async function convertToWebP(inputPath, outputPath) {
  try {
    await sharp(inputPath)
      .webp({ quality: 85 })
      .toFile(outputPath);
    console.log(`✅ Converted: ${path.basename(inputPath)} → ${path.basename(outputPath)}`);
    return true;
  } catch (error) {
    console.error(`❌ Error converting ${inputPath}:`, error.message);
    return false;
  }
}

async function processDirectory(dir) {
  if (!fs.existsSync(dir)) {
    console.log(`⚠️  Directory not found: ${dir}`);
    return;
  }

  const files = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(dir, file.name);

    if (file.isDirectory()) {
      // Skip node_modules and other special directories
      if (!['node_modules', '.git', 'dist', 'build'].includes(file.name)) {
        await processDirectory(fullPath);
      }
    } else if (file.isFile()) {
      const ext = path.extname(file.name);
      if (imageExtensions.includes(ext)) {
        const baseName = path.basename(file.name, ext);
        const webpPath = path.join(dir, `${baseName}.webp`);
        
        // Only convert if WebP doesn't already exist
        if (!fs.existsSync(webpPath)) {
          await convertToWebP(fullPath, webpPath);
        } else {
          console.log(`⏭️  Skipped (WebP exists): ${file.name}`);
        }
      }
    }
  }
}

async function main() {
  console.log('🔄 Starting image conversion to WebP...\n');
  
  for (const dir of directories) {
    console.log(`\n📁 Processing directory: ${dir}`);
    await processDirectory(dir);
  }
  
  console.log('\n✨ Conversion complete!');
}

main().catch(console.error);
