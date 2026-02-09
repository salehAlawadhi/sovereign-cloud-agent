import React from 'react';

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", isDark = false }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Abstract geometric building/structure icon */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M20 4L4 12V36H36V12L20 4Z"
          fill={isDark ? "#fbbf24" : "#0f172a"}
          stroke={isDark ? "#fbbf24" : "#0f172a"}
          strokeWidth="2"
          fillOpacity="0.2"
        />
        <path
          d="M20 14L12 18V32H28V18L20 14Z"
          fill={isDark ? "#fbbf24" : "#0f172a"}
        />
        <path
          d="M20 4L36 12M20 4L4 12"
          stroke={isDark ? "#fbbf24" : "#0f172a"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col">
        <span className={`text-xl font-bold leading-none tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
          GCD
        </span>
        <span className={`text-[0.65rem] uppercase tracking-widest ${isDark ? "text-slate-300" : "text-slate-500"}`}>
          Construction & Design
        </span>
      </div>
    </div>
  );
};

export default Logo;
