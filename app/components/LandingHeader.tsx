import Image from "next/image";

export type LandingHeaderProps = {
  locationLabel: string;
  address: string;
  cartCount: number;
  onBack?: () => void;
};

export default function LandingHeader({
  locationLabel,
  address,
  cartCount,
  onBack,
}: LandingHeaderProps) {
  return (
    <div className="flex w-full flex-col items-start gap-4 bg-white p-4 shadow-[0px_1px_4px_rgba(0,0,0,0.04),0px_4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex w-full items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="relative size-6 shrink-0"
        >
          <Image
            src="/ahc-landing-assets/icon-back-shaft.svg"
            alt=""
            width={16}
            height={2}
            className="absolute left-[3px] top-[11px] h-[1.5px] w-[15.5px]"
          />
          <Image
            src="/ahc-landing-assets/icon-back-chevron.svg"
            alt=""
            width={9}
            height={16}
            className="absolute left-[3px] top-[4px] h-4 w-[8.5px]"
          />
        </button>

        <div className="flex flex-1 items-center justify-between">
          <div className="flex w-[192px] flex-col items-start">
            <div className="flex items-center gap-2.5">
              <p className="text-sm font-semibold leading-5 text-[#252d38]">
                {locationLabel}
              </p>
              <Image
                src="/ahc-landing-assets/icon-location-pin.svg"
                alt=""
                width={11}
                height={14}
                className="size-4"
              />
            </div>
            <p className="w-[170px] truncate text-xs font-light leading-5 text-[#47566a]">
              {address}
            </p>
          </div>

          <div className="relative size-6 shrink-0">
            <Image
              src="/ahc-landing-assets/icon-wallet-body.svg"
              alt=""
              width={21}
              height={19}
              className="absolute left-[1.14px] top-[2.28px] size-[21px]"
            />
            <Image
              src="/ahc-landing-assets/icon-wallet-slot.svg"
              alt=""
              width={20}
              height={1}
              className="absolute left-[1.66px] top-[5.44px] w-[20px]"
            />
            <Image
              src="/ahc-landing-assets/icon-wallet-coin1.svg"
              alt=""
              width={5}
              height={8}
              className="absolute left-[4.88px] top-[8.97px] h-2 w-[4.6px]"
            />
            <Image
              src="/ahc-landing-assets/icon-wallet-coin2.svg"
              alt=""
              width={6}
              height={1}
              className="absolute left-[4.88px] top-[8.98px] w-[5.9px]"
            />
            <Image
              src="/ahc-landing-assets/icon-wallet-coin3.svg"
              alt=""
              width={6}
              height={1}
              className="absolute left-[4.88px] top-[10.95px] w-[5.9px]"
            />
            <Image
              src="/ahc-landing-assets/icon-cart-badge.svg"
              alt=""
              width={8}
              height={5}
              className="absolute left-[15.87px] top-[9.48px] w-2"
            />
            <span className="absolute -right-3 -top-2 flex items-center justify-center rounded-lg border border-white bg-[#0066dc] px-[5px] py-px text-[10px] font-bold leading-[14px] text-[#f5f7f8]">
              {cartCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
