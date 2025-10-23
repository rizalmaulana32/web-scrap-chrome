#!/usr/bin/env python3
"""
Simple script to create placeholder PNG icons for Chrome Extension.
Falls back to creating basic colored PNG files if PIL is not available.
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False
    print("PIL not available, creating simple colored PNGs...")

import os

# Icon sizes required by Chrome Extensions
SIZES = [16, 48, 128]
ICON_COLOR = (79, 70, 229)  # Blue color #4F46E5

def create_simple_icon(size, output_path):
    """Create a simple colored PNG icon"""
    if PIL_AVAILABLE:
        # Create image with PIL
        img = Image.new('RGB', (size, size), ICON_COLOR)
        draw = ImageDraw.Draw(img)

        # Draw a simple document shape
        margin = size // 8
        doc_width = size - (2 * margin)
        doc_height = size - (2 * margin)

        # White rectangle for document
        draw.rectangle(
            [margin, margin, size - margin, size - margin],
            fill=(255, 255, 255),
            outline=ICON_COLOR,
            width=max(1, size // 32)
        )

        # Draw some lines to represent text
        if size >= 32:
            line_margin = margin + size // 16
            line_count = 3 if size >= 48 else 2
            line_spacing = (size - 2 * line_margin) // (line_count + 1)

            for i in range(line_count):
                y = line_margin + (i + 1) * line_spacing
                draw.line(
                    [line_margin + size // 16, y, size - line_margin - size // 16, y],
                    fill=ICON_COLOR,
                    width=max(1, size // 32)
                )

        img.save(output_path)
        print(f"Created {output_path} ({size}x{size})")
    else:
        # Fallback: create simple colored image using bytes
        # This creates a very basic PNG file
        create_colored_png(size, output_path)

def create_colored_png(size, output_path):
    """Create a basic colored PNG without PIL"""
    import struct
    import zlib

    # Create RGB pixel data (blue color)
    pixels = []
    for y in range(size):
        row = [0]  # Filter type
        for x in range(size):
            # Add RGB values
            row.extend(ICON_COLOR)
        pixels.extend(row)

    # Compress pixel data
    pixel_data = bytes(pixels)
    compressed = zlib.compress(pixel_data)

    # PNG signature
    png_data = b'\x89PNG\r\n\x1a\n'

    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)
    png_data += create_chunk(b'IHDR', ihdr_data)

    # IDAT chunk
    png_data += create_chunk(b'IDAT', compressed)

    # IEND chunk
    png_data += create_chunk(b'IEND', b'')

    with open(output_path, 'wb') as f:
        f.write(png_data)
    print(f"Created {output_path} ({size}x{size}) - basic fallback")

def create_chunk(chunk_type, data):
    """Create a PNG chunk"""
    import struct
    import zlib

    length = len(data)
    crc = zlib.crc32(chunk_type + data) & 0xffffffff
    return struct.pack('>I', length) + chunk_type + data + struct.pack('>I', crc)

def main():
    # Get the directory of this script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    icons_dir = os.path.join(script_dir, 'icons')

    # Create icons directory if it doesn't exist
    os.makedirs(icons_dir, exist_ok=True)

    # Create icons for each size
    for size in SIZES:
        output_path = os.path.join(icons_dir, f'icon{size}.png')
        create_simple_icon(size, output_path)

    print("\n✓ All icon files created successfully!")
    print(f"✓ Icons saved to: {icons_dir}")

if __name__ == '__main__':
    main()
