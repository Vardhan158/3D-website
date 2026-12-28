const companies = [
  {
    name: "InfyStrat",
    nationality: "South African",
    x: 93,
    logo: "infystrat.png",
    colors: ["#ff315e", "#ff9600", "#54af14"],
  },
  {
    name: "StratNex",
    nationality: "Indian",
    x: 601,
    logo: "stratnex.svg",
    colors: ["#043dc8", "#043dc8", "#ff9600"],
  },
];

const kgsDescription = "Product development and outsourcing company";

export default function CompanyGroup() {
  return (
    <svg
      className="block h-auto w-full rounded-[5px] font-[Poppins,Arial,sans-serif] [.journey-details-section>&]:mb-4"
      viewBox="-48 0 790 309"
      role="img"
      aria-label={`Our group of companies. Kaizentrix Global Solutions. ${kgsDescription}. ${companies.map(({ name, nationality }) => `${name}: ${nationality} service-based company.`).join(" ")} GTV Power.`}
    >
      <text
        x="347"
        y="19"
        className="fill-[#082b78] text-[23px] font-extrabold [text-anchor:middle]"
      >
        OUR <tspan className="fill-[#006ce1]">GROUP OF COMPANIES</tspan>
      </text>
      <text x="347" y="43" textAnchor="middle" fontSize="18" fontWeight="700" fill="#082b78">
        {kgsDescription}
      </text>
      <g className="stroke-[#0067ed] stroke-[2.5] fill-white">
        <path d="M170 125H524" />
        <circle cx="215" cy="125" r="5" />
        <circle cx="479" cy="125" r="5" />
        <path d="M347 215V235" className="stroke-[#449d00]" />
        <circle cx="347" cy="229" r="5" className="stroke-[#449d00]" />
      </g>
      <g transform="translate(347 138)">
        <circle className="kgs-highlight" r="89" fill="#cce7ff" />
        <circle r="80" className="fill-white stroke-[#006ce1] stroke-[9]" />
        <g className="fill-none stroke-[5] [stroke-linecap:round]">
          <path d="M-73 -37A82 82 0 0 1 65 -50" className="stroke-[#87cb27]" />
          <path d="M-26 78A82 82 0 0 0 64 51" className="stroke-[#082b78]" />
        </g>
        <svg x="-58" y="-46" width="116" height="69" viewBox="98 0 404 240" overflow="hidden">
          <image href="/images/logo-kgs-transparent.png" width="600" height="400" />
        </svg>
        <svg x="-56" y="26" width="112" height="20" viewBox="19 285 560 100" overflow="hidden">
          <image href="/images/logo-kgs-transparent.png" width="600" height="400" />
        </svg>
      </g>
      {companies.map(({ name, nationality, x, colors, logo }) => (
        <g key={name} className="group-branch">
          <g transform={`translate(${x} 125)`}>
            <circle r="78" className="fill-white stroke-[#d6dff3] stroke-[6]" />
            {colors.map((color, i) => (
              <circle
                key={i}
                r="80"
                stroke={color}
                className="fill-none stroke-[3.5] [stroke-dasharray:120_383] [stroke-linecap:round]"
                transform={`rotate(${199 + i * 108})`}
              />
            ))}
            <image
              href={`/images/${logo}`}
              x={name === "InfyStrat" ? -54 : -61}
              y="-50"
              width="122"
              height="98"
            />
            <text
              y="108"
              className="fill-[#082b78] text-[15px] font-bold [text-anchor:middle]"
            >
              <tspan x="0">{nationality}</tspan>
              <tspan x="0" dy="19">service-based company</tspan>
            </text>
          </g>
        </g>
      ))}
      <g
        className="group-branch mix-blend-multiply"
        transform="translate(347 0)"
      >
        <image
          href="/images/gtvp.svg"
          className="opacity-94"
          x="-55"
          y="236"
          width="110"
          height="48"
        />
        <text
          y="301"
          className="fill-[#082b78] text-[15px] font-bold [text-anchor:middle]"
        >
          Power &amp; Energy Business
        </text>
      </g>
    </svg>
  );
}
