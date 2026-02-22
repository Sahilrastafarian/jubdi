import os
from PIL import Image, ImageFile
ImageFile.LOAD_TRUNCATED_IMAGES = True

# Local directories
INPUT_DIR = "../raw_photos"
OUTPUT_DIR = "../dist_photos" # Clean folder to upload to R2
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Optimized widths for R2 hosting
SIZES = {"desktop": 1200, "tablet": 800, "mobile": 400}

def process_images():
    for filename in os.listdir(INPUT_DIR):
        if filename.lower().endswith((".png", ".jpg", ".jpeg")):
            file_path = os.path.join(INPUT_DIR, filename)
            
            with Image.open(file_path) as img:
                # Fix orientation based on EXIF before stripping it
                try:
                    from PIL import ImageOps
                    img = ImageOps.exif_transpose(img)
                except:
                    pass

                base_name = os.path.splitext(filename)[0].lower().replace(" ", "-")
                
                for label, width in SIZES.items():
                    current_width = min(width, img.size[0])
                    w_percent = (current_width / float(img.size[0]))
                    h_size = int((float(img.size[1]) * float(w_percent)))
                    
                    resized = img.resize((current_width, h_size), Image.Resampling.LANCZOS)
                    
                    # Save to dist folder, stripping all metadata
                    output_path = f"{OUTPUT_DIR}/{base_name}-{label}.webp"
                    resized.save(output_path, "WEBP", quality=85, exif=b"")
                    
                    print(f"✅ Prepared for R2: {base_name}-{label}.webp")

if __name__ == "__main__":
    process_images()