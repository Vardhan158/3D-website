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

function LogoGrid({ title, names }) {
  return (
    <div className="mt-9">
      <h3 className="mb-5 text-lg text-[#0056b3]">{title}</h3>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {names.map(name => {
          const slug = name.toLowerCase().replaceAll(" ", "-").replaceAll(".", "");
          return (
            <li key={name} className="grid h-24 place-items-center rounded-xl border border-slate-200 bg-white px-5 shadow-sm sm:h-28">
              <img
                src={`/images/partners/${slug}.png`}
                alt={name}
                loading="lazy"
                className="h-14 w-full max-w-40 object-contain"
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
    <section aria-labelledby="partners-heading" className="relative z-10 w-full border-t border-slate-200 bg-[#f8fafc] px-[4vw] py-16">
      <div className="mx-auto max-w-[1200px] text-center">
        <h2 id="partners-heading" className="text-[clamp(28px,3.8vw,48px)] leading-[1.15] tracking-[0.06em] text-[#0b3470] uppercase">
          Our Deployment Partners
        </h2>
        <LogoGrid title="Partner networks" names={partners} />
        <LogoGrid title="Clients" names={clients} />
      </div>
    </section>
  );
}
