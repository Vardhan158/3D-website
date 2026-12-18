const companies = [
  {
    name: "InfyStrat",
    x: 93,
    logo: "infystrat.png",
    colors: ["#ff315e", "#ff9600", "#54af14"],
  },
  {
    name: "StratNex",
    x: 601,
    logo: "stratnex.svg",
    colors: ["#043dc8", "#043dc8", "#ff9600"],
  },
];

export default function CompanyGroup() {
  return (
    <svg
      className="company-group"
      viewBox="-48 0 790 309"
      role="img"
      aria-label="Our group of companies. Kaizentrix Global Solutions, InfyStrat, StratNex and GTV Power."
    >
      <text
        x="347"
        y="27"
        textAnchor="middle"
        fontSize="24"
        fontWeight="800"
        fill="#082b78"
      >
        OUR <tspan fill="#006ce1">GROUP OF COMPANIES</tspan>
      </text>
      <g stroke="#0067ed" strokeWidth="2.5" fill="white">
        <path d="M170 125H524" />
        <circle cx="215" cy="125" r="5" />
        <circle cx="479" cy="125" r="5" />
        <path d="M347 202V234" stroke="#449d00" />
        <circle cx="347" cy="220" r="5" stroke="#449d00" />
      </g>
      <g transform="translate(347 125)">
        <circle r="89" fill="none" stroke="#729aff" strokeDasharray="4 4" />
        <circle r="80" fill="white" stroke="#d7e1f5" strokeWidth="9" />
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <path d="M-73 -37A82 82 0 0 1 65 -50" stroke="#0066ff" />
          <path d="M-26 78A82 82 0 0 0 64 51" stroke="#122455" />
        </g>
        <image
          href="/images/logo-kgs-transparent.png"
          x="-75"
          y="-49"
          width="150"
          height="100"
        />
      </g>
      {companies.map(({ name, x, colors, logo }) => (
        <g key={name} className="group-branch">
          <g transform={`translate(${x} 125)`}>
            <circle r="78" fill="white" stroke="#d6dff3" strokeWidth="6" />
            {colors.map((color, i) => (
              <circle
                key={i}
                r="80"
                fill="none"
                stroke={color}
                strokeWidth="3.5"
                strokeDasharray="120 383"
                strokeLinecap="round"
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
          </g>
        </g>
      ))}
      <g
        className="group-branch"
        transform="translate(347 0)"
        style={{ mixBlendMode: "multiply" }}
      >
        <image
          href="/images/gtvp.svg"
          opacity="0.94"
          x="-55"
          y="236"
          width="110"
          height="48"
        />
        <text
          y="301"
          fontSize="15"
          fontWeight="700"
          textAnchor="middle"
          fill="#082b78"
        >
          Power &amp; Energy Business
        </text>
      </g>
    </svg>
  );
}
