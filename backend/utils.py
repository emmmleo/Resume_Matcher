from pdfminer.high_level import extract_text
import io
import sys

def parse_pdf(file_stream):
    try:
        # Read the file stream into BytesIO to ensure compatibility
        file_stream.seek(0)
        file_content = file_stream.read()
        pdf_file = io.BytesIO(file_content)
        
        text = extract_text(pdf_file)
        return text
    except Exception as e:
        print(f"Error parsing PDF: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc(file=sys.stderr)
        return None
