import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cookie,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Lock,
  ArrowLeft,
  FileText,
} from "lucide-react";
import ContourSvg from "@/components/ContourSvg";
import { studioFacts } from "@/data/nurseries";

export const metadata = {
  title: "Privacy Policy | Star Gardens — Landscape Architecture & Design Studio",
  description:
    "How Star Gardens handles personal information, project briefs, WhatsApp enquiries, and cookies on www.stargardens.in.",
};

interface PolicySection {
  id: string;
  number: string;
  title: string;
}

const SECTIONS: PolicySection[] = [
  { id: "information-we-collect", number: "01", title: "Information we collect" },
  { id: "how-we-use", number: "02", title: "How we use your information" },
  { id: "whatsapp-and-recipients", number: "03", title: "WhatsApp and other recipients" },
  { id: "cookies", number: "04", title: "Cookies & similar technologies" },
  { id: "retention", number: "05", title: "How long we keep it" },
  { id: "protection", number: "06", title: "How we protect your information" },
  { id: "your-choices", number: "07", title: "Your choices & privacy requests" },
  { id: "grievance-contact", number: "08", title: "Privacy & grievance contact" },
  { id: "changes", number: "09", title: "Changes to this policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-20 bg-white text-[#121814]">
      {/* Editorial Header */}
      <section className="relative py-14 sm:py-20 border-b border-[#E5EBE6] bg-[#F8FAF7] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <ContourSvg className="w-full h-full" />
        </div>
        <div className="absolute inset-0 arch-grid-mosaic pointer-events-none opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#D4DFD7] rounded-full text-[11px] font-mono uppercase tracking-wider text-[#193D2B] font-semibold shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#286746]" />
                Privacy &amp; Data Notice
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-white/80 border border-[#E5EBE6] rounded-full text-[11px] font-mono text-[#718579]">
                Effective: 30 November 2026
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#121814] font-normal leading-[1.1] tracking-tight">
              Privacy <span className="italic text-[#193D2B]">Policy</span>
            </h1>

            <p className="text-sm sm:text-lg text-[#475E50] font-light leading-relaxed">
              This Privacy Policy explains how <strong className="font-medium text-[#121814]">Star Gardens</strong> (&ldquo;Star Gardens&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), operating from {studioFacts.headquarters}, handles personal information when you visit <span className="font-mono text-xs sm:text-sm text-[#193D2B]">www.stargardens.in</span>, request a consultation, or contact us about our services.
            </p>
          </div>

          {/* 3 Clean Summary Highlights */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 bg-white border border-[#E5EBE6] rounded-2xl shadow-2xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F8FAF7] border border-[#D4DFD7] flex items-center justify-center shrink-0 text-[#193D2B]">
                <Cookie className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-base text-[#121814]">Zero Ad Trackers</h2>
                <p className="text-xs text-[#475E50] mt-0.5 leading-relaxed">
                  No third-party advertising tags or behavioural analytics cookies.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white border border-[#E5EBE6] rounded-2xl shadow-2xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F8FAF7] border border-[#D4DFD7] flex items-center justify-center shrink-0 text-[#193D2B]">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-base text-[#121814]">Transparent Briefs</h2>
                <p className="text-xs text-[#475E50] mt-0.5 leading-relaxed">
                  Review your project brief in WhatsApp before you choose to send it.
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-white border border-[#E5EBE6] rounded-2xl shadow-2xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#F8FAF7] border border-[#D4DFD7] flex items-center justify-center shrink-0 text-[#193D2B]">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-base text-[#121814]">Project-Only Use</h2>
                <p className="text-xs text-[#475E50] mt-0.5 leading-relaxed">
                  Used strictly for consultations, proposals, and delivering your landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Table of Contents & Quick Contact */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="p-5 sm:p-6 bg-[#FAF8F5] border border-[#E5EBE6] rounded-2xl">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#193D2B] font-bold block mb-4">
                Contents
              </span>
              <nav aria-label="Privacy policy sections">
                <ul className="space-y-2">
                  {SECTIONS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="flex items-center gap-3 py-1.5 text-xs sm:text-sm text-[#475E50] hover:text-[#193D2B] transition-colors group"
                      >
                        <span className="font-mono text-[11px] text-[#718579] group-hover:text-[#193D2B] font-semibold">
                          {s.number}
                        </span>
                        <span className="group-hover:translate-x-0.5 transition-transform">
                          {s.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="p-5 sm:p-6 bg-[#193D2B] text-white rounded-2xl space-y-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E8F5C4] font-bold block">
                Privacy &amp; Grievance Desk
              </span>
              <p className="font-serif text-xl">{studioFacts.contactPerson}</p>
              <p className="text-xs text-[#D4DFD7] leading-relaxed">
                Studio Director · Star Gardens, {studioFacts.headquarters}
              </p>
              <div className="pt-2 space-y-2 text-xs font-mono">
                <a
                  href={`mailto:${studioFacts.email}?subject=Privacy%20Request%20%E2%80%94%20Star%20Gardens`}
                  className="flex items-center gap-2 text-[#E8F5C4] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{studioFacts.email}</span>
                </a>
                <a
                  href={`tel:${studioFacts.phone.replace(/[\s-]/g, "")}`}
                  className="flex items-center gap-2 text-[#D4DFD7] hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{studioFacts.phone}</span>
                </a>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#193D2B] hover:text-[#286746] font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Star Gardens Home</span>
            </Link>
          </aside>

          {/* Editorial Policy Sections */}
          <div className="lg:col-span-8 space-y-8">
            {/* 1. Information we collect */}
            <article id="information-we-collect" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  01
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  Information we collect
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                <p>
                  <strong className="text-[#121814]">Contact details.</strong> When you send a project brief, we receive your full name, phone or WhatsApp number, and work email if you choose to provide it. If you contact us by phone, email, or WhatsApp, we receive the contact details and information you provide through that channel.
                </p>
                <p>
                  <strong className="text-[#121814]">Project details.</strong> These may include your project city or site location, project sector, preferred engagement model, and a description of your site and requirements. If you share site photographs, architectural drawings, or other project files by email or WhatsApp, we receive those materials as well. Please share only files you are authorised to provide.
                </p>
                <p>
                  <strong className="text-[#121814]">Website information.</strong> Our hosting infrastructure may process standard technical request information (such as your IP address, browser type, device information, and server request logs) to deliver pages securely, protect against abuse, and diagnose technical issues.
                </p>
                <p className="p-3.5 bg-[#FAF8F5] border border-[#E5EBE6] rounded-xl text-xs sm:text-sm text-[#475E50]">
                  The project brief asks for a name, phone number, project city or location, project sector, and engagement model. You can leave the work email field blank. You can also contact the studio directly using the details on our{" "}
                  <Link href="/contact" className="text-[#193D2B] font-medium underline hover:text-[#286746]">
                    Contact page
                  </Link>
                  .
                </p>
              </div>
            </article>

            {/* 2. How we use your information */}
            <article id="how-we-use" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  02
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  How we use your information
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                <p>
                  We use your contact and project details to respond to enquiries, understand your requirements, arrange calls or site visits, and prepare proposals or quotations. If you engage us, we use the information needed to coordinate and deliver your project or services and to manage related communications and records. This includes landscape design and execution, maintenance (AMC), plant rentals, workshops, and CSR plantation enquiries, as applicable.
                </p>
                <p>
                  We may also use relevant information to protect our website and records, resolve disputes, and meet legal obligations. We do not run automated promotional email lists or unsolicited marketing campaigns from this website—our communications are directly related to your enquiries and active projects.
                </p>
              </div>
            </article>

            {/* 3. WhatsApp and other recipients */}
            <article id="whatsapp-and-recipients" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  03
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  WhatsApp and other recipients
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                <p>
                  The &ldquo;Send Project Brief Directly to WhatsApp&rdquo; button opens WhatsApp with the information entered in the form so you can review the message and send it to Star Gardens. In parallel, a copy of the submitted enquiry brief is recorded by our website backend so our studio team can track and follow up on requests reliably. If you send photographs or drawings through WhatsApp, we handle them as part of your project enquiry. WhatsApp handles information on its platform under its own{" "}
                  <a
                    href="https://www.whatsapp.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#193D2B] font-medium underline hover:text-[#286746]"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
                <p>
                  We share relevant information with authorised Star Gardens team members and with hosting or infrastructure providers that help us operate the website and manage enquiry records. Where a project requires external consultants or contractors, we may share only the contact details or project materials they need for their work. We may also disclose information when required by applicable law or a lawful order.
                </p>
                <p className="text-xs sm:text-sm text-[#718579]">
                  Note: The Client CRM Portal link in the footer does not currently connect to an external third-party portal; active client servicing requests are handled directly by your studio coordinator via WhatsApp or email.
                </p>
              </div>
            </article>

            {/* 4. Cookies and similar technologies */}
            <article id="cookies" className="p-6 sm:p-8 bg-[#F8FAF7] border border-[#D4DFD7] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#193D2B] bg-white border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  04
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  Cookies &amp; similar technologies
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                <p>
                  Based on our website&rsquo;s verified configuration, <strong className="text-[#121814]">www.stargardens.in does not use any third-party analytics scripts, advertising tags, or tracking pixels.</strong>
                </p>
                <p>
                  We use only a single strictly functional preference mechanism—stored across a browser cookie (<code className="text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5EBE6] text-[#193D2B]">sg_welcome_seen</code>, expiring after 6 hours), <code className="text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5EBE6] text-[#193D2B]">localStorage</code> (<code className="text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5EBE6] text-[#193D2B]">sg_welcome_seen_until</code>), and <code className="text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5EBE6] text-[#193D2B]">sessionStorage</code> (<code className="text-xs font-mono bg-white px-1.5 py-0.5 rounded border border-[#E5EBE6] text-[#193D2B]">sg_welcome_session_seen</code>)—solely to remember whether you have already seen the welcome screen so it does not replay on every page navigation.
                </p>
                <p>
                  You can clear or block cookies and local site storage at any time in your browser settings. Blocking this preference simply means the welcome screen may appear again when you revisit the home page.
                </p>
              </div>
            </article>

            {/* 5. How long we keep your information */}
            <article id="retention" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  05
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  How long we keep your information
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                We retain enquiry records for as long as needed to respond to and follow up on your request. For clients, we keep relevant project and service records for the duration needed to provide our services and meet applicable contractual, accounting, tax, and legal obligations. We may keep relevant records longer where required by law or to resolve a dispute. When information is no longer needed for these purposes, we take reasonable steps to delete it or remove identifying details.
              </p>
            </article>

            {/* 6. How we protect your information */}
            <article id="protection" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  06
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  How we protect your information
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                We take reasonable technical and organisational steps to protect the personal information we hold against unauthorised access, use, disclosure, and loss. These measures include encrypted HTTPS connections across the website, limiting access to enquiry and project records to authorised Star Gardens staff who need them for consultations and project delivery, and avoiding unnecessary third-party tracking scripts.
              </p>
            </article>

            {/* 7. Your choices and privacy requests */}
            <article id="your-choices" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  07
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  Your choices and privacy requests
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                You can email us to ask about the personal information we hold about you, request a correction or deletion, withdraw consent where we rely on it, or raise a privacy grievance. We may need to verify your identity before acting on a request. We handle requests in line with applicable law, including where we are required to retain certain records. If we need particular information to fulfil your request or provide a service, withdrawing consent for that use may affect our ability to do so.
              </p>
            </article>

            {/* 8. Privacy and grievance contact */}
            <article id="grievance-contact" className="p-6 sm:p-8 bg-[#FAF8F5] border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#193D2B] bg-white border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  08
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  Privacy and grievance contact
                </h2>
              </div>

              <p className="text-sm text-[#475E50] leading-relaxed">
                For any questions, access or deletion requests, or privacy grievances, please reach out to our studio contact:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-4 bg-white border border-[#E5EBE6] rounded-xl space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#718579] block">
                    Grievance Contact
                  </span>
                  <p className="font-serif text-base text-[#121814] font-medium">
                    {studioFacts.contactPerson}
                  </p>
                  <span className="text-xs text-[#475E50] block">Studio Director</span>
                </div>

                <a
                  href={`mailto:${studioFacts.email}?subject=Privacy%20%26%20Grievance%20Request`}
                  className="p-4 bg-white border border-[#E5EBE6] hover:border-[#193D2B] rounded-xl space-y-1 transition-colors"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#718579] block">
                    Email
                  </span>
                  <p className="font-mono text-xs sm:text-sm text-[#193D2B] font-semibold break-all">
                    {studioFacts.email}
                  </p>
                  <span className="text-xs text-[#475E50] block">Direct studio inbox</span>
                </a>

                <div className="p-4 bg-white border border-[#E5EBE6] rounded-xl space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#718579] block">
                    Location
                  </span>
                  <p className="font-serif text-base text-[#121814] font-medium flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#193D2B] shrink-0" />
                    <span>Bengaluru</span>
                  </p>
                  <span className="text-xs text-[#475E50] block">{studioFacts.headquarters}</span>
                </div>
              </div>
            </article>

            {/* 9. Changes to this policy */}
            <article id="changes" className="p-6 sm:p-8 bg-white border border-[#E5EBE6] rounded-2xl space-y-4 scroll-mt-28">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#286746] bg-[#F8FAF7] border border-[#D4DFD7] px-2.5 py-0.5 rounded-full">
                  09
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#121814]">
                  Changes to this policy
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-[#475E50] leading-relaxed">
                We publish updates on this page and revise the effective date when this policy changes.
              </p>

              <div className="pt-4 border-t border-[#E5EBE6] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#718579]">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#193D2B]" />
                  <span>Last updated: 30 November 2026</span>
                </span>
                <Link
                  href="/contact"
                  className="text-[#193D2B] font-semibold hover:underline"
                >
                  Contact Studio &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
