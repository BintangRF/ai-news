"use client";

export const LoadingCover = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-custom-ai-surface/95 backdrop-blur-lg">
      {/* Spinner */}
      <div className="relative w-24 h-24">
        <span className="absolute inset-0 rounded-full border-t-4 border-custom-ai-accent animate-spin-slow"></span>
        <span className="absolute inset-2 rounded-full border-t-4 border-custom-ai-accent-alt animate-spin-reverse"></span>
      </div>

      {/* Text */}
      <p className="mt-8 font-display text-xl bg-gradient-to-r from-custom-ai-accent to-custom-ai-accent-alt bg-clip-text text-transparent tracking-wider animate-pulse-slow">
        Loading AI Data…
      </p>
    </div>
  );
};
