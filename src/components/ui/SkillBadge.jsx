// components/ui/SkillBadge.jsx
import React from "react";

const SkillBadge = ({ skill, variant = "primary" }) => {
  const variants = {
    primary:
      "bg-stratos-500/10 text-stratos-300 border-stratos-500/20 hover:bg-stratos-500/20 hover:border-stratos-500/40",
    secondary:
      "bg-clover-500/10 text-clover-300 border-clover-500/20 hover:bg-clover-500/20 hover:border-clover-500/40",
    tertiary:
      "bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40",
    outline:
      "bg-tiburon-800/50 text-tiburon-200 border-tiburon-700/50 hover:bg-tiburon-700/50 hover:border-tiburon-600",
  };

  return (
    <span
      className={`inline-flex px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 hover:scale-105 cursor-default ${variants[variant]}`}
    >
      {skill}
    </span>
  );
};

export default SkillBadge;
