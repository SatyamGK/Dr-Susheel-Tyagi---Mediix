import { site } from "@/content/site";
export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <img src="/susheel-tyagi-logo.png" width={size} height={size} alt="" style={{ objectFit: "contain", borderRadius: 6 }} />
  );
}
export default function Logo() {
  return (
    <span className="logo"><LogoMark /><span className="logo-t"><b>{site.name}</b><small>{site.role}</small></span></span>
  );
}
