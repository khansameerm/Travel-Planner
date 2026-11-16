"use client";

interface InterestOption {
  label: string;
  value: string;
  icon: string;
}

const INTERESTS: InterestOption[] = [
  { label: "Food", value: "Food", icon: "restaurant" },
  { label: "Museums", value: "Museums", icon: "museum" },
  { label: "Nature", value: "Nature", icon: "forest" },
  { label: "Nightlife", value: "Nightlife", icon: "nightlife" },
  { label: "History", value: "History", icon: "auto_stories" },
  { label: "Shopping", value: "Shopping", icon: "shopping_bag" },
  { label: "Beach", value: "Beach", icon: "beach_access" },
  { label: "Wellness", value: "Wellness", icon: "spa" },
];

interface BudgetOption {
  label: string;
  value: string;
  range: string;
}

const BUDGET_OPTIONS: BudgetOption[] = [
  { label: "Budget", value: "Budget", range: "<$75 / day" },
  { label: "Mid-range", value: "Mid-range", range: "$75 – $175 / day" },
  { label: "Premium", value: "Premium", range: "$175 – $350 / day" },
  { label: "Luxury", value: "Luxury", range: "$350+ / day" },
];

interface RecommendationFilterProps {
  selectedInterests: string[];
  onToggleInterest: (interest: string) => void;
  selectedBudget: string;
  onSelectBudget: (budget: string) => void;
  onCompute: () => void;
  isComputing: boolean;
}

export default function RecommendationFilter({
  selectedInterests,
  onToggleInterest,
  selectedBudget,
  onSelectBudget,
  onCompute,
  isComputing,
}: RecommendationFilterProps) {
  return (
    <section className="w-full mb-space-xl">
      <div className="relative w-full rounded-2xl bg-surface-container-lowest/70 backdrop-blur-xl p-space-md md:p-space-lg shadow-[0_20px_40px_-15px_rgba(70,72,212,0.07),0_4px_16px_-4px_rgba(0,0,0,0.03)] border border-surface-container-lowest/90 transition-all">
        <div className="flex flex-col gap-space-lg">
          {/* Row 1: Traveler Interests */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-1.5 font-semibold">
                <span className="material-symbols-outlined text-sm text-primary">
                  interests
                </span>
                Traveler Affinity &amp; Interests
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                Select multi-affinity focus
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {INTERESTS.map((item) => {
                const isSelected = selectedInterests.includes(item.value);
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => onToggleInterest(item.value)}
                    className={`px-4 py-2 rounded-full font-label-md text-label-md transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-[0_4px_16px_rgba(70,72,212,0.35)] ring-2 ring-primary/20 scale-[1.02]"
                        : "bg-surface-container-high/60 text-on-surface hover:bg-surface-container-highest"
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Budget Style */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-1.5 font-semibold">
                <span className="material-symbols-outlined text-sm text-secondary">
                  account_balance_wallet
                </span>
                Daily Allocation Profile
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                Est. per-person daily spend
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {BUDGET_OPTIONS.map((opt) => {
                const isSelected = selectedBudget === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      onSelectBudget(isSelected ? "" : opt.value)
                    }
                    className={`flex flex-col items-start px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-primary to-tertiary text-on-primary shadow-[0_4px_16px_rgba(70,72,212,0.35)] ring-2 ring-primary/20 scale-[1.01]"
                        : "bg-surface-container-high/60 text-on-surface hover:bg-surface-container-highest"
                    }`}
                  >
                    <span className="font-label-md text-label-md font-semibold">
                      {opt.label}
                    </span>
                    <span
                      className={`font-body-sm text-xs ${
                        isSelected ? "text-white/90" : "text-on-surface-variant"
                      }`}
                    >
                      {opt.range}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Calculation Vector Button */}
          <button
            type="button"
            onClick={onCompute}
            disabled={isComputing}
            className="group relative w-full h-13 py-3.5 px-6 rounded-full bg-gradient-to-r from-primary via-primary-container to-tertiary text-on-primary font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 shadow-[0_12px_28px_-6px_rgba(70,72,212,0.45)] hover:shadow-[0_16px_36px_-4px_rgba(70,72,212,0.6)] hover:scale-[1.01] active:scale-[0.99] transition-all overflow-hidden cursor-pointer"
          >
            {isComputing ? (
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg animate-spin">
                  refresh
                </span>
                <span>Computing Groq Neural Vectors...</span>
              </span>
            ) : (
              <span className="relative z-10 flex items-center gap-2">
                <span>✨ Get AI Recommendations</span>
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </span>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
          </button>
        </div>
      </div>
    </section>
  );
}
