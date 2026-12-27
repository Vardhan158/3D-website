import React from "react";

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

function MarqueeRow({ items, speed }) {
  return (
    <div className="relative min-w-0 w-full overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]">
      <div
        className="flex gap-4 w-max animate-[marquee-rtl_var(--speed)_linear_infinite] hover:[animation-play-state:paused]"
        style={{ "--speed": speed }}
      >
        {[...items, ...items, ...items].map((name, index) => {
          const slug = name.toLowerCase().replaceAll(" ", "-").replaceAll(".", "");
          return (
            <div
              key={`${name}-${index}`}
              className="grid h-24 w-[160px] sm:w-[190px] shrink-0 place-items-center rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:border-[#70b62c] hover:shadow-md"
            >
              <img
                src={`/images/partners/${slug}.png`}
                alt={name}
                loading="lazy"
                className="max-h-16 max-w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  if (e.currentTarget.nextSibling) {
                    e.currentTarget.nextSibling.style.display = "block";
                  }
                }}
              />
              <span className="hidden text-xs font-semibold text-[#0b3470] text-center truncate w-full">
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LogoGrid() {
  const totalItems = companies.length;
  const rowSize = Math.ceil(totalItems / 3);
  const row1 = companies.slice(0, rowSize);
  const row2 = companies.slice(rowSize, rowSize * 2);
  const row3 = companies.slice(rowSize * 2);

  return (
    <div className="mt-7 flex min-w-0 flex-col gap-3.5 overflow-x-hidden" role="region" aria-label="Partner networks and clients">
      <MarqueeRow items={row1} speed="38s" />
      <MarqueeRow items={row2} speed="46s" />
      <MarqueeRow items={row3} speed="42s" />
    </div>
  );
}

export function DeploymentPartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="relative z-10 w-full min-w-0 overflow-x-hidden border-t border-slate-200 bg-[#f8fafc] px-[2vw] py-14">
      <div className="mx-auto max-w-[1800px] text-center">
        <h2 id="partners-heading" className="whitespace-nowrap text-[min(5.5vw,48px)] leading-[1.15] tracking-[0.04em] text-[#0b3470] uppercase">
          Our Deployment Partners
        </h2>
        <LogoGrid />
      </div>
    </section>
  );
}
