import Image from "next/image";
import { BRAND_COMPACT } from "@/lib/brand-layout";

type Props = { tone?: "light" | "dark"; height?: number; priority?: boolean };

/** Logotipo único del sitio: símbolo y nombre, con «Servicios» alineado a la E. */
export default function Logo({ tone = "light", height = 32, priority = false }: Props) {
  const file = tone === "light" ? "espinal-compact-white.svg" : "espinal-compact-color.svg";
  return (
    <>
      <Image
        src={`/brand/${file}`}
        alt=""
        width={BRAND_COMPACT.width}
        height={BRAND_COMPACT.height}
        priority={priority}
        style={{ height, width: "auto" }}
      />
      <span className="v-logo__tag" style={{ marginLeft: (BRAND_COMPACT.wordmarkOffset * height) / BRAND_COMPACT.height }}>
        Servicios
      </span>
    </>
  );
}
