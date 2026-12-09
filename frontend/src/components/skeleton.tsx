interface SkeletonProps {
  width?: string | number;
  height: number;
  borderRadius?: number;
  className?: string;
}

export default function Skeleton({ width, height, borderRadius = 8, className }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-[#F3F4F6] rounded-[8px] ${className ?? ''}`}
      style={{
        width: typeof width === 'number' ? width : undefined,
        minWidth: typeof width === 'string' ? width : undefined,
        height,
        borderRadius,
      }}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#121212] p-3 shadow-sm">
      <Skeleton height={112} borderRadius={12} />
      <Skeleton height={14} className="mt-3" />
      <Skeleton height={12} className="mt-2" />
      <Skeleton height={16} className="mt-3" />
    </div>
  );
}
