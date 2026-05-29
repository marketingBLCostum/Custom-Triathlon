const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

(async () => {
  try {
    const [, , pdfPathArg, outPathArg] = process.argv;
    if (!pdfPathArg) {
      console.error('Usage: node scripts/extract-text.js <pdfPath> [outPath]');
      process.exit(1);
    }

    const pdfPath = path.resolve(pdfPathArg);
    const outPath = path.resolve(outPathArg || 'data/pdf_text.txt');

    if (!fs.existsSync(pdfPath)) {
      console.error('PDF not found at:', pdfPath);
      process.exit(1);
    }

    const buffer = fs.readFileSync(pdfPath);
    const result = await pdfParse(buffer);

    await fs.promises.mkdir(path.dirname(outPath), { recursive: true });
    await fs.promises.writeFile(outPath, result.text || '', 'utf8');

    console.log('PDF text extracted to:', outPath);
  } catch (err) {
    console.error('Failed to extract PDF text:', err.message);
    process.exit(1);
  }
})();
