import Image from "next/image";

export type AvailabilityLocation = "Center" | "Home";

export type AhcCardProps = {
  sponsored?: boolean;
  title: string;
  reportsIn: string;
  testsCount: number;
  testItems: string[];
  moreTestsCount?: number;
  includes: string[];
  availableAt: AvailabilityLocation[];
  fasting: string;
  price: string;
  originalPrice?: string;
  discountLabel?: string;
  onAdd?: () => void;
  /** When set, the Add button is replaced with an unavailable-in-pincode message. */
  unavailablePincode?: string;
  className?: string;
};

const includeIcons: Record<string, { src: string; alt: string }> = {
  Radiology: { src: "/ahc-card-assets/icon-radiology.svg", alt: "" },
  Consultation: { src: "/ahc-card-assets/icon-stethoscope.svg", alt: "" },
};

function includeIconFor(label: string) {
  const key = Object.keys(includeIcons).find((k) => label.includes(k));
  return key ? includeIcons[key] : includeIcons.Radiology;
}

const availabilityIcons: Record<AvailabilityLocation, { src: string; alt: string }> = {
  Center: { src: "/ahc-card-assets/icon-microscope.svg", alt: "" },
  Home: { src: "/ahc-card-assets/icon-home.svg", alt: "" },
};

export default function AhcCard({
  sponsored = true,
  title,
  reportsIn,
  testsCount,
  testItems,
  moreTestsCount,
  includes,
  availableAt,
  fasting,
  price,
  originalPrice,
  discountLabel,
  onAdd,
  unavailablePincode,
  className,
}: AhcCardProps) {
  return (
    <div
      className={`font-[family-name:var(--font-lexend-deca)] flex h-[296px] w-full max-w-[320px] shrink-0 flex-col items-start rounded-xl border border-solid border-[#ebeef1] bg-white pb-6 ${className ?? ""}`}
    >
      <div className="flex w-full flex-col items-end">
        {sponsored && (
          <span className="rounded-tr-xl rounded-bl-xl bg-[#f1edfe] px-2.5 py-0.5 text-[10px] font-medium leading-4 text-[#5e40ad]">
            Sponsored
          </span>
        )}
      </div>

      <div className="flex w-full flex-col items-start gap-3 px-3">
        <p className="w-full text-sm font-medium leading-5 text-[#252d38]">
          {title}
        </p>

        <div className="flex items-center gap-0.5">
          <Image
            src="/ahc-card-assets/icon-clock.svg"
            alt=""
            width={16}
            height={16}
            className="size-4"
          />
          <p className="whitespace-nowrap text-[10px] leading-4 text-[#47566a]">
            {reportsIn}
          </p>
        </div>

        <div className="flex w-full items-start gap-3.5">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
            <p className="whitespace-nowrap text-xs font-medium leading-5 text-[#0066dc]">
              Tests ({testsCount})
            </p>
            <ul className="w-full list-disc pl-[15px] text-[10px] leading-4 text-[#47566a]">
              {testItems.slice(0, 1).map((item) => (
                <li key={item} className="truncate">
                  {item}
                </li>
              ))}
              {(testItems.length > 1 || moreTestsCount) && (
                <li className="truncate">
                  {testItems[1]}
                  {moreTestsCount ? ` + ${moreTestsCount} more` : ""}
                </li>
              )}
            </ul>
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
            <p className="whitespace-nowrap text-xs font-medium leading-5 text-[#0066dc]">
              Includes
            </p>
            {includes.map((label) => {
              const icon = includeIconFor(label);
              return (
                <div
                  key={label}
                  className="flex items-center justify-center gap-1 rounded-full bg-white"
                >
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={14}
                    height={14}
                    className="size-3.5 shrink-0"
                  />
                  <p className="whitespace-nowrap text-[10px] leading-4 text-[#47566a]">
                    {label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-4 rounded bg-[#f5f7f8] px-2 py-1">
          <div className="flex items-start gap-1">
            <p className="whitespace-pre text-[10px] font-medium leading-4 text-[#0066dc]">
              Available at:{" "}
            </p>
            {availableAt.map((location, index) => (
              <span key={location} className="flex items-center gap-1">
                {index > 0 && (
                  <span className="text-[10px] text-[#252d38]">+</span>
                )}
                <span className="flex items-center gap-0.5">
                  <Image
                    src={availabilityIcons[location].src}
                    alt={availabilityIcons[location].alt}
                    width={14}
                    height={14}
                    className="size-3.5"
                  />
                  <span className="whitespace-nowrap text-[10px] text-[#252d38]">
                    {location}
                  </span>
                </span>
              </span>
            ))}
          </div>
          <div className="flex items-start gap-[5px] whitespace-nowrap">
            <p className="text-[10px] font-medium leading-4 text-[#0066dc]">
              Fasting:{" "}
            </p>
            <p className="text-[10px] leading-4 text-[#252d38]">{fasting}</p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between py-2">
          <div className="flex flex-col items-start gap-1">
            {originalPrice && (
              <div className="flex items-center gap-0.5">
                <p className="text-[10px] font-light leading-4 text-[#70829b]">
                  {originalPrice}
                </p>
                {discountLabel && (
                  <p className="whitespace-nowrap text-[10px] leading-4 text-[#26935f]">
                    {discountLabel}
                  </p>
                )}
              </div>
            )}
            <p className="text-xs text-[#252d38]">{price}</p>
          </div>
          {unavailablePincode ? (
            <p className="text-right text-[10px] font-semibold leading-4 text-[#d80008]">
              Not Available <br />
              at {unavailablePincode}
            </p>
          ) : (
            <button
              type="button"
              onClick={onAdd}
              className="flex shrink-0 items-center justify-center gap-1 rounded-lg border border-solid border-[#72b3ff] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0066dc] shadow-[0px_1px_2px_0px_rgba(23,27,34,0.05)]"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
