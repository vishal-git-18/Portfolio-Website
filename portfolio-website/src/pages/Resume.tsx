// Drop your resume PDF at public/resume/Vishal Ravishankar.pdf (replace the file to update it).
const RESUME_PATH = "/resume/Vishal%20Ravishankar.pdf";

export default function Resume() {
  return (
    <div className="flex-1 flex flex-col items-center px-8 md:px-20 py-6 bg-background">
      <iframe
        src={RESUME_PATH}
        title="Resume"
        className="w-3/4 flex-1 min-h-[80vh] rounded-2xl border border-foreground/10 bg-card"
      />
    </div>
  );
}
