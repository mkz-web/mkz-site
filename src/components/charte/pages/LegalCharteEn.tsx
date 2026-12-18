// Pages légales anglaises à la nouvelle charte (22/10/2026) : gabarit des pages légales de la
// maquette codée du 20/10/2026 (en-tête sobre, sommaire collant, colonne de lecture), textes
// repris à l'identique de LegalContentEn.tsx.
//
// ⚠️ Traductions de courtoisie : la version française fait foi (LCEN et RGPD s'appliquent à une
// société française), chaque page le dit et pointe vers l'originale. Hébergeur : Cloudflare
// Pages, aligné sur les pages françaises ; la LCEN art. 6-III-1 d) impose son nom, son adresse ET
// son téléphone : ne pas retirer la ligne « Phone ». Les liens vers les pages françaises sont des
// <a> simples (autre root layout).
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import ChartePage from "../ChartePage";
import "../metier.css";
import "../pages.css";

type Section = { id: string; titre: string; contenu: ReactNode };

function PageLegale({ chemin, titre, intro, sections }: { chemin: string; titre: string; intro: ReactNode; sections: Section[] }) {
  return (
    <ChartePage chemin={chemin} classes="page-annexe page-clair" locale="en">
      {/* EN-TÊTE · sobre et centré, comme les articles */}
      <header className="legal-tete" data-theme="clair">
        <div className="enveloppe legal-tete__in">
          <nav className="ariane" aria-label="Breadcrumb"><Link href="/en/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">{titre}</span></nav>
          <h1>{titre}</h1>
          <p className="legal-tete__intro">{intro}</p>
        </div>
      </header>

      {/* CORPS · sommaire collant à gauche, colonne de lecture à droite (gabarit des articles) */}
      <div className="enveloppe art-corps">
        <aside className="art-cote">
          <nav className="art-sommaire" aria-label="On this page"><details open><summary>On this page</summary><ol>
            {sections.map((s) => <li key={s.id}><a href={"#" + s.id}>{s.titre}</a></li>)}
          </ol></details></nav>
        </aside>
        <div className="lecture legal-texte">
          {sections.map((s) => (
            <Fragment key={s.id}>
              <h2 id={s.id}>{s.titre}</h2>
              {s.contenu}
            </Fragment>
          ))}
        </div>
      </div>
    </ChartePage>
  );
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function LegalNoticeCharteEn() {
  return (
    <PageLegale
      chemin="/en/legal-notice/"
      titre="Legal notice"
      intro={<>This is a courtesy translation. The <a href="/mentions-legales/" hrefLang="fr" lang="fr">French version</a> is the legally binding one, as MKZ is a French company subject to French law.</>}
      sections={[
        {
          id: "site-publisher",
          titre: "Site publisher",
          contenu: (
            <div className="legal-fiche">
              <p><strong>MKZ</strong>, SAS à associé unique (single-shareholder simplified joint-stock company), share capital €1,000</p>
              <p>SIRET: 983 662 784 00013</p>
              <p>Trade register: RCS Meaux 983 662 784, France</p>
              <p>EU VAT number: FR44983662784</p>
              <p>Activity: IT systems and software consulting</p>
              <p>Registered office: 1 rue Françoise Sagan, 77230 Dammartin-en-Goële, France</p>
              <p>Phone: +33 7 69 09 39 09</p>
              <p>Email: <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a></p>
              <p>Publication director: Mickaël Leclerc, President</p>
            </div>
          ),
        },
        {
          id: "hosting",
          titre: "Hosting",
          contenu: (
            <div className="legal-fiche">
              <p><strong>Cloudflare, Inc.</strong> (Cloudflare Pages)</p>
              <p>101 Townsend St, San Francisco, CA 94107, United States</p>
              <p>Phone: +1 650 319 8930</p>
              <p>Website: <a href="https://www.cloudflare.com" {...ext}>www.cloudflare.com</a></p>
            </div>
          ),
        },
        {
          id: "intellectual-property",
          titre: "Intellectual property",
          contenu: (
            <p>All content on this site (text, images, graphics, logo, icons, audio, software) is the exclusive property of MKZ, with the exception of trademarks, logos or content belonging to partner companies or other authors. Any reproduction, distribution, modification, adaptation, retransmission or publication of these elements is strictly prohibited without the prior written consent of MKZ.</p>
          ),
        },
        {
          id: "personal-data",
          titre: "Personal data",
          contenu: (
            <p>Information collected through the contact form is intended solely for MKZ and is used only to answer your enquiry. Under the General Data Protection Regulation (GDPR), you have the right to access, correct and delete data concerning you. To exercise that right, contact us at <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>. Full detail is in the <Link href="/en/privacy-policy/">privacy policy</Link>.</p>
          ),
        },
        {
          id: "cookies",
          titre: "Cookies",
          contenu: (
            <p>With your consent, this site uses Google Analytics 4 and Microsoft Clarity for audience measurement. Unless you accept it in the cookie banner, only technical cookies strictly necessary for the site to function are used. Details are in the <Link href="/en/privacy-policy/">privacy policy</Link>.</p>
          ),
        },
      ]}
    />
  );
}

export function PrivacyCharteEn() {
  return (
    <PageLegale
      chemin="/en/privacy-policy/"
      titre="Privacy policy"
      intro={<>This is a courtesy translation. The <a href="/politique-confidentialite/" hrefLang="fr" lang="fr">French version</a> is the legally binding one, as MKZ is a French company subject to the GDPR under French supervision.</>}
      sections={[
        {
          id: "data-controller",
          titre: "Data controller",
          contenu: (
            <div className="legal-fiche">
              <p><strong>MKZ</strong>, SAS à associé unique, SIRET 983 662 784 00013</p>
              <p>1 rue Françoise Sagan, 77230 Dammartin-en-Goële, France</p>
              <p>Contact: <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a></p>
            </div>
          ),
        },
        {
          id: "data-we-collect",
          titre: "Data we collect",
          contenu: (
            <>
              <p>What you send us yourself: your name, your email address, the subject and the content of your message through the contact form, plus your name and email address if you book a slot. The free SEO audit tool only asks for a public website address; your email is collected there solely if you request the full report and tick the consent box, together with the address of the site scanned. No account, no profiling, no data bought from third parties.</p>
              <p>The site assistant (the &ldquo;A question?&rdquo; button, &ldquo;Une question ?&rdquo; on the French pages) receives the questions you type and, if you ask to be called back, your first name, your email address, your phone number if you give it and the conversation thread (see Site assistant below).</p>
              <p>If you are a business, we may also note your public business contact details in order to write to you (<a href="#business-outreach">business outreach</a>).</p>
              <p>With your consent, given through the cookie banner, we also measure how the site is used (pages viewed, clicks, scrolling) with Google Analytics 4 and Microsoft Clarity, in order to improve it. Microsoft also uses Clarity data for its own purposes, advertising included (<a href="#who-else-sees-it">what Microsoft does with it</a>). Until you accept, these tools are not loaded and no usage data is collected (see the Cookies section below).</p>
            </>
          ),
        },
        {
          id: "why-we-process-it",
          titre: "Why we process it",
          contenu: <p>To answer your enquiry, to send you the audit report you asked for and follow up about it, to answer the questions you put to the site assistant from the published pages, where relevant to prepare a proposal, to offer our services to businesses and, if you accept it in the cookie banner, to measure how the site is used. MKZ uses your data for nothing else: we do not use it for online advertising and we do not sell it.</p>,
        },
        {
          id: "legal-basis",
          titre: "Legal basis",
          contenu: <p>Your consent, given when you submit the contact form or when you accept audience measurement in the cookie banner (GDPR Article 6.1.a), and our legitimate interest in answering a business enquiry and in making our services known to businesses (Article 6.1.f).</p>,
        },
        {
          id: "how-long-we-keep-it",
          titre: "How long we keep it",
          contenu: <p>Three years from our last contact or, for business outreach, from the date we noted your details if you have not replied, after which the data is deleted. If you ask us to delete it sooner, we do so on request.</p>,
        },
        {
          id: "who-else-sees-it",
          titre: "Who else sees it",
          contenu: (
            <>
              <p>Six processors act on behalf of MKZ, and Microsoft receives audience measurement data if you accept it. MKZ does not sell or rent your data.</p>
              <p><strong>Cloudflare, Inc.</strong> hosts and delivers the site (United States). <strong>Web3Forms</strong> (Web3Creative) transmits contact form submissions and audit report requests, and nothing else (India). <strong>Fireflies.ai Corp.</strong> handles online booking if you reserve a slot (United States). <strong>Google Ireland Limited</strong> processes audience measurement data through Google Analytics 4, only after your consent (Ireland, with possible transfer to Google LLC in the United States). <strong>Anthropic Ireland, Limited</strong> writes the answers of the site assistant through the Claude API, from the published pages (Ireland, with processing possibly taking place outside the European Union through its hosting providers). <strong>DataForSEO OÜ</strong> puts questions to an OpenAI model for the free GEO audit tool, available on the French pages (Estonia, with processing possibly taking place outside the European Union through its own providers).</p>
              <p><strong>Microsoft Corporation</strong> (United States) is not a processor acting for MKZ. If you accept audience measurement, Microsoft receives the Microsoft Clarity data and also uses it for its own purposes, under its own responsibility: improving its products and creating profiles, including for advertising. These uses are described in <a href="https://clarity.microsoft.com/terms" {...ext}>the Clarity terms</a> and in <a href="https://privacy.microsoft.com/en-us/privacystatement" {...ext}>the Microsoft privacy statement</a>, which also explains how to exercise your rights with Microsoft. If you refuse, Clarity is not loaded and Microsoft receives no data from this site.</p>
            </>
          ),
        },
        {
          id: "transfers-outside-the-eu",
          titre: "Transfers outside the European Union",
          contenu: (
            <>
              <p>Three of the six processors are established outside the EU: Cloudflare and Fireflies in the United States, Web3Forms in India. The other three are established in the EU but may have data processed outside it: Google Ireland Limited by Google LLC in the United States, Anthropic Ireland, Limited and DataForSEO OÜ by their own providers. Microsoft, which receives the Clarity data, is established in the United States. Using this site may therefore involve transferring personal data outside the European Union. These transfers rely on the safeguards set out in Chapter V of the GDPR: a data processing agreement with each processor (Article&nbsp;28), and the European Commission&rsquo;s Standard Contractual Clauses (Article&nbsp;46).</p>
              <p>Cloudflare, Fireflies, Microsoft and Google LLC are additionally certified under the EU&nbsp;-&nbsp;US Data Privacy Framework, covered by the European Commission adequacy decision of 10&nbsp;July 2023 (Article&nbsp;45). India has no adequacy decision, so the Standard Contractual Clauses are the sole basis for the transfer to Web3Forms; the Anthropic and DataForSEO data processing agreements incorporate them as well. Details are in{" "}
                <a href="https://www.cloudflare.com/trust-hub/gdpr/" {...ext}>Cloudflare&rsquo;s compliance hub</a>,{" "}
                <a href="https://web3forms.com/dpa" {...ext}>the Web3Forms DPA</a>,{" "}
                <a href="https://fireflies.ai/data-processing-agreement" target="_blank" rel="noopener noreferrer nofollow">the Fireflies DPA</a>,{" "}
                <a href="https://privacy.microsoft.com/en-us/privacystatement" {...ext}>the Microsoft privacy statement</a>,{" "}
                <a href="https://business.safety.google/adsprocessorterms/" {...ext}>the Google data processing terms</a>,{" "}
                <a href="https://www.anthropic.com/legal/data-processing-addendum" {...ext}>the Anthropic data processing addendum</a> and{" "}
                <a href="https://dataforseo.com/privacy-policy" {...ext}>the DataForSEO privacy policy</a>.</p>
            </>
          ),
        },
        {
          id: "site-assistant",
          titre: "Site assistant",
          contenu: (
            <>
              <p>The site&rsquo;s question-and-answer assistant, on the English and French pages, is an artificial intelligence service: your questions, with the earlier messages of the same conversation and the address of the page you are on, are sent by our server to the Claude API of Anthropic Ireland, Limited, which writes the answer from the pages published on this site. MKZ does not keep the content of conversations: they disappear when you close the page, and our technical logs only keep operating data (page, status, processing time and volume), never the text. The assistant window is masked for Microsoft Clarity: the text of conversations does not enter its recordings.</p>
              <p>Anthropic deletes the inputs and outputs of its API within 30 days, unless a conversation is flagged for violating its usage policy (up to 2 years) or the law requires otherwise, and does not use them to train its models (
                <a href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data" {...ext}>retention</a>,{" "}
                <a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" {...ext}>model training</a>).</p>
              <p>Please do not type personal data into your questions. To be called back, use the form offered in the assistant: your request goes through Web3Forms, like the contact form, and is kept on the same terms. This processing relies on MKZ&rsquo;s legitimate interest in answering visitors&rsquo; questions from the published content, and on your consent for the call-back request.</p>
              <p>The assistant&rsquo;s answers are written by an artificial intelligence and marked as such. Claude, Anthropic&rsquo;s model, weaves an invisible watermark into the text: it stays when you copy the text elsewhere and contains no information about you (
                <a href="https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content" {...ext}>how the marking works</a>). The page also labels these answers for the software that reads it. On a very short answer, the watermark may not be detectable. For any question about the origin of a text attributed to the assistant, write to <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>.</p>
              <p>If your browser includes a compatible AI agent (proposed WebMCP standard), the site offers it a few tools: search our guides, check a public website, ask the assistant a question, fill in a form. None of these tools sends a message: submitting a form waits for your click. A question your agent asks the assistant is processed like a question typed in the window. The publisher of your browser or agent applies its own privacy policy on its side.</p>
            </>
          ),
        },
        {
          id: "business-outreach",
          titre: "Business outreach",
          contenu: (
            <>
              <p>MKZ may write to businesses to offer its services. We then use the name, business email address and business phone number found on company websites and public listings. This relies on MKZ&rsquo;s legitimate interest in making its services known. These details are kept for three years at most after we noted them or after your last message.</p>
              <p>You can refuse at any time, without giving a reason, by replying &ldquo;no&rdquo; to the message or by writing to <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a>. Your address then joins a refusal list, kept for at least three years, used only to avoid writing to you again.</p>
            </>
          ),
        },
        {
          id: "your-rights",
          titre: "Your rights",
          contenu: <p>You have the right to access, correct, delete, restrict and port your data, and to object to its processing. Email <a href="mailto:contact@mkz-consulting.fr">contact@mkz-consulting.fr</a> and we will answer within 30 days. You may also lodge a complaint with the CNIL, the French data protection authority, at <a href="https://www.cnil.fr" {...ext}>www.cnil.fr</a>.</p>,
        },
        {
          id: "cookies",
          titre: "Cookies",
          contenu: (
            <>
              <p>With your <strong>consent</strong>, this site uses two audience measurement tools that analyse how visitors use the site (pages viewed, clicks, scrolling) in order to improve it: <strong>Google Analytics 4</strong>, which sets the _ga and _ga_* cookies (13-month lifetime, IP address not stored, no advertising signal), and <strong>Microsoft Clarity</strong>, which sets _clck (one year) and _clsk (one day) on this site, plus Microsoft cookies on its own clarity.ms and bing.com domains: MUID and SRM_B (13 months), MR (7 days), ANONCHK (10 minutes) and SM (for the session). Clarity also records how visits unfold (a replay of the pages viewed), without the content of input fields or of the assistant window. Microsoft also uses Clarity data for its own purposes, including creating profiles for advertising (<a href="#who-else-sees-it">what Microsoft does with it</a>).</p>
              <p>These cookies are only set if you accept the corresponding category in the banner shown on your first visit. Without your consent, these tools are not loaded and no measurement cookie is set. You can withdraw your consent at any time through the &ldquo;Manage cookies&rdquo; link in the footer: tracking then stops immediately and the measurement cookies set on this site are deleted. Your choice, consent or refusal, is kept for six months in a technical cookie (mkz-consent) with its date and a random identifier that serves as proof; after that, you are asked again.</p>
              <p>This site shows no advertising. Technical cookies strictly necessary for the site to function, including the storage of your consent choices, may be set without consent under the applicable rules.</p>
            </>
          ),
        },
        {
          id: "security",
          titre: "Security",
          contenu: <p>The site is served over HTTPS only and exported as static files, so there is no database holding your data on the site itself. Messages arrive in an access controlled mailbox.</p>,
        },
        {
          id: "changes",
          titre: "Changes",
          contenu: <p>This policy may be updated. The French version carries the authoritative wording and date of any change.</p>,
        },
      ]}
    />
  );
}
