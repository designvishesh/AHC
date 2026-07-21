import type { ReactNode } from "react";

export type PackageSectionProps = {
  label: string;
  name: string;
  nameColor?: string;
  note?: string;
  background?: string;
  children: ReactNode;
};

export default function PackageSection({
  label,
  name,
  nameColor = "text-[#252d38]",
  note,
  background = "bg-white",
  children,
}: PackageSectionProps) {
  return (
    <section className={`flex w-full flex-col items-start gap-4 py-6 pl-4 ${background}`}>
      <div className="flex flex-col items-start gap-0.5">
        <p className="text-sm leading-5 text-[#252d38]">{label}</p>
        <p className={`text-base font-semibold leading-6 ${nameColor}`}>{name}</p>
      </div>

      {note && (
        <div className="w-full max-w-[328px] rounded-lg border border-solid border-[#feebda] bg-[#fffaf6] px-3 py-2">
          <p className="text-xs leading-5 text-[#252d38]">
            <span className="font-medium text-[#ae0006]">Kindly Note : </span>
            You are eligible for only 1 sponsored health check-up for this
            financial year. Please choose accordingly.
          </p>
        </div>
      )}

      <div className="flex w-full items-start gap-4 overflow-x-auto pr-4">
        {children}
      </div>
    </section>
  );
}
