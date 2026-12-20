type BrandLockupProps = {
  variant?: "compact" | "hero";
};

export function BrandLockup({ variant = "compact" }: BrandLockupProps) {
  return (
    <div className={`brand-lockup ${variant}`}>
      <img src="/funnel/root/logo-figure.png" alt="" />
      <p className="brand-name" aria-label="Tempo de Prosperar">
        <span>TEMPO DE</span>
        <span>PROSPERAR</span>
      </p>
    </div>
  );
}
