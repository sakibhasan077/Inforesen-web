import Image from "next/image";
import { StaggerGrid, StaggerItem } from "@/components/home/motion-effects";

interface GatewayTile {
  name: string;
  src: string;
}

const PAY_STATION_TILES: GatewayTile[] = [
  // Row 1 (8)
  { name: "Visa", src: "/images/pay-station/visa.png" },
  { name: "Mastercard", src: "/images/pay-station/mastercard-modern-design.png" },
  { name: "American Express", src: "/images/pay-station/american-express-stacked.png" },
  { name: "UnionPay", src: "/images/pay-station/union-pay.png" },
  { name: "bKash", src: "/images/pay-station/bkash.png" },
  { name: "Nagad", src: "/images/pay-station/nagod.png" },
  { name: "Rocket", src: "/images/pay-station/rocket.png" },
  { name: "Upay", src: "/images/pay-station/upay.png" },
  // Row 2 (8)
  { name: "OK Wallet", src: "/images/pay-station/ok.png" },
  { name: "Tap", src: "/images/pay-station/tap.png" },
  { name: "Islamic Wallet", src: "/images/pay-station/islamic-wallet.png" },
  { name: "CellFin", src: "/images/pay-station/cellFin.png" },
  { name: "MTB", src: "/images/pay-station/mtb.png" },
  { name: "CityTouch", src: "/images/pay-station/city-touch.png" },
  { name: "Dmoney", src: "/images/pay-station/dmoney.png" },
  { name: "MCash", src: "/images/pay-station/mCash.png" },
];

const EPS_TILES: GatewayTile[] = [
  // Row 1 (7)
  { name: "Visa", src: "/images/pay-station/visa.png" },
  { name: "Mastercard", src: "/images/pay-station/mastercard-modern-design.png" },
  { name: "American Express", src: "/images/pay-station/american-express-stacked.png" },
  { name: "Rocket", src: "/images/pay-station/rocket.png" },
  { name: "UnionPay", src: "/images/pay-station/union-pay.png" },
  { name: "Tap", src: "/images/pay-station/tap.png" },
  { name: "OK Wallet", src: "/images/pay-station/ok.png" },
  // Row 2 (7)
  { name: "bKash", src: "/images/pay-station/bkash.png" },
  { name: "Tap", src: "/images/pay-station/tap.png" },
  { name: "MeghnaPay", src: "/images/pay-station/meghna-pay.png" },
  { name: "Nagad", src: "/images/pay-station/nagod.png" },
  { name: "MCash", src: "/images/pay-station/mCash.png" },
  { name: "Upay", src: "/images/pay-station/upay.png" },
  { name: "CellFin", src: "/images/pay-station/cellFin.png" },
];

function PaymentTile({ tile }: { tile: GatewayTile }) {
  return (
    <div className="relative flex h-[60px] items-center justify-center overflow-hidden rounded-lg border border-brand/20 bg-white px-3 py-2.5 shadow-xs dark:border-white/10 dark:bg-[#0d0a08]">
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-35 dark:opacity-25"
        fill
        sizes="(max-width: 639px) 45vw, (max-width: 1023px) 22vw, 12vw"
        src="/images/pay-station/Vector-shape.png"
      />
      <img
        alt={tile.name}
        className="relative z-10 max-h-[34px] w-auto max-w-[82%] object-contain"
        loading="lazy"
        src={tile.src}
      />
    </div>
  );
}

export function PaymentGatewayLogosSection() {
  return (
    <section
      aria-label="Verified Payment Gateways"
      className="relative isolate overflow-hidden bg-background py-12 text-foreground dark:bg-[#050404] sm:py-16"
      id="payment-gateways"
    >
      <div className="home-container relative z-10 space-y-18">
        {/* First Group: Verified by Pay Station (2x8) */}
        <div className="relative rounded-2xl border border-brand/35 bg-surface-raised/80 px-5 pt-9 pb-6 dark:border-[#9e5225]/55 dark:bg-[#080605] sm:px-7 sm:pt-10 sm:pb-7">
          <div className="absolute -top-13 left-6 flex flex-col items-start gap-0.5 rounded-md bg-background px-3 py-1 dark:bg-[#050404]">
            <span className="font-sans text-[16px] font-semibold leading-none text-foreground">
              Verified by
            </span>
            <img
              alt="Pay Station"
              className=" h-12 w-auto object-contain"
              src="/images/pay-station/pay.png"
            />
          </div>

          <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {PAY_STATION_TILES.map((tile, index) => (
              <StaggerItem key={`paystation-${tile.name}-${index}`}>
                <PaymentTile tile={tile} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Second Group: Pay With EPS (2x7) */}
        <div className="relative rounded-2xl border border-brand/35 bg-surface-raised/80 px-5 mt-4 pt-8 pb-6 dark:border-[#9e5225]/55 dark:bg-[#080605] sm:px-7 sm:pt-9 sm:pb-7">
          <div className="absolute -top-13 left-6 flex items-center gap-2.5 rounded-md bg-background px-3 py-0.5 dark:bg-[#050404]">
            <span className="font-sans mt-5 text-[#0D6B4F] text-[30px] leading-none font-bold">
              Pay With
            </span>
            <img
              alt="EPS Easy Payment System"
              className="h-20 w-auto object-contain"
              src="/images/pay-station/EPS.png"
            />
          </div>

          <StaggerGrid className="grid grid-cols-2 pt-3 gap-3 sm:grid-cols-4 lg:grid-cols-7" delayChildren={0.08} stagger={0.045}>
            {EPS_TILES.map((tile, index) => (
              <StaggerItem key={`eps-${tile.name}-${index}`}>
                <PaymentTile tile={tile} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
