import { BracketLeft } from "../icons/svg/BracketLeft";
import { BracketRight } from "../icons/svg/BracketRight";
import cn from "classnames";

interface BracketContentProps {
  title: string | React.ReactNode;
  bracketColor?: string;
  bracketSize?: number;
  className?: string;
  textClassName?: string;
}

export default function BracketContent({
  title,
  bracketColor,
  bracketSize,
  className,
  textClassName,
}: BracketContentProps) {
  return (
    <div className={cn("flex gap-5 ", className)}>
      <BracketLeft
        color={bracketColor}
        width={bracketSize}
        height={bracketSize}
      />
      <h1 className={cn("pt-1", textClassName)}>{title}</h1>
      <BracketRight
        color={bracketColor}
        width={bracketSize}
        height={bracketSize}
      />
    </div>
  );
}
