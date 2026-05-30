const bookIncludes = [
  "Your Core Energy Pattern",
  "Human Design + Decision Style",
  "Numerology + Life Force Themes",
  "Personalized Archetype Story",
  "The 12 Realms of Becoming",
  "Alignment Practices for Daily Life",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f1e7] text-[#1f1a2e]">
      <section className="relative min-h-screen overflow-hidden px-6 py-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#e7c47a55,transparent_28%),radial-gradient(circle_at_80%_20%,#bfa7ff55,transparent_26%),radial-gradient(circle_at_50%_90%,#f4c6d855,transparent_34%)]" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8c672c]">
            LifeForce Blueprint
          </div>
          <button className="rounded-full bg-[#241b33] px-5 py-2 text-sm font-medium text-white">
            Start My Book
          </button>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 pt-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#8c672c]">
              Personalized Energetic Soul Book
            </p>

            <h1 className="mb-5 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl">
              A custom book that reveals
              <span className="block text-[#8c672c]">
                your energy, purpose, and power.
              </span>
            </h1>

            <p className="mb-7 max-w-2xl text-lg leading-8 text-[#5b5168]">
              Your LifeForce Blueprint is a personalized book created from your
              birth information, energy patterns, Human Design, numerology, and
              archetype story — designed to help you understand yourself,
              navigate life, and become the most authentic version of you.
            </p>

            <div className="mb-7 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-full bg-[#241b33] px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                Create My Personalized Book
              </button>
              <button className="rounded-full border border-[#b99349] bg-white/70 px-7 py-3.5 text-base font-semibold text-[#6f4f1d] shadow-sm transition hover:-translate-y-0.5">
                See What’s Inside
              </button>
            </div>

            <p className="text-sm text-[#6e6277]">
              A beautiful digital book experience made uniquely from your soul
              and life-force blueprint.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#d8b76b88] via-[#d8c9ff88] to-[#f5c6d888] blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-[#2a2038] via-[#4c3b64] to-[#9b6b2f] p-7 text-white">
                <div className="mb-7 text-center text-3xl text-[#e6c981]">
                  ✦ ☽ ✦
                </div>

                <p className="mb-3 text-center text-xs uppercase tracking-[0.35em] text-[#e6c981]">
                  Your Personalized Book
                </p>

                <h2 className="mb-4 text-center text-3xl font-semibold leading-tight">
                  The Blueprint of Your Life Force
                </h2>

                <div className="my-6 h-px bg-white/20" />

                <div className="space-y-3">
                  {bookIncludes.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white/85"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#8c672c]">
            What You Receive
          </p>

          <h2 className="mx-auto mb-5 max-w-4xl text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Not a generic reading — a complete personalized book about you.
          </h2>

          <p className="mx-auto mb-12 max-w-3xl text-lg leading-8 text-[#5b5168]">
            Each book turns your energetic data into clear insight, practical
            guidance, and a mythic story that helps you understand who you are,
            why you move through life the way you do, and how to live with more
            clarity, confidence, and fulfillment.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[2rem] border border-[#ead9b7] bg-[#fbf6ed] p-8 text-left shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold">Understand Yourself</h3>
              <p className="leading-7 text-[#5b5168]">
                Learn your natural energy pattern, emotional rhythm, decision
                style, gifts, challenges, and inner power.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#ead9b7] bg-[#fbf6ed] p-8 text-left shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold">Meet Your Archetype</h3>
              <p className="leading-7 text-[#5b5168]">
                Your energy becomes a symbolic character and personalized story
                showing your evolution through shadow, healing, purpose, and
                embodiment.
              </p>
            </div>

            <div className="rounded-[2rem] border border-[#ead9b7] bg-[#fbf6ed] p-8 text-left shadow-sm">
              <h3 className="mb-4 text-2xl font-semibold">Navigate Your Life</h3>
              <p className="leading-7 text-[#5b5168]">
                Use your book as a guide for relationships, purpose, self-worth,
                transformation, alignment, and authentic living.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}