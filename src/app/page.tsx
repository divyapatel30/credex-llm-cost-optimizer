
"use client";

import { useEffect, useState } from "react";

type Workload = {
  workloadName: string;
  provider: string;
  model: string | null;
  monthlyRequests: number | null;
  inputTokensPerRequest: number | null;
  outputTokensPerRequest: number | null;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixSharePct: number | null;
  batchEligibleSharePct: number | null;
  inferredFields: string[];
};

const providers = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Groq",
  "Together AI",
  "Other",
];

const taskTypes = [
  "chat",
  "classification/extraction",
  "summarisation",
  "code generation",
  "RAG/Q&A",
  "agentic/multi-step",
];

const qualityOptions = [
  "must stay frontier",
  "good enough is fine",
  "cheapest that works",
];


function getMissingFields(workload: Workload): string[] {
  const missing: string[] = [];

  if (!workload.workloadName.trim()) missing.push("Workload name");
  if (workload.provider === "Other") missing.push("Select a supported provider");
  if (!workload.model?.trim()) missing.push("Current model");

  if (workload.monthlyRequests === null || workload.monthlyRequests <= 0)
    missing.push("Requests per month");

  if (workload.inputTokensPerRequest === null || workload.inputTokensPerRequest < 0)
    missing.push("Average input tokens");

  if (workload.outputTokensPerRequest === null || workload.outputTokensPerRequest < 0)
    missing.push("Average output tokens");

  if (workload.repeatedPrefixSharePct === null ||
      workload.repeatedPrefixSharePct < 0 ||
      workload.repeatedPrefixSharePct > 100)
    missing.push("Repeated input prefix percentage");

  if (workload.batchEligibleSharePct === null ||
      workload.batchEligibleSharePct < 0 ||
      workload.batchEligibleSharePct > 100)
    missing.push("Batch-eligible percentage");

  return missing;
}


export default function Home() {
  const [description, setDescription] = useState("");
  const [workloads, setWorkloads] = useState<Workload[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const incompleteWorkloads = workloads
  .map((workload, index) => ({
    index,
    missing: getMissingFields(workload),
  }))
  .filter((item) => item.missing.length > 0);

  // Restore saved intake when the page loads.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("meterline-intake");

      if (saved) {
        const parsed = JSON.parse(saved);

        // Restore saved form data once when the page loads.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDescription(parsed.description ?? "");

        setWorkloads(parsed.workloads ?? []);
      }
    } catch {
      localStorage.removeItem("meterline-intake");
    }

    setHydrated(true);
  }, []);

  // Keep the intake saved across page reloads.
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(
        "meterline-intake",
        JSON.stringify({ description, workloads })
      );
    }
  }, [description, workloads, hydrated]);

  async function extractWorkloads() {
    setError("");
    setSuccessMessage("");

    if (description.trim().length < 10) {
      setError("Please describe your AI workload in a little more detail.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/parse-workload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Could not extract workloads. Please try again."
        );
      }

      setWorkloads(data.workloads);
      setSuccessMessage(
        `${data.workloads.length} workload(s) extracted successfully. Review the details below.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. You can enter workloads manually later."
      );
    } finally {
      setLoading(false);
    }
  }

  function updateWorkload(
    index: number,
    field: keyof Workload,
    value: string | number | null
  ) {
    setWorkloads((current) =>
      current.map((workload, i) =>
        i === index
          ? {
              ...workload,
              [field]: value,
              inferredFields: workload.inferredFields.filter(
                (item) => item !== field
              ),
            }
          : workload
      )
    );
  }

  function removeWorkload(index: number) {
    setWorkloads((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  function addManualWorkload() {
    setWorkloads((current) => [
      ...current,
      {
        workloadName: "New workload",
        provider: "Other",
        model: null,
        monthlyRequests: null,
        inputTokensPerRequest: null,
        outputTokensPerRequest: null,
        taskType: "chat",
        qualityRequirement: "good enough is fine",
        repeatedPrefixSharePct: null,
        batchEligibleSharePct: null,
        inferredFields: [],
      },
    ]);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-6 md:block">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
              M
            </div>
            <span className="text-xl font-bold tracking-tight">
              Meterline
            </span>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            <div className="rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-700">
              ▦ &nbsp; Dashboard
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-500">
              ◈ &nbsp; Workloads
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-500">
              ⌁ &nbsp; Optimization
            </div>
          </nav>

          <div className="mt-16 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold">Need help?</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Describe your AI usage in plain English. Meterline will help
              structure it for cost analysis.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
            <div>
              <p className="text-sm text-slate-500">
                Workspace / Overview
              </p>
              <h1 className="mt-1 text-xl font-bold">Dashboard</h1>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              M
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
            {/* Welcome */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Understand your AI spending
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Start by describing how your application uses AI models.
                We&apos;ll turn your description into structured workloads.
              </p>
            </div>

            {/* AI intake */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  ✦
                </div>
                <div>
                  <h3 className="font-bold">Describe your AI workload</h3>
                  <p className="text-sm text-slate-500">
                    Plain-English AI intake
                  </p>
                </div>
              </div>

              <label
                htmlFor="description"
                className="mt-6 block text-sm font-medium text-slate-700"
              >
                Tell us how you use AI APIs
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Example: I run a customer support chatbot with 20,000 requests per month. Each request uses around 1,000 input tokens and 300 output tokens. I also summarize 5,000 conversations monthly..."
                rows={5}
                maxLength={5000}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>Include requests, tokens and model details if known.</span>
                <span>{description.length}/5000</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  onClick={extractWorkloads}
                  disabled={loading || description.trim().length < 10}
                  className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Extracting..." : "✦ Extract workloads"}
                </button>

                <span className="text-xs text-slate-400">
                  Powered by Gemini AI
                </span>
              </div>

              {loading && (
                <p className="mt-4 text-sm text-blue-600">
                  Analysing your description and identifying separate workloads...
                </p>
              )}

              {error && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              {successMessage && (
                <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                  {successMessage}
                </p>
              )}
            </div>

            {/* Extracted workloads */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-6">
                <div>
                  <h3 className="font-bold">Review your workloads</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Check and edit the extracted information before cost analysis.
                  </p>
                </div>

                <button
                  onClick={addManualWorkload}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  + Add manually
                </button>
              </div>

              {workloads.length === 0 ? (
                <div className="p-10 text-center">
                  <div className="text-3xl">⌁</div>
                  <p className="mt-3 font-semibold text-slate-700">
                    No workloads added yet
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Describe your AI usage above or add a workload manually.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 p-6">
                  {workloads.map((workload, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 p-5"
                    >
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h4 className="font-semibold">
                            Workload {index + 1}
                          </h4>
                          <p className="mt-1 text-xs text-slate-400">
                            Fields marked as inferred were estimated by AI.
                          </p>
                        </div>

                        <button
                          onClick={() => removeWorkload(index)}
                          className="text-sm text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {/* Workload name */}
                        <Field label="Workload name" inferred={workload.inferredFields.includes("workloadName")}>
                          <input
                            value={workload.workloadName}
                            onChange={(e) =>
                              updateWorkload(index, "workloadName", e.target.value)
                            }
                            className={inputClass}
                          />
                        </Field>

                        {/* Provider */}
                        <Field label="Provider" inferred={workload.inferredFields.includes("provider")}>
                          <select
                            value={workload.provider}
                            onChange={(e) =>
                              updateWorkload(index, "provider", e.target.value)
                            }
                            className={inputClass}
                          >
                            {providers.map((provider) => (
                              <option key={provider}>{provider}</option>
                            ))}
                          </select>
                        </Field>

                        {/* Model */}
                        <Field label="Current model" inferred={workload.inferredFields.includes("model")}>
                          <input
                            value={workload.model ?? ""}
                            placeholder="Enter model"
                            onChange={(e) =>
                              updateWorkload(index, "model", e.target.value || null)
                            }
                            className={inputClass}
                          />
                        </Field>

                        {/* Requests */}
                        <Field label="Requests per month" inferred={workload.inferredFields.includes("monthlyRequests")}>
                          <NumberInput
                            value={workload.monthlyRequests}
                            onChange={(value) => updateWorkload(index, "monthlyRequests", value)}
                          />
                        </Field>

                        {/* Input tokens */}
                        <Field label="Average input tokens / request" inferred={workload.inferredFields.includes("inputTokensPerRequest")}>
                          <NumberInput
                            value={workload.inputTokensPerRequest}
                            onChange={(value) => updateWorkload(index, "inputTokensPerRequest", value)}
                          />
                        </Field>

                        {/* Output tokens */}
                        <Field label="Average output tokens / request" inferred={workload.inferredFields.includes("outputTokensPerRequest")}>
                          <NumberInput
                            value={workload.outputTokensPerRequest}
                            onChange={(value) => updateWorkload(index, "outputTokensPerRequest", value)}
                          />
                        </Field>

                        {/* Task type */}
                        <Field label="Task type" inferred={workload.inferredFields.includes("taskType")}>
                          <select
                            value={workload.taskType}
                            onChange={(e) =>
                              updateWorkload(index, "taskType", e.target.value)
                            }
                            className={inputClass}
                          >
                            {taskTypes.map((task) => (
                              <option key={task}>{task}</option>
                            ))}
                          </select>
                        </Field>

                        {/* Quality */}
                        <Field label="Quality requirement" inferred={workload.inferredFields.includes("qualityRequirement")}>
                          <select
                            value={workload.qualityRequirement}
                            onChange={(e) =>
                              updateWorkload(index, "qualityRequirement", e.target.value)
                            }
                            className={inputClass}
                          >
                            {qualityOptions.map((option) => (
                              <option key={option}>{option}</option>
                            ))}
                          </select>
                        </Field>

                        {/* Repeated prefix */}
                        <Field label="Repeated input prefix (%)" inferred={workload.inferredFields.includes("repeatedPrefixSharePct")}>
                          <NumberInput
                            value={workload.repeatedPrefixSharePct}
                            onChange={(value) => updateWorkload(index, "repeatedPrefixSharePct", value)}
                            max={100}
                          />
                        </Field>

                        {/* Batch eligible */}
                        <Field label="Batch-eligible requests (%)" inferred={workload.inferredFields.includes("batchEligibleSharePct")}>
                          <NumberInput
                            value={workload.batchEligibleSharePct}
                            onChange={(value) => updateWorkload(index, "batchEligibleSharePct", value)}
                            max={100}
                          />
                        </Field>
                      </div>

                      {getMissingFields(workload).length > 0 && (
                        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                          <p className="text-sm font-semibold text-amber-800">
                            Complete the following fields:
                          </p>
                          <p className="mt-2 text-xs text-amber-700">
                            {getMissingFields(workload).join(", ")}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}

                  <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                    <strong>Review before continuing:</strong> Confirm the
                    provider, model, usage and quality requirement. Missing
                    values still need to be supplied before cost calculation.
                  </div>

                  <button
                    disabled={workloads.length === 0 || incompleteWorkloads.length > 0}
                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                    title={
                      incompleteWorkloads.length > 0
                        ? "Complete all required workload fields first."
                        : "Ready for cost analysis."
                    }
                  >
                    Continue to cost analysis
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

const inputClass =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function Field({
  label,
  inferred,
  children,
}: {
  label: string;
  inferred: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-xs font-medium text-slate-600">
          {label}
        </label>
        {inferred && (
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
            AI inferred
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function NumberInput({
  value,
  onChange,
  max,
}: {
  value: number | null;
  onChange: (value: number | null) => void;
  max?: number;
}) {
  return (
    <input
      type="number"
      min="0"
      max={max}
      value={value ?? ""}
      placeholder="Not provided"
      onChange={(e) => {
        const raw = e.target.value;
        onChange(raw === "" ? null : Number(raw));
      }}
      className={inputClass}
    />
  );
}
