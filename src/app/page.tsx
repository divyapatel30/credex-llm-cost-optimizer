
const workloads = [
  {
    name: "Customer Support Assistant",
    provider: "OpenAI",
    model: "GPT-4o",
    requests: "25,000",
    type: "Support",
    cost: "$180.00",
  },
  {
    name: "Document Summarization",
    provider: "Anthropic",
    model: "Claude Sonnet",
    requests: "12,000",
    type: "Summarization",
    cost: "$210.00",
  },
  {
    name: "Content Generation",
    provider: "Google",
    model: "Gemini Pro",
    requests: "8,000",
    type: "Content",
    cost: "$110.00",
  },
];

const stats = [
  {
    title: "Current monthly spend",
    value: "$500.00",
    note: "Across all workloads",
    icon: "↗",
  },
  {
    title: "Optimized monthly spend",
    value: "$320.00",
    note: "Estimated after optimization",
    icon: "↓",
  },
  {
    title: "Potential monthly savings",
    value: "$180.00",
    note: "36% estimated reduction",
    icon: "✦",
  },
];

export default function Home() {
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
            <div className="flex items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-700">
              <span>▦</span>
              Dashboard
            </div>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-500">
              <span>◈</span>
              Workloads
            </div>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-500">
              <span>⌁</span>
              Optimization
            </div>
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-500">
              <span>⚙</span>
              Settings
            </div>
          </nav>

          <div className="mt-16 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold">Need help?</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Learn how to optimize your AI API spending.
            </p>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
            <div>
              <p className="text-sm text-slate-500">Workspace / Overview</p>
              <h1 className="mt-1 text-xl font-bold">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-500 sm:block">
                Demo workspace
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                D
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
            {/* Welcome */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  Your AI spending overview
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Understand your usage and discover opportunities to save.
                </p>
              </div>
              <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                Illustrative demo data
              </span>
            </div>

            {/* Summary cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        index === 2
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {stat.icon}
                    </span>
                  </div>
                  <p className="mt-5 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">{stat.note}</p>
                </div>
              ))}
            </div>

            {/* Workloads */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-6">
                <div>
                  <h3 className="font-bold">Your workloads</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    An overview of your AI API usage.
                  </p>
                </div>
                <button
                  disabled
                  className="cursor-not-allowed rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white opacity-70"
                  title="Workload creation will be implemented next"
                >
                  + Add workload
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Workload</th>
                      <th className="px-6 py-4 font-semibold">Provider</th>
                      <th className="px-6 py-4 font-semibold">Model</th>
                      <th className="px-6 py-4 font-semibold">Requests / month</th>
                      <th className="px-6 py-4 font-semibold">Task</th>
                      <th className="px-6 py-4 font-semibold">Monthly cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workloads.map((workload) => (
                      <tr
                        key={workload.name}
                        className="border-t border-slate-100"
                      >
                        <td className="px-6 py-5 font-semibold">
                          {workload.name}
                        </td>
                        <td className="px-6 py-5 text-slate-600">
                          {workload.provider}
                        </td>
                        <td className="px-6 py-5 text-slate-600">
                          {workload.model}
                        </td>
                        <td className="px-6 py-5 text-slate-600">
                          {workload.requests}
                        </td>
                        <td className="px-6 py-5">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                            {workload.type}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-semibold">
                          {workload.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Next step */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <h3 className="font-bold text-blue-900">
                Ready to optimize your AI costs?
              </h3>
              <p className="mt-2 text-sm leading-6 text-blue-800">
                Add your workloads and compare model pricing to discover
                potential savings.
              </p>
              <p className="mt-3 text-xs text-blue-700">
                Workload entry and cost calculations are coming in the next
                development steps.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
