type BrandLockupProps = {
  variant?: "compact" | "hero";
};

export function BrandLockup({ variant = "compact" }: BrandLockupProps) {
  return (
    <div className={`brand-lockup ${variant}`}>
      <img src="/funnel/root/logo.png" alt="Tempo de Prosperar" />
    </div>
  );
}
