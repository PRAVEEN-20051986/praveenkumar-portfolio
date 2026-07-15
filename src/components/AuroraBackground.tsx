export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-base">
      <div
        className="absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full opacity-30 blur-[110px] animate-aurora"
        style={{
          background:
            "radial-gradient(circle, #22C55E 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full opacity-25 blur-[120px] animate-aurora-slow"
        style={{
          background:
            "radial-gradient(circle, #10B981 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 left-10 h-[28rem] w-[28rem] rounded-full opacity-20 blur-[100px] animate-aurora"
        style={{
          background:
            "radial-gradient(circle, #14B8A6 0%, transparent 65%)",
          animationDelay: "4s",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />
    </div>
  );
}
