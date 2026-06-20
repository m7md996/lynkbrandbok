import os
import json
import zipfile

# Ensure public/downloads directory exists
os.makedirs("public/downloads", exist_ok=True)

# Define color tokens JSON
color_tokens = {
  "brand": "LYNK",
  "version": "1.0",
  "palette": [
    {
      "name": "Lynk Lime",
      "hex": "#C6F542",
      "oklch": "oklch(0.91 0.23 125)",
      "usage": "Primary accent, action points, active states, key visual elements."
    },
    {
      "name": "Void Black",
      "hex": "#0A0A0A",
      "oklch": "oklch(0.145 0 0)",
      "usage": "Primary background, dominant layout base."
    },
    {
      "name": "Carbon",
      "hex": "#1C1C1C",
      "oklch": "oklch(0.185 0 0)",
      "usage": "Secondary background, UI card surfaces."
    },
    {
      "name": "Graphite",
      "hex": "#2B2B2B",
      "oklch": "oklch(0.225 0 0)",
      "usage": "Structural lines, dividers, secondary surfaces."
    },
    {
      "name": "Ash",
      "hex": "#A1A1A1",
      "oklch": "oklch(0.65 0 0)",
      "usage": "Muted text, labels, placeholder states."
    },
    {
      "name": "Paper White",
      "hex": "#F7F7F7",
      "oklch": "oklch(0.97 0 0)",
      "usage": "Primary typography, headers, icons."
    }
  ],
  "rules": {
    "ratio": "70% Void Black / Carbon, 25% Ash / Paper White, 5% Lynk Lime",
    "accessibility": "Lime on black meets AAA standard. Never use lime on white."
  }
}

# Define email signature HTML
email_signature = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>LYNK Email Signature</title>
</head>
<body style="margin:0; padding:20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0A0A0A; color: #F7F7F7;">
  <div style="max-width: 500px; padding: 24px; border: 1px solid #2B2B2B; border-radius: 16px; background-color: #1C1C1C; margin: 0 auto;">
    <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
      <tr>
        <td style="vertical-align: top; width: 64px; padding-right: 16px;">
          <div style="width: 48px; height: 48px; background-color: rgba(198, 245, 66, 0.15); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
            <svg viewBox="0 0 64 64" fill="none" style="width: 32px; height: 32px; color: #C6F542; display: block;" xmlns="http://www.w3.org/2000/svg">
              <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                <path d="M15 15 L32 34" />
                <path d="M32 34 L51 13" />
                <path d="M51 13 L41 13 M51 13 L51 23" />
                <path d="M32 34 L32 51" />
              </g>
              <circle cx="32" cy="34" r="5.5" fill="currentColor" />
            </svg>
          </div>
        </td>
        <td style="vertical-align: top;">
          <h1 style="margin: 0; font-size: 18px; font-weight: bold; color: #F7F7F7; letter-spacing: -0.5px;">Sara Idris</h1>
          <p style="margin: 2px 0 12px 0; font-size: 13px; color: #C6F542; font-family: monospace; text-transform: uppercase; letter-spacing: 1px;">Network Operations</p>
          
          <table cellpadding="0" cellspacing="0" border="0" style="font-size: 12px; color: #A1A1A1; line-height: 1.6;">
            <tr>
              <td style="padding-right: 8px; color: #C6F542;">M</td>
              <td>+1 (555) 382-9012</td>
            </tr>
            <tr>
              <td style="padding-right: 8px; color: #C6F542;">E</td>
              <td><a href="mailto:sara.idris@lynk.delivery" style="color: #A1A1A1; text-decoration: none;">sara.idris@lynk.delivery</a></td>
            </tr>
            <tr>
              <td style="padding-right: 8px; color: #C6F542;">W</td>
              <td><a href="https://lynk.delivery" style="color: #C6F542; text-decoration: none; font-weight: bold;">lynk.delivery</a></td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <div style="margin-top: 16px; border-top: 1px solid #2B2B2B; padding-top: 12px; font-size: 10px; color: #A1A1A1; font-family: monospace; text-transform: uppercase; letter-spacing: 2px;">
      LYNK • LINK THE LAST MILE
    </div>
  </div>
</body>
</html>
"""

# Define SVGs
def get_mark_svg(color):
    return f"""<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g stroke="{color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M15 15 L32 34" />
    <path d="M32 34 L51 13" />
    <path d="M51 13 L41 13 M51 13 L51 23" />
    <path d="M32 34 L32 51" />
  </g>
  <circle cx="32" cy="34" r="5.5" fill="{color}" />
</svg>"""

def get_logo_svg(mark_color, text_color):
    return f"""<svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(0, 0)">
    <g stroke="{mark_color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M15 15 L32 34" />
      <path d="M32 34 L51 13" />
      <path d="M51 13 L41 13 M51 13 L51 23" />
      <path d="M32 34 L32 51" />
    </g>
    <circle cx="32" cy="34" r="5.5" fill="{mark_color}" />
  </g>
  <text x="74" y="42" font-family="'Space Grotesk', 'Arial', sans-serif" font-size="26" font-weight="900" letter-spacing="-1" fill="{text_color}">LYNK<tspan fill="{mark_color}" font-size="16" dy="-10">®</tspan></text>
</svg>"""

# Define stationery templates PDF contents (minimal valid PDF structure)
pdf_content = b"""%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.275 841.89] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 400 >>
stream
BT
/F1 24 Tf
50 750 Td
(LYNK Stationery Templates Spec) Tj
/F1 12 Tf
0 -40 Td
(1. Business Cards: 85mm x 55mm, Void Black background, Lime logo.) Tj
0 -20 Td
(   Fonts: Space Grotesk Bold (18pt) for name, DM Sans Regular (9pt) for role.) Tj
0 -30 Td
(2. Letterhead: A4 (210mm x 297mm), 20mm margins, header left-aligned.) Tj
0 -20 Td
(   Includes primary logo lockup in top-left, page number in footer.) Tj
0 -30 Td
(3. Packaging Label: 100mm x 150mm, Lynk Lime background, bold Void Black text.) Tj
0 -20 Td
(   Oversized route details, large tracking QR code box.) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000242 00000 n 
0000000693 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
779
%%EOF
"""

# Write standalone files
with open("public/downloads/lynk-color-tokens.json", "w") as f:
    json.dump(color_tokens, f, indent=2)

with open("public/downloads/lynk-email-signatures.html", "w") as f:
    f.write(email_signature)

with open("public/downloads/lynk-stationery-templates.pdf", "wb") as f:
    f.write(pdf_content)

# Write Logo Pack Zip
with zipfile.ZipFile("public/downloads/lynk-logo-pack.zip", "w") as zipf:
    zipf.writestr("lynk-mark-lime.svg", get_mark_svg("#C6F542"))
    zipf.writestr("lynk-mark-white.svg", get_mark_svg("#F7F7F7"))
    zipf.writestr("lynk-mark-black.svg", get_mark_svg("#0A0A0A"))
    zipf.writestr("lynk-logo-lime-white.svg", get_logo_svg("#C6F542", "#F7F7F7"))
    zipf.writestr("lynk-logo-lime-black.svg", get_logo_svg("#C6F542", "#0A0A0A"))
    zipf.writestr("lynk-logo-white.svg", get_logo_svg("#F7F7F7", "#F7F7F7"))
    zipf.writestr("lynk-logo-black.svg", get_logo_svg("#0A0A0A", "#0A0A0A"))
    zipf.writestr("README.md", """# LYNK Logo Pack
This package contains the official vector files for the LYNK brand.

## Files:
- `lynk-mark-lime.svg`: Core logomark in primary LYNK Lime.
- `lynk-mark-white.svg`: Inverted logomark for dark backgrounds.
- `lynk-mark-black.svg`: Inverted logomark for light backgrounds.
- `lynk-logo-lime-white.svg`: Standard dark-mode signature logo (Lime mark, white text).
- `lynk-logo-lime-black.svg`: Standard light-mode signature logo (Lime mark, black text).
- `lynk-logo-white.svg`: Full white logo.
- `lynk-logo-black.svg`: Full black logo.

Please refer to the logo rules in the guidelines for clearance and sizing specifications.
""")

# Write Font Files Zip
with zipfile.ZipFile("public/downloads/lynk-font-files.zip", "w") as zipf:
    zipf.writestr("README.md", """# LYNK Font Files
To ensure standard rendering and ease of maintenance, LYNK uses Google Fonts.
Please download the official font files using the links below:

1. Space Grotesk (Primary Display/Headlines):
   https://fonts.google.com/specimen/Space+Grotesk

2. DM Sans (Body / Secondary text):
   https://fonts.google.com/specimen/DM+Sans

3. JetBrains Mono (Technical / Code / Labels):
   https://fonts.google.com/specimen/JetBrains+Mono

## Usage guidelines:
- Space Grotesk: Bold (700) is reserved for prominent titles and H1 headers.
- DM Sans: Regular (400) for standard readability, Medium (500) or Bold (700) for subheaders.
- JetBrains Mono: Bold (700) or Regular (400) for labels, order numbers, and stats.
""")

# Write Full Brand Kit Zip
with zipfile.ZipFile("public/downloads/lynk-brand-kit.zip", "w") as zipf:
    zipf.writestr("README.md", """# LYNK Brand Kit
This archive contains all primary brand guidelines, color definitions, logos, and stationery guidelines for LYNK delivery.

## Contents:
- `/logos/`: Vector logo variations (SVG format).
- `/colors/`: JSON color token palette definition.
- `/fonts/`: Guide to installing LYNK brand typography.
- `/signatures/`: LYNK HTML email signature template.
- `/stationery/`: Print stationery layout guidelines.
""")
    # Add logos
    zipf.writestr("logos/lynk-mark-lime.svg", get_mark_svg("#C6F542"))
    zipf.writestr("logos/lynk-mark-white.svg", get_mark_svg("#F7F7F7"))
    zipf.writestr("logos/lynk-mark-black.svg", get_mark_svg("#0A0A0A"))
    zipf.writestr("logos/lynk-logo-lime-white.svg", get_logo_svg("#C6F542", "#F7F7F7"))
    zipf.writestr("logos/lynk-logo-lime-black.svg", get_logo_svg("#C6F542", "#0A0A0A"))
    zipf.writestr("logos/lynk-logo-white.svg", get_logo_svg("#F7F7F7", "#F7F7F7"))
    zipf.writestr("logos/lynk-logo-black.svg", get_logo_svg("#0A0A0A", "#0A0A0A"))
    
    # Add colors
    zipf.writestr("colors/lynk-color-tokens.json", json.dumps(color_tokens, indent=2))
    
    # Add fonts readme
    zipf.writestr("fonts/README.md", """# LYNK Fonts Guide
Use these links to download and install fonts:
- Space Grotesk: https://fonts.google.com/specimen/Space+Grotesk
- DM Sans: https://fonts.google.com/specimen/DM+Sans
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono
""")
    
    # Add signatures
    zipf.writestr("signatures/lynk-email-signature.html", email_signature)
    
    # Add stationery PDF
    zipf.writestr("stationery/lynk-stationery-templates.pdf", pdf_content)

print("All assets generated successfully!")
