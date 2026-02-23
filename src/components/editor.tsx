"use client";

import { useState } from "react";
import { Sparkles, Copy, Download, Loader2, Wand2, FileText } from "lucide-react";
import { generateLetter } from "@/app/actions";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt();

export function Editor() {
    const [resume, setResume] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedLetter, setGeneratedLetter] = useState("");

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!resume || !jobDescription) return;

        setIsGenerating(true);
        setGeneratedLetter("");

        try {
            const result = await generateLetter(resume, jobDescription);
            setGeneratedLetter(result || "Failed to generate letter. Please try again.");
        } catch (error) {
            console.error("Generation error:", error);
            setGeneratedLetter("An error occurred during generation.");
        } finally {
            setIsGenerating(false);
        }
    };

    const mdContent = md.render(generatedLetter || "_Your AI-generated cover letter will appear here..._");

    return (
        <div className="flex h-full">
            {/* Left Pane - Input */}
            <div className="w-1/2 border-r border-white/5 flex flex-col p-8 bg-[#0a0a0a]">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Wand2 className="w-6 h-6 text-purple-400" />
                        Input Details
                    </h2>
                    <p className="text-sm text-white/40 mt-1">Provide your resume and the job description to get started.</p>
                </div>

                <form onSubmit={handleGenerate} className="flex-1 flex flex-col gap-6 min-h-0">
                    <div className="flex-1 flex flex-col min-h-0">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 px-1">Your Resume</label>
                        <textarea
                            value={resume}
                            onChange={(e) => setResume(e.target.value)}
                            placeholder="Paste your resume text here..."
                            className="flex-1 w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none font-mono"
                        />
                    </div>

                    <div className="flex-1 flex flex-col min-h-0">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 px-1">Job Description</label>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste the job description here..."
                            className="flex-1 w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none font-mono"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isGenerating || !resume || !jobDescription}
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-bold text-lg shadow-xl shadow-purple-500/10 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" />
                                Crafting Your Letter...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-6 h-6" />
                                Generate Magical Letter
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Right Pane - Output */}
            <div className="w-1/2 flex flex-col p-8 bg-[#0d0d0d] relative">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Preview</h2>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigator.clipboard.writeText(generatedLetter)}
                            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white/60 hover:text-white"
                            title="Copy to clipboard"
                        >
                            <Copy className="w-5 h-5" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white/60 hover:text-white" title="Download as PDF">
                            <Download className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 prose prose-invert max-w-none prose-sm">
                    <div dangerouslySetInnerHTML={{ __html: mdContent }} />
                </div>

                {!generatedLetter && !isGenerating && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center opacity-10">
                            <FileText className="w-32 h-32 mx-auto mb-4" />
                            <p className="text-2xl font-bold">No Letter Generated</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
