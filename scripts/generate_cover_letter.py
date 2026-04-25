import sys
import base64
from docx import Document
from docx.shared import Pt

def generate_docx(base64_content, output_path):
    try:
        content = base64.b64decode(base64_content).decode('utf-8')
    except Exception as e:
        print(f"Error decoding base64: {e}")
        sys.exit(1)
        
    doc = Document()
    
    # Set default font to Calibri 11pt
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    
    # Remove extra spacing between lines/paragraphs
    paragraph_format = style.paragraph_format
    paragraph_format.space_before = Pt(0)
    paragraph_format.space_after = Pt(0)
    paragraph_format.line_spacing = 1.0
    
    # Add paragraphs
    for line in content.split('\n'):
        doc.add_paragraph(line)
            
    doc.save(output_path)
    print(f"Successfully generated: {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python generate_cover_letter.py <base64_content> <output_path>")
        sys.exit(1)
        
    generate_docx(sys.argv[1], sys.argv[2])
