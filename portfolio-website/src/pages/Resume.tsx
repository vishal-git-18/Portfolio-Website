// Drop your resume PDF at public/resume/Vishal Ravishankar.pdf (replace the file to update it).
// #view=FitH makes the PDF fit the container width; the viewer scrolls inside the container if it's taller.
const RESUME_PATH = "/resume/Vishal%20Ravishankar.pdf#view=FitH";

export default function Resume() {
  return (
    <div className="flex-1 flex justify-center px-4 md:px-20 py-6 bg-background">
      <div className="w-full max-w-4xl h-[calc(100vh-8rem)] min-h-[500px] overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-lg">
        <iframe src={RESUME_PATH} title="Resume" className="w-full h-full" />
      </div>
    </div>
  );
}
