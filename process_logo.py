#!/usr/bin/env python3
from PIL import Image
import numpy as np

def remove_white_background(input_path, output_path):
    """
    Remove white background from an image and make it transparent
    """
    # Open the image
    img = Image.open(input_path)
    
    # Convert to RGBA if not already
    if img.mode != 'RGBA':
        img = img.convert('RGBA')
    
    # Convert to numpy array for easier processing
    data = np.array(img)
    
    # Create a mask for white/light pixels
    # We'll consider pixels with high RGB values (close to white) as background
    # Adjust the threshold as needed (255 = pure white, lower values = light gray)
    threshold = 240  # Adjust this value to fine-tune what's considered "white"
    
    # Create mask where white/light pixels are True
    white_mask = (data[:, :, 0] > threshold) & (data[:, :, 1] > threshold) & (data[:, :, 2] > threshold)
    
    # Set alpha channel to 0 (transparent) for white pixels
    data[white_mask, 3] = 0
    
    # Convert back to PIL Image
    img_processed = Image.fromarray(data, 'RGBA')
    
    # Save as PNG to preserve transparency
    img_processed.save(output_path, 'PNG')
    print(f"Processed image saved as {output_path}")
    
    # Also create different sizes for favicon
    sizes = [(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (180, 180)]
    
    for size in sizes:
        resized = img_processed.resize(size, Image.Resampling.LANCZOS)
        size_name = f"logo_{size[0]}x{size[1]}.png"
        resized.save(f"public/{size_name}", 'PNG')
        print(f"Created {size_name}")

if __name__ == "__main__":
    # Process the logo
    remove_white_background("public/logo.jpeg", "public/logo_transparent.png")
    
    # Create favicon.ico from the transparent version
    img = Image.open("public/logo_transparent.png")
    # Resize to 32x32 for favicon
    favicon = img.resize((32, 32), Image.Resampling.LANCZOS)
    favicon.save("public/favicon.ico", format='ICO', sizes=[(32, 32)])
    print("Created favicon.ico")
