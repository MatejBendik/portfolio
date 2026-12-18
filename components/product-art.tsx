import Image from "next/image";
import type { Product } from "@/types/content";

export function GlobeGrid() {
  return (
    <g transform="translate(270 155) rotate(24)" fill="none" stroke="var(--signal)" strokeWidth="2">
      <circle r="111" />
      {[29, 56, 79, 96, 107].map((radius) => (
        <ellipse key={radius} rx={radius} ry="111" />
      ))}
      {[0, 29, 56, 79, 96, 107].map((y) => {
        const width = Math.sqrt(111 ** 2 - y ** 2);
        return <path key={y} d={`M-${width} ${y}H${width} M-${width} -${y}H${width}`} />;
      })}
      <path d="M0 -111V111" />
    </g>
  );
}

function DirectoryPrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <GlobeGrid />
      <path d="M296 150L396 209L352 216L381 260L357 275L329 231L301 265Z" fill="white" stroke="#101010" strokeWidth="7" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldPrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <defs>
        <linearGradient id="shield-metal" x2="1" y2="0.75">
          <stop stopColor="#767676" />
          <stop offset=".35" stopColor="#fff" />
          <stop offset=".64" stopColor="#989898" />
          <stop offset="1" stopColor="#ebebeb" />
        </linearGradient>
      </defs>
      <g transform="translate(258 154) skewY(-12) scale(.91 1)">
        {Array.from({ length: 10 }, (_, index) => (
          <path
            key={index}
            transform={`translate(${(9 - index) * 4} ${(9 - index) * 2})`}
            d="M0 -111Q42 -89 102 -83V-21Q102 61 0 112Q-102 61 -102 -21V-83Q-42 -89 0 -111Z"
            stroke="url(#shield-metal)"
            strokeWidth="2"
            fill={index === 9 ? "url(#shield-metal)" : "#181818"}
          />
        ))}
        <path d="M0 -90Q34 -72 82 -66V-21Q82 45 0 90Q-82 45 -82 -21V-66Q-34 -72 0 -90Z" fill="#191919" />
        <path d="M-41 -11L-11 19L44 -36" fill="none" stroke="var(--signal)" strokeWidth="19" />
      </g>
    </svg>
  );
}

function ToolkitPrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <g transform="translate(270 104) scale(1 .52) rotate(45)" strokeWidth="3">
        {[72, 36, 0].map((offset) => (
          <g key={offset} transform={`translate(${offset} ${offset})`}>
            <rect x="-100" y="-100" width="200" height="200" rx="14" fill="#141414" stroke={offset === 36 ? "var(--signal)" : "white"} />
            {offset === 0 && (
              <>
                <rect x="-83" y="-83" width="166" height="34" rx="6" fill="white" />
                <rect x="-83" y="-35" width="48" height="118" rx="6" fill="var(--signal)" />
                <path d="M-19 -30H82M-19 -6H48M-19 18H70" stroke="white" strokeWidth="9" />
              </>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

function SnippetsPrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <g transform="translate(270 155) skewY(-9)" fill="#151515" strokeWidth="3">
        {[28, 14, 0].map((offset) => (
          <rect key={offset} x={-136 + offset} y={-72 - offset} width="244" height="172" rx="14" stroke={offset ? "#888" : "#fff"} />
        ))}
        <path d="M-136 -35H108" stroke="#fff" />
        {[-116, -101, -86].map((x) => <circle key={x} cx={x} cy="-53" r="4" fill="var(--signal)" />)}
        <g fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-52 6L-83 32L-52 58M24 6L55 32L24 58" stroke="#fff" />
          <path d="M-2 -3L-26 67" stroke="var(--signal)" />
        </g>
      </g>
    </svg>
  );
}

const covers = {
  shield: ShieldPrint,
  toolkit: ToolkitPrint,
  directory: DirectoryPrint,
  snippets: SnippetsPrint,
} satisfies Record<NonNullable<Product["cover"]>, React.ComponentType>;

export function ProductArt({ product }: { product: Product }) {
  if (!product.cover) {
    const [image] = product.images;
    return (
      <div className="relative mb-[18px] aspect-[54/31] overflow-hidden rounded-xl bg-muted">
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 88vw, 44vw" className="object-contain" />
      </div>
    );
  }
  const Print = covers[product.cover];
  return (
    <div className="mb-[18px] overflow-hidden rounded-xl bg-[radial-gradient(circle,#343434,#101010_72%)] [&>svg]:w-full">
      <Print />
    </div>
  );
}
