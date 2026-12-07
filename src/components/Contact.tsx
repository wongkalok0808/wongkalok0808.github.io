import { Download, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-16 md:py-24">
      <div className="mx-auto w-[90%]">
        <h2 className="font-display text-3xl font-semibold text-brown-deep md:text-[2.5rem]">
          Contact Me
        </h2>

        <ul className="mt-8 space-y-5">
          <li>
            <a
              href="tel:+85266079842"
              className="inline-flex items-center gap-3 text-[15px] text-brown-deep transition hover:text-brown"
            >
              <Phone size={18} className="shrink-0 text-brown" strokeWidth={1.8} />
              +852 6607 9842
            </a>
          </li>
          <li>
            <a
              href="mailto:wongkalok0808@gmail.com"
              className="inline-flex items-center gap-3 text-[15px] text-brown-deep transition hover:text-brown"
            >
              <Mail size={18} className="shrink-0 text-brown" strokeWidth={1.8} />
              wongkalok0808@gmail.com
            </a>
          </li>
        </ul>

        <a
          href="/Isabel_Wong_CV.pdf"
          className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-brown px-6 py-3.5 text-sm font-semibold text-white shadow-softer transition hover:bg-brown-dark"
        >
          <Download size={17} strokeWidth={1.8} />
          Download PDF Resume (CV)
        </a>
      </div>
    </section>
  );
}
