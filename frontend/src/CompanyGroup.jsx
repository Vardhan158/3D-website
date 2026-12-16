const companies = [
  {
    name: "InfyStrat", country: "South Africa", x: 154, left: 28,
    logo: "infystrat.png", colors: ["#ff315e", "#ff9600", "#54af14"],
    services: ["Digital & Technology Services", "Global Delivery & Consulting", "Business & IT Solutions"],
  },
  {
    name: "StratNex", country: "India", x: 540, left: 443,
    logo: "stratnex.svg", colors: ["#043dc8", "#043dc8", "#ff9600"],
    services: ["IT Services & Managed Services", "Cloud, Infrastructure & Security", "Application Development & Support"],
  },
];

export default function CompanyGroup() {
  return (
    <svg className="company-group" viewBox="0 0 672 309" role="img"
      aria-label="Our group of companies. KGS connects InfyStrat in South Africa and StratNex in India for IT services and solutions, and GTV Power for power and energy.">
      <rect width="672" height="309" fill="white" />
      <text x="340" y="27" textAnchor="middle" fontSize="24" fontWeight="800" fill="#082b78">
        OUR <tspan fill="#006ce1">GROUP OF COMPANIES</tspan>
      </text>
      <g stroke="#0067ed" strokeWidth="2.5" fill="white">
        <path d="M196 125H499" />
        <circle cx="230" cy="125" r="5" />
        <circle cx="465" cy="125" r="5" />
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
        <image href="/images/logo-kgs-transparent.png" x="-75" y="-49" width="150" height="100" />
      </g>
      {companies.map(({name, country, x, left, colors, logo, services}) => (
        <g key={name} className="group-branch">
          <g transform={`translate(${x} 125)`}>
            <circle r="43" fill="white" stroke="#d6dff3" strokeWidth="6" />
            {colors.map((color, i) => (
              <circle key={i} r="45" fill="none" stroke={color} strokeWidth="3.5"
                strokeDasharray="68 215" strokeLinecap="round" transform={`rotate(${199 + i * 108})`} />
            ))}
            <image href={`/images/${logo}`} x="-34" y="-28" width="68" height="55" />
          </g>
          <g transform={`translate(${left} 174)`}>
            <rect width="218" height="113" rx="10" fill="white" stroke="#006cff" />
            <text textAnchor="middle" fontWeight="700" fontSize="13.5">
              <tspan x="109" y="17">IT Services &amp; Solutions</tspan>
              <tspan x="109" y="33">({country})</tspan>
            </text>
            {services.map((service, i) => (
              <text key={service} fontSize="12" fontWeight="600" fill="#0067df">
                <tspan x="5" y={52 + i * 21}>•</tspan>
                <tspan x="15" textLength={service.length > 27 ? 195 : undefined} lengthAdjust="spacingAndGlyphs">
                  {service.replace(" & Support", "")}
                </tspan>
                {service.endsWith(" & Support") && <tspan x="15" dy="14">&amp; Support</tspan>}
              </text>
            ))}
          </g>
        </g>
      ))}
      <g className="group-branch">
        <rect x="298" y="232" width="98" height="50" rx="9" stroke="#51b400" strokeWidth="1.6" fill="white" />
        <image href="/images/gtvp.svg" x="306" y="239" width="82" height="37" />
        <rect x="247" y="278" width="196" height="26" rx="8" fill="#0069df" />
        <text x="345" y="295" fontSize="13" fontWeight="700" textAnchor="middle" fill="white">Power &amp; Energy Business</text>
      </g>
    </svg>
  );
}
