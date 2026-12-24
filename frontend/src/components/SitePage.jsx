import { SiteFooter } from "./SiteFooter";
import { useRef, useState } from "react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "../index.css";
import { Navbar } from "./Navbar";
import { globalPresence } from "../content/global";
const heading = "mb-3 text-[clamp(28px,3vw,40px)] leading-[1.2] text-balance";
const action = "cursor-pointer rounded-[9px] bg-[#0754a6] px-4 py-2.5 text-sm text-white hover:bg-[#092957]";

export default function SitePage({ children, activePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const contact = useRef(null);
  return (
    <div className="flex min-h-dvh flex-col [--bar-height:clamp(58px,8.4dvh,80px)]">
      <Navbar activePage={activePage} menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        setContactOpen={() => { setMenuOpen(false); contact.current.showModal(); }} />
      <main className="bg-white pt-[var(--bar-height)] text-[#092957] [&_:is(p,li,dd)]:font-normal [&_:is(p,li,dd)]:text-[#354b65] [&_:is(p,li,dd)]:leading-[1.65]">
        {children}
        <dialog className="m-auto w-[min(90%,460px)] rounded-[18px] p-7 text-inherit backdrop:bg-[#092957]/40 [&_a]:my-3.5 [&_a]:block [&_a]:wrap-anywhere [&_a]:text-[#0056b3]" ref={contact} aria-labelledby="contact-heading">
          <h2 className={heading} id="contact-heading">Contact KGS</h2>
          <a href="tel:+919187980031">+91 91879 80031</a>
          <a href="tel:08023143355">080-2314 3355</a>
          <a href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
          <a href={globalPresence.mapUrl}>{globalPresence.address}</a>
          <form method="dialog"><button className={action}>Close</button></form>
        </dialog>
      </main>
      <SiteFooter />
    </div>
  );
}
