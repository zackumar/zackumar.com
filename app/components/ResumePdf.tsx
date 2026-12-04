import { Document, Page, pdfjs } from 'react-pdf';

// pdf.js needs browser APIs, so this module is only ever loaded on the client
// (see the lazy import in routes/resume.tsx).
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const options = {
  standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/standard_fonts/`,
  cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjs.version}/cmaps/`,
};

export default function ResumePdf({
  file,
  width,
}: {
  file: string;
  width: number;
}) {
  return (
    <Document options={options} file={file} className="mx-auto w-fit">
      <Page
        pageNumber={1}
        renderAnnotationLayer={false}
        renderTextLayer={true}
        width={width}
      />
    </Document>
  );
}
