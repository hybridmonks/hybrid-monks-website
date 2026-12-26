import type { PageInfo } from "@/components/layout/page";

export type LegalSection = { heading: string; body: (string | string[])[] };
export type LegalDoc = { info: PageInfo; title: string; intro: string; sections: LegalSection[] };

/*
 * Drafts for legal review. {{name}} is filled from src/data/company.ts.
 * The privacy policy describes how the site works today. Update it before adding analytics,
 * advertising tags, chat tools or anything else that stores or shares visitor data.
 */
export const privacy: LegalDoc = {
  info: {
    path: "/privacy-policy/",
    crumb: "Privacy policy",
    title: "Privacy Policy",
    description: "What personal information the Hybrid Monks website collects, why it is used, who receives it and the choices you have.",
  },
  title: "Privacy policy",
  intro: "This policy explains what happens to your information when you use this website or send us an enquiry.",
  sections: [
    { heading: "Who we are", body: ["This website is run by {{legalName}}, trading as Hybrid Monks, of {{address}}. We are responsible for the personal information described here. For any privacy question, email {{email}}."] },
    { heading: "What we collect", body: [
      "When you send a form, we receive the details you enter:",
      ["Your name and email address", "Your company, website and country, where you give them", "The services, type of support and timing you choose", "Your message", "The date and time it was sent, and which form you used"],
      "Our server also uses your IP address for a short time to limit repeated form submissions. Our hosting provider may record standard technical information, such as IP address, browser type and pages requested, to run and secure the website.",
      "Please don't send passwords, payment details or sensitive personal information through our forms.",
    ] },
    { heading: "How we use it", body: [
      "We use enquiry details to reply to you, prepare quotes, discuss working together and keep a record of our conversation. We use technical information to keep the website available and to prevent misuse.",
      "Where the law requires a legal basis, we rely on our legitimate interest in answering enquiries and protecting our website, or on taking steps you ask for before entering into a contract.",
      "We don't sell your personal information.",
    ] },
    { heading: "Cookies and browser storage", body: [
      "This website does not currently set advertising or analytics cookies.",
      "If you choose a service from a menu, your browser remembers that choice for the current tab so the form can be filled in for you. It uses session storage, and is removed when the form loads or the tab is closed.",
    ] },
    { heading: "Who receives it", body: [
      "We share information only with providers that help us run the website and answer enquiries:",
      ["{{hostingProvider}}, which hosts the website", "{{enquiryTool}}, which receives form submissions"],
      "We may also disclose information if the law requires it, or to protect our legal rights.",
    ] },
    { heading: "International transfers", body: ["Our team and providers may handle your information in countries other than your own. Where the law requires protection for these transfers, we use an approved safeguard."] },
    { heading: "How long we keep it", body: ["We keep enquiries for {{enquiryRetention}}, unless we need them for longer because we are working together or the law requires it."] },
    { heading: "Your choices and rights", body: [
      "Depending on where you live, you may have the right to:",
      ["Ask for a copy of your information", "Have it corrected or deleted", "Object to, or limit, how we use it", "Receive it in a portable format", "Complain to your local data protection authority"],
      "Email {{email}} to make a request. We may need to confirm your identity first.",
    ] },
    { heading: "Links to other websites", body: ["Our website may link to other sites. Their own privacy policies apply once you leave ours."] },
    { heading: "Changes to this policy", body: ["If we change how we handle personal information, we will update this page and the date at the top."] },
  ],
};

export const terms: LegalDoc = {
  info: {
    path: "/terms/",
    crumb: "Terms",
    title: "Website Terms of Use",
    description: "The terms that apply when you use the Hybrid Monks website, and how they relate to separate project agreements.",
  },
  title: "Website terms of use",
  intro: "These terms apply to your use of this website. Client work is covered by a separate agreement.",
  sections: [
    { heading: "About these terms", body: ["This website is run by {{legalName}}, trading as Hybrid Monks, of {{address}}. By using the website, you agree to these terms. If you don't agree, please don't use it."] },
    { heading: "Project work", body: ["Nothing on this website is a binding offer to provide services. Scope, price, timeline, revisions, confidentiality and ownership are set out in a separate written agreement before any work starts. If that agreement and these terms conflict, the agreement applies to the work."] },
    { heading: "Information on this website", body: ["We aim to keep the website accurate, but service details can change. Articles and guides are general information, not professional advice for your situation. Illustrations and example requests show how we work, and are not real client projects unless we say so."] },
    { heading: "Results", body: ["We don't guarantee search rankings, advertising results, leads or revenue. These depend on factors outside our control."] },
    { heading: "Using the website fairly", body: [
      "When you use this website, you must not:",
      ["Break the law or infringe anyone's rights", "Try to gain unauthorised access to the website or its systems", "Send malicious code, spam or automated form submissions", "Pretend to be someone else"],
    ] },
    { heading: "Content and trade marks", body: ["We own or have permission to use the content on this website. You may view and share links to it, but you may not copy or republish it for commercial use without our permission. Platform names and logos, such as WordPress and Shopify, belong to their owners. Showing them does not mean those companies endorse us."] },
    { heading: "Information you send us", body: ["Make sure you have the right to share anything you send through our forms, including details about your clients. If something is confidential, ask us about an NDA before sending it. Our privacy policy explains how we handle personal information."] },
    { heading: "Links to other websites", body: ["We are not responsible for the content or availability of websites we link to."] },
    { heading: "Our liability", body: ["The website is provided as it is, and we can't promise it will always be available or free of errors. As far as the law allows, we are not liable for losses that result from using it or relying on its content. Nothing in these terms limits liability that cannot legally be limited."] },
    { heading: "Governing law", body: ["These terms are governed by the laws of {{governingLaw}}. Any mandatory rights you have where you live are not affected."] },
    { heading: "Changes and contact", body: ["We may update these terms, and the latest version will always be on this page. Questions can be sent to {{email}}."] },
  ],
};
