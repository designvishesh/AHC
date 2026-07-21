import Image from "next/image";

export type FamilyMember = {
  name: string;
  avatarSrc: string;
};

export type FamilyCarouselProps = {
  members: FamilyMember[];
  onAddMember?: () => void;
};

export default function FamilyCarousel({
  members,
  onAddMember,
}: FamilyCarouselProps) {
  return (
    <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#f5f7f8] bg-white px-4 py-3 shadow-[0px_1px_1px_rgba(0,0,0,0.02),0px_2px_4px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-1">
        <Image
          src="/ahc-landing-assets/icon-sponsor-badge.svg"
          alt=""
          width={16}
          height={16}
          className="size-4"
        />
        <p className="text-sm font-semibold leading-5 text-[#252d38]">
          Medibuddy Sponsored Benefits
        </p>
      </div>

      <p className="whitespace-nowrap">
        <span className="text-xs font-medium leading-5 text-[#252d38]">
          Family Members{" "}
        </span>
        <span className="text-[10px] leading-4 text-[#47566a]">
          (Add members to get curated packages)
        </span>
      </p>

      <div className="flex h-10 w-full items-center gap-[9px] overflow-x-auto">
        {members.map((member) => (
          <div
            key={member.name}
            className="flex max-w-[132px] shrink-0 items-center gap-2 rounded-full border border-solid border-[#ebeef1] bg-white py-2 pl-2 pr-3 shadow-[0px_1px_0.5px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.04)]"
          >
            <span className="relative block size-6 shrink-0 overflow-hidden rounded-full bg-[#ebeef1]">
              <Image src={member.avatarSrc} alt="" fill className="object-cover" />
            </span>
            <p className="truncate text-sm font-medium leading-5 text-[#252d38]">
              {member.name}
            </p>
          </div>
        ))}

        <button
          type="button"
          onClick={onAddMember}
          className="flex h-10 max-w-[130px] shrink-0 items-center gap-1 rounded-full bg-[#0066dc] px-3 py-2 shadow-[0px_1px_0.5px_rgba(0,0,0,0.02),0px_2px_2px_rgba(0,0,0,0.04)]"
        >
          <Image
            src="/ahc-landing-assets/icon-plus.svg"
            alt=""
            width={12}
            height={12}
            className="size-4"
          />
          <span className="truncate text-sm font-medium leading-5 text-white">
            Add New Member
          </span>
        </button>
      </div>
    </div>
  );
}
