import cn from "classnames";

export default function ContentBox({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("h-screen w-full flex flex-col", className)}>
      {children}
    </div>
  );
}
