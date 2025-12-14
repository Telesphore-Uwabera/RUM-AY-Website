import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const assetsDir = join(__dirname, '../src/assets');

// Function to remove white background from an image
async function removeWhiteBackground(inputPath, outputPath) {
  try {
    console.log(`Processing ${inputPath}...`);
    
    // Read the image
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    // Get image data with alpha channel
    const { data, info } = await image
      .ensureAlpha() // Ensure alpha channel exists
      .raw()
      .toBuffer({ resolveWithObject: true });
    
    // Process pixels to make white/light colors transparent
    // Using a more sophisticated approach with tolerance
    const whiteThreshold = 245; // Threshold for pure white (0-255)
    const lightThreshold = 230; // Threshold for light colors
    const pixels = new Uint8ClampedArray(data.length);
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      
      // Calculate average brightness
      const avg = (r + g + b) / 3;
      
      // Check if pixel is white or very light
      const isPureWhite = r > whiteThreshold && g > whiteThreshold && b > whiteThreshold;
      const isLight = avg > lightThreshold;
      
      // Also check if colors are very close to each other (indicating grayscale/white)
      const colorVariance = Math.abs(r - g) + Math.abs(g - b) + Math.abs(b - r);
      const isGrayishWhite = isLight && colorVariance < 30;
      
      if (isPureWhite || isGrayishWhite) {
        // Make white/light pixels transparent
        // Use gradual transparency for smoother edges
        const transparency = isPureWhite ? 0 : Math.max(0, 255 - (avg - lightThreshold) * 10);
        pixels[i] = r;
        pixels[i + 1] = g;
        pixels[i + 2] = b;
        pixels[i + 3] = transparency;
      } else {
        // Keep original pixel
        pixels[i] = r;
        pixels[i + 1] = g;
        pixels[i + 2] = b;
        pixels[i + 3] = a || 255; // Ensure opacity if missing
      }
    }
    
    // Create new image with transparency
    await sharp(pixels, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4
      }
    })
    .png({ 
      compressionLevel: 9,
      quality: 100,
      force: true
    })
    .toFile(outputPath);
    
    console.log(`✅ Saved transparent version to ${outputPath}`);
  } catch (error) {
    console.error(`❌ Error processing ${inputPath}:`, error.message);
    throw error;
  }
}

// Process both images
async function main() {
  try {
    console.log('🎨 Starting background removal process...\n');
    
    // Process Adventurer-Club.png
    const adventurerInput = join(assetsDir, 'Adventurer-Club.png');
    const adventurerOutput = join(assetsDir, 'Adventurer-Club-transparent.png');
    
    if (fs.existsSync(adventurerInput)) {
      await removeWhiteBackground(adventurerInput, adventurerOutput);
      console.log('✅ Adventurer Club image processed\n');
    } else {
      console.log('⚠️  Adventurer-Club.png not found');
    }
    
    // Process Pathfinder-Club.jpg (convert to PNG with transparency)
    const pathfinderInput = join(assetsDir, 'Pathfinder-Club.jpg');
    const pathfinderOutput = join(assetsDir, 'Pathfinder-Club-transparent.png');
    
    if (fs.existsSync(pathfinderInput)) {
      await removeWhiteBackground(pathfinderInput, pathfinderOutput);
      console.log('✅ Pathfinder Club image processed\n');
    } else {
      console.log('⚠️  Pathfinder-Club.jpg not found');
    }
    
    console.log('✨ Background removal complete!');
    console.log('\n📝 Next steps:');
    console.log('1. Review the new transparent images');
    console.log('2. If satisfied, replace the original files');
    console.log('3. Update imports in components to use the new files');
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
}

main();
