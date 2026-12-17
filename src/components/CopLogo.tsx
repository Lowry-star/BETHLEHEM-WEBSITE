interface CopLogoProps {
  className?: string;
}

export function CopLogo({ className = 'w-9 h-9' }: CopLogoProps) {
  return (
    <img
      src="/assets/aistudio/image_7ba266db.png"
      alt="The Church of Pentecost logo"
      className={`${className} shrink-0 select-none rounded-full bg-white object-contain p-0.5`}
      referrerPolicy="no-referrer"
    />
  );
}
