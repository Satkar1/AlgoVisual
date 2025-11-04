interface ArrayBarProps {
  value: number;
  index: number;
  isComparing: boolean;
  isSwapping: boolean;
  isSorted: boolean;
  isPivot: boolean;
  maxValue: number;
}

export const ArrayBar = ({
  value,
  isComparing,
  isSwapping,
  isSorted,
  isPivot,
  maxValue,
}: ArrayBarProps) => {
  const height = (value / maxValue) * 100;

  const getBarColor = () => {
    if (isSorted) return "hsl(142 71% 45%)"; // sorted green
    if (isPivot) return "hsl(346 77% 50%)"; // pivot red
    if (isSwapping) return "hsl(280 100% 70%)"; // swapping purple
    if (isComparing) return "hsl(38 92% 50%)"; // comparing orange
    return "hsl(var(--primary))"; // default
  };

  return (
    <div
      className="flex-1 min-w-[2px] max-w-[50px] transition-all duration-200 rounded-t"
      style={{
        height: `${height}%`,
        backgroundColor: getBarColor(),
        transform: isSwapping ? "translateY(-10px)" : "translateY(0)",
        boxShadow: isSwapping || isComparing ? "0 0 20px currentColor" : "none",
      }}
    />
  );
};
