"use client";

import { useState } from "react";

export default function WorkoutGeneratorPage() {
  const [goals, setGoals] = useState("");
  const [equipment, setEquipment] = useState("");
  const [experience, setExperience] = useState("intermediate");
  const [duration, setDuration] = useState("12");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goals, equipment, experience, duration }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(0, 70%, 55%)" }}>
            Workout Generator & Periodization Planner
          </h1>
          <p className="text-gray-400 text-lg">
            Build a structured, progressive training plan tailored to your goals and equipment.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Fitness Goals</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
              rows={3}
              placeholder="e.g., Build muscle and lose body fat, prepare for a powerlifting competition..."
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Available Equipment</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
              rows={2}
              placeholder="e.g., Full gym (barbells, dumbbells, cables, machines), home gym (pull-up bar, resistance bands)..."
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Training Experience</label>
              <select
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                <option value="beginner">Beginner (0–1 years)</option>
                <option value="intermediate">Intermediate (1–3 years)</option>
                <option value="advanced">Advanced (3–5 years)</option>
                <option value="elite">Elite (5+ years)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Plan Duration (weeks)</label>
              <select
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="4">4 weeks</option>
                <option value="8">8 weeks</option>
                <option value="12">12 weeks</option>
                <option value="16">16 weeks</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(0, 70%, 55%)" }}
          >
            {loading ? "Generating Plan..." : "Generate Periodized Workout Plan"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Output */}
        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your Periodized Plan</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="mt-8 text-center text-gray-600 text-xs">
          This tool provides general fitness guidance. Consult a certified personal trainer or physician before starting any new program.
        </p>
      </div>
    </div>
  );
}
