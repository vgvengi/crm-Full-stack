import { Sparkles } from "lucide-react";

function ChallengesHealth() {
  return (
    <div className="flex p-2">
      <span className="font-bold">Challenges</span>
      <span className="inline-flex items-center gap-1 rounded-md bg-linear-to-r from-pink-600 to-orange-500 px-2 py-0.5 text-xs font-semibold text-white">
        <Sparkles size={12} />
        AI
      </span>
    </div>
  );
}

export default ChallengesHealth;
