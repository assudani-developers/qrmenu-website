/* eslint-disable @next/next/no-img-element */
/** ScanPlate brand mark: a gold plate with a QR code, on jamun. */
export default function Logo({ size = 36 }: { size?: number }) {
  return <img src="/images/scanplate-logo.png" alt="ScanPlate" width={size} height={size} className="inline-block rounded-[24%]" style={{ width: size, height: size }} />;
}
