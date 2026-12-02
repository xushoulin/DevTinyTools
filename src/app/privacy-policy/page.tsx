import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ADSENSE_SCRIPT_ENABLED, ADSERVING_ENABLED } from "@/lib/ads";
import { ANALYTICS_ENABLED, GA_MEASUREMENT_ID } from "@/lib/analytics";
import { pageMetadata } from "@/lib/metadata";
import { PRIVACY_LAST_UPDATED, SITE_NAME } from "@/lib/site";

/**
 * The advertising and analytics wording below is driven by the same constants
 * that emit the AdSense and gtag.js <script> tags, so this page cannot claim
 * "no advertising code" or "no analytics" while those loaders are present in
 * the HTML — and cannot describe live tracking before it exists.
 */
const ADSENSE_ACTIVE = ADSENSE_SCRIPT_ENABLED;
const ADSERVING_ACTIVE = ADSERVING_ENABLED;
const ANALYTICS_ACTIVE = ANALYTICS_ENABLED;

const adsPolicyParagraph = ADSERVING_ACTIVE
  ? "This site displays advertisements through Google AdSense. Google and its partners may use cookies or similar technologies to serve and measure them, and may process data as described in"
  : "This site loads the Google AdSense loader script so that Google can verify ownership of the domain and review the site for advertising. No ad unit is displayed yet: the reserved positions render nothing until an ad unit id is configured. When ads are enabled, Google and its partners may use cookies or similar technologies to serve and measure them, and may process data as described in";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: ANALYTICS_ACTIVE
    ? ADSERVING_ACTIVE
      ? "How DevTinyTools handles data: JSON is processed locally in your browser. Google AdSense ads and Google Analytics are active and both may set cookies."
      : "How DevTinyTools handles data: JSON is processed locally in your browser, and the only third-party scripts are Google AdSense and Google Analytics."
    : ADSERVING_ACTIVE
      ? "How DevTinyTools handles data: JSON is processed locally in your browser, and Google AdSense ads are displayed and may set cookies."
      : ADSENSE_ACTIVE
        ? "How DevTinyTools handles data: JSON is processed locally in your browser, and the only third-party script on the site is the Google AdSense loader."
        : "How DevTinyTools handles data: JSON is processed locally in your browser, and the site does not use analytics, advertising cookies or accounts.",
  path: "/privacy-policy",
});

const SECTIONS = [
  { id: "input", label: "What happens to your input" },
  { id: "not-collected", label: "Information not collected" },
  { id: "pro", label: "Pro licence and payments" },
  { id: "logs", label: "Server logs" },
  { id: "storage", label: "Cookies and local storage" },
  { id: "analytics", label: "Analytics" },
  { id: "ads", label: "Advertising" },
  { id: "third-parties", label: "Third-party links" },
  { id: "children", label: "Children" },
  { id: "choices", label: "Your choices" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: {PRIVACY_LAST_UPDATED}</p>

      <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <h2 className="text-sm font-semibold text-emerald-900">In short</h2>
        <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-emerald-900">
          <li>JSON you paste is processed inside your browser and is never uploaded.</li>
          <li>
            There are no accounts or user profiles. An optional paid Pro licence is
            stored in this browser only — see section 3.
          </li>
          <li>
            This site sets no cookies of its own. The only local value it stores is
            an activated Pro licence key, if you buy one.
            {ANALYTICS_ACTIVE && ADSENSE_ACTIVE
              ? ADSERVING_ACTIVE
                ? " Google AdSense ads and Google Analytics are both active, and each may set its own cookies — see section 5."
                : " Google AdSense and Google Analytics are both loaded, and each may set its own cookies — see section 5."
              : ANALYTICS_ACTIVE
                ? " Google Analytics is loaded and may set its own cookies — see section 5."
                : ADSENSE_ACTIVE
                  ? " Google AdSense is loaded to verify the site, and Google may set its own cookies — see section 5."
                  : ""}
          </li>
          <li>
            {ANALYTICS_ACTIVE
              ? `Google Analytics 4 records aggregate page views and referrers so the tools can be improved. It never receives anything you paste into a tool. ${ADSERVING_ACTIVE ? "Ads are displayed through Google AdSense." : "No ad unit is displayed yet."}`
              : ADSENSE_ACTIVE
                ? `No analytics service is installed. The only third-party script is Google AdSense; ${ADSERVING_ACTIVE ? "ads are displayed." : "no ad unit is displayed yet."}`
                : "No analytics and no advertising code are currently active. If that changes, this policy will be updated before the change goes live."}
          </li>
        </ul>
      </div>

      <article className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">
        <section id="input">
          <h2 className="text-lg font-semibold text-slate-900">1. What happens to your input</h2>
          <p className="mt-2">
            The JSON tools on this site run entirely in the browser using the built-in JSON
            parser and serializer. When you press Format, Minify or Validate, the text in the
            editor is read from the page, processed in memory, and written back to the same
            page. No network request carries that text anywhere.
          </p>
          <p className="mt-2">
            The tools also do not place your input in the page URL, in a cookie, in
            localStorage or sessionStorage, or in any analytics event. If you download a
            result, the file is created locally by your browser and saved to your device.
          </p>
        </section>

        <section id="not-collected">
          <h2 className="text-lg font-semibold text-slate-900">
            2. Information not collected
          </h2>
          <p className="mt-2">
            This site does not ask for, and does not collect: names, email addresses, account
            credentials, the contents of the tool editors, or any profile information. There
            is no sign-up form and no newsletter.
          </p>
          <p className="mt-2">
            Payment details are never collected by this site. If you buy Pro, the purchase
            is handled entirely by Lemon Squeezy as merchant of record; this site receives
            only an activation result, never a card number or billing address. See section 3.
          </p>
        </section>

        <section id="pro">
          <h2 className="text-lg font-semibold text-slate-900">3. Pro licence and payments</h2>
          <p className="mt-2">
            Some tools offer an optional Pro tier with higher limits. It is a one-time
            licence key, not a subscription and not an account. The checkout is hosted by
            Lemon Squeezy, which acts as merchant of record: it collects payment, handles VAT
            and sales tax, and applies its own{" "}
            <a
              href="https://www.lemonsqueezy.com/privacy"
              rel="noopener noreferrer"
              target="_blank"
              className="text-blue-700 underline underline-offset-2"
            >
              privacy policy
            </a>
            . This site never sees or stores your payment details.
          </p>
          <p className="mt-2">
            When you activate a licence key, the key, an instance identifier and an
            activation timestamp are validated against the Lemon Squeezy API and then saved
            in this browser&apos;s <code>localStorage</code>. That is the only thing this
            site&apos;s own code writes to local storage. It stays on your device, is never
            uploaded to this site, and can be removed at any time by clearing site data or
            using the deactivate control in the licence dialog.
          </p>
          <p className="mt-2">
            The licence unlocks higher processing limits in the browser; it does not change
            how your JSON is handled. Purchased data is still processed locally and is never
            uploaded. Refund terms are described on the{" "}
            <Link href="/refund" className="text-blue-700 underline underline-offset-2">
              refund page
            </Link>
            , and the terms of sale are on the{" "}
            <Link href="/terms" className="text-blue-700 underline underline-offset-2">
              terms page
            </Link>
            .
          </p>
        </section>

        <section id="logs">
          <h2 className="text-lg font-semibold text-slate-900">4. Server logs</h2>
          <p className="mt-2">
            The site is served as static pages by a hosting provider. Like any web host, that
            provider may record standard technical data for each request — IP address, user
            agent, timestamp, requested URL and response status — for security, abuse
            prevention and aggregate traffic measurement. Those records are generated by the
            hosting infrastructure, are not linked to anything you type into a tool, and are
            retained according to the provider&apos;s own policies.
          </p>
        </section>

        <section id="storage">
          <h2 className="text-lg font-semibold text-slate-900">
            5. Cookies and local storage
          </h2>
          <p className="mt-2">
            This site&apos;s own code sets no cookies and writes nothing to
            sessionStorage, and the only value it stores in localStorage is an activated
            Pro licence key (section 3). Your editor contents are never stored.
          </p>
          {ADSENSE_ACTIVE ? (
            <p className="mt-2">
              {ADSERVING_ACTIVE
                ? "Google AdSense is loaded and displays ads on this site. Through it, Google may set or read cookies in your browser and receive technical "
                : "One third-party script is loaded for advertising: the Google AdSense loader. Through it, Google may set or read cookies in your browser and receive technical "}
              data such as your IP address and user agent, which it uses for ad delivery,
              frequency capping, fraud prevention and measurement. Those cookies belong to
              Google, not to this site, and are covered by Google&apos;s own policies. No
              personalised advertising is served in regions that require prior consent; that
              choice is handled by Google&apos;s consent management tools in AdSense.
            </p>
          ) : null}
          {ANALYTICS_ACTIVE ? (
            <>
              <p className="mt-2">
                A second third-party script is loaded for measurement: Google Analytics 4.
                Outside the EEA, the United Kingdom and Switzerland it stores a persistent
                client identifier in the first-party cookies <code>_ga</code> and{" "}
                <code>_ga_&lt;container&gt;</code> so repeat visits can be told apart. Those
                cookies are set on this domain on Google&apos;s behalf and expire after about
                two years.
              </p>
              <p className="mt-2">
                Inside the EEA, the United Kingdom and Switzerland, Consent Mode sets analytics
                storage to &quot;denied&quot; by default. In those regions the tag sends
                cookieless pings — no <code>_ga</code> cookie is written and no identifier is
                stored on your device until consent is granted.
              </p>
            </>
          ) : null}
          {!ADSENSE_ACTIVE && !ANALYTICS_ACTIVE ? (
            <p className="mt-2">
              No consent banner is shown because there is currently nothing to consent to. If
              cookies are introduced later — for example with an advertising partner or an
              analytics service — this section will be rewritten and a consent mechanism added
              where required by law.
            </p>
          ) : null}
        </section>

        <section id="analytics">
          <h2 className="text-lg font-semibold text-slate-900">6. Analytics</h2>
          {GA_MEASUREMENT_ID ? (
            <>
              <p className="mt-2">
                This site uses Google Analytics 4, measurement id{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-[12px]">
                  {GA_MEASUREMENT_ID}
                </code>
                . It records aggregate usage: the page path you visited, the referring site,
                an approximate location derived from your IP address (IP anonymisation is
                enabled), your browser and device type, and basic interaction events such as
                which tool you opened.
              </p>
              <p className="mt-2">
                It does not record what you type or paste into a tool. The editors never send
                their contents anywhere, so no analytics event can carry them.
              </p>
              <p className="mt-2">
                Advertising features are switched off for this tag: Google Signals and ad
                personalisation signals are both disabled, so Analytics data is not joined to
                advertising profiles. Event data ages out automatically according to the
                retention period configured on the property.
              </p>
              <p className="mt-2">
                To opt out, install the{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
                , block <code>googletagmanager.com</code> with an extension, or browse in a
                private window. Google&apos;s handling is described in the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google Privacy Policy
                </a>
                .
              </p>
            </>
          ) : (
            <p className="mt-2">
              No analytics or session-recording service is installed. The site does not use
              Google Analytics, Plausible, or any comparable product today. Should analytics be
              added, this policy will list the provider, what it measures and how to opt out
              before it is enabled.
            </p>
          )}
        </section>

        <section id="ads">
          <h2 className="text-lg font-semibold text-slate-900">7. Advertising</h2>
          {ADSENSE_ACTIVE ? (
            <>
              <p className="mt-2">
                {adsPolicyParagraph}{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google&apos;s advertising policies
                </a>
                . You can review and adjust personalised advertising settings through{" "}
                <a
                  href="https://myadcenter.google.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google My Ad Center
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p className="mt-2">
                The site currently displays no advertising, and no advertising code is
                loaded. There are reserved positions in the layout for future use, but those
                positions render nothing while advertising is disabled — an empty
                placeholder is not shown.
              </p>
              <p className="mt-2">
                If advertising is introduced, it will most likely be Google AdSense. In that
                case Google and its partners may use cookies or similar technologies to serve
                and measure ads, and may process data as described in{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google&apos;s advertising policies
                </a>
                . You can review and adjust personalised advertising settings through{" "}
                <a
                  href="https://myadcenter.google.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-blue-700 underline underline-offset-2"
                >
                  Google My Ad Center
                </a>
                . This paragraph describes a possible future state, not a current practice.
              </p>
            </>
          )}
        </section>

        <section id="third-parties">
          <h2 className="text-lg font-semibold text-slate-900">8. Third-party links</h2>
          <p className="mt-2">
            Some pages link to external resources, such as documentation or specifications.
            Those sites have their own privacy policies, and this one does not cover them.
            Following a link is entirely your choice.
          </p>
        </section>

        <section id="children">
          <h2 className="text-lg font-semibold text-slate-900">9. Children</h2>
          <p className="mt-2">
            This site is aimed at software developers and is not directed at children. It does
            not knowingly collect personal information from anyone, including children under
            13.
          </p>
        </section>

        <section id="choices">
          <h2 className="text-lg font-semibold text-slate-900">10. Your choices</h2>
          <p className="mt-2">
            Because the tools do not collect personal data, there is no profile to access
            or delete. The one local value this site&apos;s own code stores is an activated Pro
            licence key (section 3); you can remove it with the deactivate control in the
            licence dialog or by clearing site data. You can use the tools without providing
            any information at all. Standard browser controls — blocking scripts, clearing
            site data, using a private window — apply as they would on any other site.
          </p>
        </section>

        <section id="changes">
          <h2 className="text-lg font-semibold text-slate-900">11. Changes to this policy</h2>
          <p className="mt-2">
            Any material change — adding analytics, enabling advertising, introducing accounts
            — will be reflected here, and the date at the top of the page will be updated. The
            policy is written to describe what the code actually does, so it changes only when
            the code does.
          </p>
        </section>

        <section id="contact">
          <h2 className="text-lg font-semibold text-slate-900">12. Contact</h2>
          <p className="mt-2">
            Questions about this policy can go to the address listed on the{" "}
            <Link href="/contact" className="text-blue-700 underline underline-offset-2">
              contact page
            </Link>
            . General information about the site is on the{" "}
            <Link href="/about" className="text-blue-700 underline underline-offset-2">
              about page
            </Link>
            .
          </p>
        </section>

        <nav aria-label="Policy sections" className="border-t border-slate-200 pt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Sections
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-slate-600 hover:text-slate-900 hover:underline"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-slate-500">
          {SITE_NAME} provides tools on an as-is basis. This page is a description of current
          practice, not legal advice.
        </p>
      </article>
    </div>
  );
}
