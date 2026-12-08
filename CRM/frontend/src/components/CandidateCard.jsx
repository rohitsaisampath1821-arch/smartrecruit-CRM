function CandidateCard({ candidate }) {
  return (
    <div
      className="
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      rounded-2xl
      p-6
      shadow-lg
      hover:scale-105
      transition-all
      duration-300
    "
    >
      <h2 className="text-xl font-bold text-white">
        {candidate.name}
      </h2>

      <p className="text-gray-300 mt-2">
        {candidate.email}
      </p>

      <p className="text-green-400 mt-2">
        {candidate.position}
      </p>

      <div className="mt-4 flex gap-2 flex-wrap">
        {candidate.skills.map((skill, index) => (
          <span
            key={index}
            className="
            px-3 py-1
            bg-emerald-500/20
            text-emerald-300
            rounded-full
            text-sm
          "
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CandidateCard;