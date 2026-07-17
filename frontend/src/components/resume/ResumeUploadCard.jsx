import { useRef, useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";
import Button from "../ui/Button";
import Input, { Field } from "../ui/Input";

export default function ResumeUploadCard({ onSubmit, isSubmitting, progress }) {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== "application/pdf") {
      alert("Only PDF files are supported.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      alert("File must be under 5MB.");
      return;
    }
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    onSubmit({ file, targetRole });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
          isDragging ? "border-signal bg-signal-soft" : "border-line hover:border-ink2"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {file ? (
          <div className="flex items-center justify-center gap-3">
            <FileText className="w-5 h-5 text-signal" />
            <span className="text-sm text-white font-medium truncate max-w-xs">{file.name}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              className="text-ink2 hover:text-bad"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <UploadCloud className="w-8 h-8 text-ink2 mx-auto mb-3" />
            <p className="text-sm text-white font-medium">Drop your resume PDF here</p>
            <p className="text-xs text-ink2 mt-1">or click to browse — PDF only, up to 5MB</p>
          </>
        )}
      </div>

      <Field label="Target role" htmlFor="targetRole" hint="Used to tailor the keyword match and suggestions">
        <Input
          id="targetRole"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          placeholder="e.g. Software Engineer"
        />
      </Field>

      {isSubmitting && typeof progress === "number" && (
        <div className="h-1.5 rounded-full bg-surface-raised overflow-hidden">
          <div
            className="h-full bg-signal transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <Button type="submit" isLoading={isSubmitting} disabled={!file} className="w-full">
        {isSubmitting ? "Analyzing…" : "Analyze resume"}
      </Button>
    </form>
  );
}
