import React from 'react';

export const UniverseBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden cosmos-bg"
      aria-hidden="true"
    >
      <div className="absolute inset-0 grid-backdrop opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_18%,black_30%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-violet-core/15 blur-[130px]" />
      <div className="absolute top-[42%] -right-40 h-[28rem] w-[28rem] rounded-full bg-azure-core/10 blur-[120px]" />
      <div className="absolute bottom-[8%] -left-40 h-[26rem] w-[26rem] rounded-full bg-violet-dim/25 blur-[120px]" />
    </div>
  );
};
