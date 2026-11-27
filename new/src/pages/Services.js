import Navbar from "../sections/Navbar";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";
import serviceIllustrationOne from "../assets/illustration-services.svg";
import serviceIllustrationTwo from "../assets/illustration-services-2.svg";

const services = [
  ["03", "Performance", ["Speed under", "real load"], "We audit speed and stability, find the gaps and recommend optimisations, so responsiveness holds at peak.", "performance"],
  ["04", "Security", ["Certified and", "enterprise-ready"], "Vulnerability testing, access-control checks and secure data handling across tester management.", "security"],
  ["05", "Functional", ["Intended output,", "every input"], "Rigorous validation so there are no confusing misfires for your customers on release day.", "functional"],
];

const Eyebrow = ({ children }) => (
  <p className="text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-accent-brown">
    <span className="font-['DM_Sans'] font-semibold">{children}</span>
  </p>
);

const Bullet = ({ children }) => (
  <li className="flex gap-[11px] text-[16px] leading-6 text-dark-brown md:text-[18px] md:leading-7 lg:text-[20px] lg:leading-8">
    <span aria-hidden="true">-</span>
    <span className="font-['DM_Sans']">{children}</span>
  </li>
);

const ServiceOne = () => (
  <div id="full-cycle-testing" className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] xl:items-center xl:gap-14">
    <div className="flex flex-col gap-5">
      <Eyebrow>01 Full-cycle testing</Eyebrow>
      <h2 className="mt-[12px] text-[40px] lg:text-[48px] leading-none text-dark-brown">
        <span className="font-['Barlow_Condensed'] font-bold uppercase">Owned end to end</span>
      </h2>
      <p className="max-w-[888px] mt-[14px] text-[16px] leading-[24px] text-dark-brown lg:text-[22px]">
        <span className="font-['DM_Sans']">
          We write the strategy, build the cases, run them at each milestone and sign off with you.
          Efficient QA across the whole cycle so you launch without a glitch.
        </span>
      </p>
      <ul className="mt-[22px] space-y-[14px]">
        <Bullet>Test strategy and risk map</Bullet>
        <Bullet>Case design and traceability matrix</Bullet>
        <Bullet>Milestone and release sign-off</Bullet>
      </ul>
    </div>
    <div className="flex items-center justify-center">
      <img src={serviceIllustrationOne} alt="Test automation pipeline" className="h-auto w-full max-w-full xl:order-first" />
    </div>
  </div>
);

const ServiceTwo = () => (
  <div id="automation" className="mt-[99px] flex flex-col-reverse gap-10 xl:grid xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] xl:items-center xl:gap-14">
    <div className="flex items-center justify-center lg:justify-start">
      <img src={serviceIllustrationTwo} alt="Test automation pipeline" className="h-auto w-full max-w-full xl:order-first" />
    </div>
    <div className="flex flex-col gap-5">
      <Eyebrow>02 Test automation</Eyebrow>
      <h2 className="mt-[12px] text-[40px] lg:text-[48px] leading-none text-dark-brown">
        <span className="font-['Barlow_Condensed'] font-bold uppercase">Runs while you sleep</span>
      </h2>
      <p className="mt-[14px] text-[16px] leading-[24px] text-dark-brown lg:text-[22px]">
        <span className="font-['DM_Sans']">
          Precisely engineered scripts catch issues across browsers, performance and regression at speed.
          Wired into your CI, reported where your team already looks.
        </span>
      </p>
      <ul className="mt-[22px] space-y-[14px]">
        <Bullet>Framework build and handover</Bullet>
        <Bullet>CI integration and flake control</Bullet>
        <Bullet>Suite maintenance as the product moves</Bullet>
      </ul>
    </div>
  </div>
);

const ServicesPage = () => (
  <>
    <Navbar />
    <main className="overflow-hidden bg-light-brown text-dark-brown">
      <section className="px-5 pb-[72px] pt-16 md:px-[4vw] md:pb-[100px] md:pt-[95px]">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] xl:items-center xl:gap-[clamp(2rem,5vw,5rem)] xl:py-10">
          <h1 className="text-[clamp(2.5rem,7vw,6.25rem)] leading-[0.88]">
            <span className="font-['Barlow_Condensed'] font-bold uppercase flex flex-col gap-5">
              <span className="block">What we run,</span>
              <span className="block">and what you</span>
              <span className="block">get back</span>
            </span>
          </h1>
          <p className=" max-w-[650px]  text-[16px] leading-[25px] lg:text-[22px]">
            <span className="font-['DM_Sans']">
              Each engagement ships the same three artefacts: a test plan you approve up front, a run
              report you can audit, and defect tickets your engineers can act on without asking us a question.
            </span>
          </p>
        </div>
      </section>

      <section className="px-5 pb-[58px] md:px-[4vw]">
        <ServiceOne />
        <ServiceTwo />
        <div className="mt-[124px] grid gap-10 lg:grid-cols-3 lg:gap-[56px]">
          {services.map(([number, eyebrow, title, body, id]) => (
            <article id={id} key={number} className="flex flex-col gap-[11px]">
              <Eyebrow>{number} {eyebrow}</Eyebrow>
              <h2 className="mt-[12px] text-[30px] lg:text-[40px] leading-[0.97]">
                <span className="font-['Barlow_Condensed'] font-bold uppercase">
                  {title.map((line) => <span className="block" key={line}>{line}</span>)}
                </span>
              </h2>
              <p className="mt-[11px] text-[14px] lg:text-[20px] leading-[22px]">
                <span className="font-['DM_Sans']">{body}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default ServicesPage;
