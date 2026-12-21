const partners = [
  "Cognizant",
  "Capgemini",
  "Tech Mahindra",
  "IBM",
  "Wipro",
  "Cisco",
  "Infosys",
  "Tata Consultancy Services",
  "LTIMindtree",
  "Accenture",
  "Adobe",
  "HCLTech",
  "Dell",
  "CGI",
  "PwC",
  "Advance Sensing",
  "MHTECHIN",
  "USEReady",
  "Hexaware",
  "NatWest Group",
  "J.P. Morgan",
  "AABSyS",
  "Philips",
  "T-Systems",
  "Quantiphi",
  "Tiger Analytics",
  "Fractal",
  "LatentView",
  "Dailyhunt",
  "4Teal",
  "Partner logo from Data Engineering guide page 7",
  "FirstHive",
  "Ada",
  "Confluent",
  "MuleSoft",
];

const clients = [
  "MTN",
  "STANLIB",
  "Standard Bank",
  "Liberty",
  "RMS Retail Merchant Services",
  "Nedbank Group",
  "W1TTY",
  "American Hospital Clinics",
  "Media City Qatar",
  "Client logo from guide page 2",
  "Old Mutual",
  "MOSIP",
  "Salam Technology",
  "Ooredoo",
  "Mind Stream",
  "Syngene",
  "AirtelTigo",
  "Sequence Cyber",
  "IAPPS",
];

const companies = partners.flatMap((name, index) =>
  index < clients.length ? [name, clients[index]] : [name]
);

function LogoGrid() {
  return (
    <div className="mt-7 overflow-x-auto pb-3" role="region" aria-label="Partner networks and clients" tabIndex={0}>
      <ul className="grid grid-flow-col grid-rows-3 auto-cols-[minmax(92px,1fr)] gap-1.5 xl:auto-cols-fr">
        {companies.map(name => {
          const slug = name.toLowerCase().replaceAll(" ", "-").replaceAll(".", "");
          return (
            <li key={name} className="grid h-16 min-w-0 place-items-center rounded-lg border border-slate-200 bg-white px-1.5">
              <img
                src={`/images/partners/${slug}.png`}
                alt={name}
                loading="lazy"
                className="h-10 w-full min-w-0 object-contain"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DeploymentPartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="relative z-10 w-full border-t border-slate-200 bg-[#f8fafc] px-[2vw] py-12">
      <div className="mx-auto max-w-[1800px] text-center">
        <h2 id="partners-heading" className="whitespace-nowrap text-[min(5.5vw,48px)] leading-[1.15] tracking-[0.04em] text-[#0b3470] uppercase">
          Our Deployment Partners
        </h2>
        <LogoGrid />
      </div>
    </section>
  );
}
