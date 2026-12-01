import { Zap } from 'lucide-react';

type SparkBrandProps = {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  subtitle?: string;
};

export function SparkBrand({ size = 'md', tone = 'light', subtitle }: SparkBrandProps) {
  const logoSize =
    size === 'lg'
      ? 'size-16 sm:size-20 rounded-xl p-1'
      : size === 'sm'
        ? 'size-12 sm:size-14 rounded-xl p-0.5'
        : 'size-12 sm:size-14 rounded-xl p-0.5';
  const dividerSize = size === 'lg' ? 'h-10' : 'h-8';
  const zapSize = size === 'lg' ? 'size-7' : size === 'sm' ? 'size-5' : 'size-6';
  const textSize = size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-2xl' : 'text-3xl';
  const textColor = tone === 'dark' ? 'text-secondary-foreground' : 'text-secondary';
  const dividerColor = tone === 'dark' ? 'bg-secondary-foreground/25' : 'bg-border';

  return (
    <span className={`inline-flex items-center gap-3 font-hand ${textSize} ${textColor} shrink-0`}>
      <img
        src="/assets/aistudio/7495bdf5-5e54-4812-8a06-604a0d4db0ad_f5c4681a.png"
        alt="I2IT College Logo"
        className={`${logoSize} bg-white object-contain border border-border/70 shadow-xs shrink-0`}
      />
      <span className={`${dividerSize} w-px ${dividerColor} shrink-0`} aria-hidden="true" />
      <span className="inline-flex items-center gap-0.5 leading-none">
        <Zap className={`${zapSize} text-primary fill-primary shrink-0`} />
        <span>Spark</span>
      </span>
      {subtitle && (
        <span className="hidden sm:inline text-sm font-sans text-muted-foreground font-normal">
          {subtitle}
        </span>
      )}
    </span>
  );
}
