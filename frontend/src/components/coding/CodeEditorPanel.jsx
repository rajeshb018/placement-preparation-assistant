import { Select } from "../ui/Input";

const LANGUAGES = ["JavaScript", "Python", "Java", "C++", "C", "Go"];

export default function CodeEditorPanel({ code, setCode, language, setLanguage }) {
  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-surface-raised">
        <span className="text-xs font-mono text-ink2">solution</span>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="!py-1 !px-2 text-xs w-auto"
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </Select>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        placeholder="Write your solution here…"
        className="w-full h-72 bg-ink text-white font-mono text-sm p-4 outline-none resize-y leading-relaxed"
      />
    </div>
  );
}
