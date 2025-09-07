#!/usr/bin/env python3
from PIL import Image

def create_better_favicon():
    # Open the transparent logo
    img = Image.open('public/logo_transparent.png')
    
    # Create multiple sizes for the favicon
    sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
    favicon_images = []
    
    for size in sizes:
        resized = img.resize(size, Image.Resampling.LANCZOS)
        favicon_images.append(resized)
    
    # Save as ICO with multiple sizes
    favicon_images[0].save('public/favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    
    print('Created larger favicon.ico with multiple sizes')

if __name__ == "__main__":
    create_better_favicon()