type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`mb-10 flex max-w-3xl flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-[0.24em] text-sky-300 uppercase">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-zinc-300 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
