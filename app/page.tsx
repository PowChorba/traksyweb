export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <span className="text-2xl font-bold" style={{ color: "#8B5CF6" }}>
          traksy
        </span>
        <div className="hidden sm:flex gap-8 text-sm text-gray-500 font-medium">
          <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
          <a href="#how" className="hover:text-gray-900 transition-colors">How it works</a>
          <a href="#download" className="hover:text-gray-900 transition-colors">Download</a>
        </div>
        <a
          href="#download"
          className="text-sm font-semibold px-5 py-2 rounded-full text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#8B5CF6" }}
        >
          Get the app
        </a>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 pt-20 pb-28 max-w-4xl mx-auto">
        <span
          className="text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          style={{ backgroundColor: "#EDE9FE", color: "#8B5CF6" }}
        >
          Your money, under control
        </span>
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
          Track every expense,{" "}
          <span style={{ color: "#8B5CF6" }}>effortlessly.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mb-10 leading-relaxed">
          Traksy helps you stay on top of your daily and monthly spending with smart
          categories, instant analytics, and a beautifully simple interface.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#download"
            className="px-8 py-4 rounded-full text-white font-semibold text-base shadow-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#8B5CF6" }}
          >
            Download for free
          </a>
          <a
            href="#features"
            className="px-8 py-4 rounded-full font-semibold text-base border transition-colors hover:bg-gray-50"
            style={{ borderColor: "#8B5CF6", color: "#8B5CF6" }}
          >
            See features
          </a>
        </div>

        {/* Mock phone UI */}
        <div
          className="mt-20 w-64 rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          style={{ background: "linear-gradient(160deg, #8B5CF6 0%, #6D28D9 100%)" }}
        >
          <div className="px-5 pt-8 pb-6 text-white">
            <p className="text-xs opacity-70 mb-1">April 2026</p>
            <p className="text-3xl font-bold">$1,245.80</p>
            <p className="text-xs opacity-70 mt-1">Total spent this month</p>
            <div className="flex gap-2 mt-5">
              {["Food", "Transport", "Health", "Other"].map((cat) => (
                <span
                  key={cat}
                  className="text-xs px-2 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white px-5 py-4 space-y-3">
            {[
              { label: "Grocery Store", amount: "-$42.50", cat: "Food" },
              { label: "Uber", amount: "-$12.00", cat: "Transport" },
              { label: "Netflix", amount: "-$15.99", cat: "Entertainment" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-800">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.cat}</p>
                </div>
                <span className="text-xs font-bold text-red-400">{item.amount}</span>
              </div>
            ))}
            <button
              className="w-full mt-2 py-2 rounded-full text-white text-xs font-semibold"
              style={{ backgroundColor: "#8B5CF6" }}
            >
              + Add Expense
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Everything you need to manage money
          </h2>
          <p className="text-center text-gray-500 mb-16 max-w-xl mx-auto">
            Simple tools that give you a clear picture of where your money goes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "📊",
                title: "Smart Analytics",
                desc: "Visual charts and breakdowns by category so you always know your spending patterns.",
              },
              {
                icon: "🏷️",
                title: "Custom Categories",
                desc: "Create and filter expense categories that match how you actually spend.",
              },
              {
                icon: "⚡",
                title: "Quick Add",
                desc: "Log an expense in seconds — no friction, no unnecessary steps.",
              },
              {
                icon: "🔍",
                title: "Powerful Search",
                desc: "Find any transaction instantly by name, amount, date, or category.",
              },
              {
                icon: "📅",
                title: "Monthly Overview",
                desc: "See your full monthly totals, trends, and compare month over month.",
              },
              {
                icon: "📱",
                title: "Mobile First",
                desc: "Designed for your phone — fast, clean, and always in your pocket.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl">{feat.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{feat.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 py-24 max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          How it works
        </h2>
        <p className="text-center text-gray-500 mb-16 max-w-xl mx-auto">
          Get started in minutes, not hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-10 justify-center">
          {[
            { step: "1", title: "Download Traksy", desc: "Available on iOS and Android, totally free." },
            { step: "2", title: "Add your expenses", desc: "Tap to log any purchase with a category and note." },
            { step: "3", title: "See your insights", desc: "Check your analytics and adjust your habits." },
          ].map((s) => (
            <div key={s.step} className="flex-1 flex flex-col items-center text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4"
                style={{ backgroundColor: "#8B5CF6" }}
              >
                {s.step}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / Download */}
      <section
        id="download"
        className="px-6 py-24 text-white text-center"
        style={{ background: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)" }}
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          Start tracking your expenses today
        </h2>
        <p className="text-purple-200 mb-10 max-w-md mx-auto">
          Join thousands of people who use Traksy to take control of their money.
          Free, no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="px-8 py-4 rounded-full font-semibold bg-white transition-opacity hover:opacity-90"
            style={{ color: "#8B5CF6" }}
          >
            ⬇ Download on iOS
          </a>
          <a
            href="#"
            className="px-8 py-4 rounded-full font-semibold border border-white text-white transition-colors hover:bg-white/10"
          >
            ⬇ Download on Android
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 text-center text-sm text-gray-400 border-t border-gray-100">
        <span className="font-bold" style={{ color: "#8B5CF6" }}>traksy</span>
        {" "}© {new Date().getFullYear()} — Made with care for your finances.
      </footer>
    </div>
  );
}
