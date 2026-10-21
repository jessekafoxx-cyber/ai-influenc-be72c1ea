import { TopBanner } from "@/components/TopBanner";
import { Footer } from "@/components/Footer";

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-purple-500/30">
      <TopBanner />

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-5xl text-yellow-500 mb-4 tracking-wide">
          TERMS AND CONDITIONS
        </h1>

        <p className="text-sm text-muted-foreground mb-8">
          Last updated: August 16, 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#c9c9c9]">
          <p>
            These Terms and Conditions (the "Terms") are a legally binding
            agreement between you and Subtasks LLC, registered office 4539 N
            22ND ST, STE R, PHOENIX AZ 85016, United States, trading as AI
            Influencer Publishing (the "Company", "we", "us" or "our"). They
            govern your access to and use of our websites and every associated
            domain, sales page, checkout, order form, member portal,
            application, tool and service we operate (together, the "Sites" and
            "Services").
          </p>

          <p>
            <strong className="text-white">
              By accessing or using any of the Sites, creating an account, or
              completing any purchase, you accept these Terms in full.
            </strong>{" "}
            If you do not agree with these Terms, you must not use the Sites or
            purchase any product. Your acceptance is recorded both through your
            use of the Sites and again at checkout, where submitting payment
            constitutes your express agreement to these Terms, our Privacy
            Policy and our Refund Policy, each of which is incorporated into
            these Terms by reference.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              1. Who We Are And What We Sell
            </h2>
            <p className="mb-4">
              We sell digital information products, educational courses and
              masterclasses, templates, software tools and AI tools,
              subscription memberships, done-for-you ("DFY") services, custom AI
              influencer builds, coaching and mentorship engagements, and other
              digital products and services.
            </p>
            <p>
              The specific inclusions, price and nature of each product are
              described on the relevant sales or checkout page at the time of
              purchase. We may modify, update, improve or retire individual
              features of our products over time, provided the substance of what
              you purchased remains available for the applicable access period.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              2. Eligibility
            </h2>
            <p>
              You must be at least 18 years old and capable of forming a binding
              contract to use the Sites or purchase any product. By purchasing,
              you represent that all information you provide at checkout is
              true, accurate and complete, that the payment method used belongs
              to you or that you are authorized to use it, and that you are
              purchasing for your own use and not on behalf of an undisclosed
              third party.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              3. Accounts And Portal Access
            </h2>
            <p className="mb-4">
              After purchase, you may receive access to our member portal or
              other digital delivery areas associated with AI Influencer
              Publishing.
            </p>
            <p className="mb-4">
              You are responsible for maintaining the confidentiality of your
              login credentials and for all activity that occurs under your
              account. Accounts and purchases are personal to the named buyer
              and are strictly non-transferable.
            </p>
            <p>
              Account sharing, credential resale, unauthorized redistribution,
              and simultaneous access from multiple unrelated parties are
              prohibited. We may suspend or terminate access for fraudulent
              activity, account sharing, scraping or automated extraction of
              content, harassment of our staff, chargebacks made in violation of
              these Terms, or any other material breach of these Terms.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              4. Activity Logging And Records
            </h2>
            <p className="mb-4">
              You acknowledge and agree that we may log and retain records of
              account and portal activity, including logins, session times, IP
              addresses, device and browser information, pages and lessons
              accessed, videos watched, progress recorded, tools used, content
              generated, files downloaded, support conversations and consent
              events.
            </p>
            <p className="mb-4">
              These records are used to operate and improve the Services,
              provide customer support, prevent fraud and abuse, and document
              account activity in the event of a payment dispute, chargeback or
              legal claim.
            </p>
            <p>
              Full details of what we collect and how we use it are provided in
              our Privacy Policy.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              5. Prices, Payment And Billing
            </h2>
            <p className="mb-4">
              All prices are stated on the relevant sales or checkout page in US
              dollars unless otherwise indicated and may change at any time
              before purchase.
            </p>
            <p className="mb-4">
              Payment is processed by third-party payment processors. We do not
              store full payment card numbers.
            </p>
            <p className="mb-4">
              Some offers may include optional order bumps at checkout and
              one-click upsells or downsells presented before or after the
              initial purchase.{" "}
              <strong className="text-white">
                Each order bump, upsell or downsell you accept is a separate
                purchase charged at the price displayed when you accept the
                offer.
              </strong>
            </p>
            <p className="mb-4">
              Where a saved payment method is used for a clearly presented
              one-click offer, you authorize us to charge that payment method
              when you affirmatively accept the purchase.
            </p>
            <p>
              Obvious pricing or technical errors may be corrected, and affected
              transactions may be cancelled and refunded where appropriate.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              6. Subscriptions And Automatic Renewal
            </h2>
            <p className="mb-4">
              Recurring subscriptions, including the Platinum Club where
              offered, renew automatically at the interval and price disclosed
              at signup until cancelled.
            </p>
            <p className="mb-4">
              Where a free trial is offered, the trial converts to a paid
              subscription automatically unless cancelled before the trial ends.
            </p>
            <p className="mb-4">
              You may cancel at any time from the available billing area inside
              your member portal, through our support chat, or by emailing{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
              .
            </p>
            <p>
              Cancellation stops future renewals and takes effect at the end of
              the current paid billing period. Amounts already billed are
              non-refundable as set out in our Refund Policy.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              7. Refunds And Guarantees
            </h2>
            <p className="mb-4">
              Refunds and guarantees are governed by our{" "}
              <strong className="text-white">Refund Policy</strong>, which is
              incorporated into these Terms by reference.
            </p>
            <p className="mb-4">
              The $27 main masterclass is{" "}
              <strong className="text-white">non-refundable</strong> and is
              covered by our{" "}
              <strong className="text-white">
                180-Day Execution Guarantee
              </strong>
              . For 180 days from your original purchase date, you may use our
              support to help you work through the program, complete your setup,
              address execution roadblocks and get your AI influencer live.
            </p>
            <p className="mb-4">
              Where your purchase includes a custom AI influencer, it may also
              be covered by our{" "}
              <strong className="text-white">24-Hour Delivery Guarantee</strong>
              . If your custom AI influencer is not delivered within 24 hours,
              you will receive{" "}
              <strong className="text-white">
                lifetime priority support + 10 free AI credits
              </strong>
              .
            </p>
            <p className="mb-4">
              The 180-Day Execution Guarantee and 24-Hour Delivery Guarantee are
              support and delivery guarantees. Neither guarantee creates a right
              to a monetary refund.
            </p>
            <p className="mb-4">
              <strong className="text-white">
                All purchases are final and non-refundable
              </strong>
              , including the main masterclass, order bumps, upsells, downsells,
              add-ons, subscriptions, DFY services, custom builds, coaching,
              mentorship and other products or services, except where applicable
              law requires otherwise.
            </p>
            <p>
              By using the Sites and again by completing checkout, you expressly
              acknowledge and agree to these terms.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              8. DFY Services, Custom AI Influencer Builds, Coaching And Other
              Services
            </h2>
            <p className="mb-4">
              DFY services, custom AI influencer builds, coaching, mentorship
              and other service-based purchases may additionally be governed by
              a separate service agreement or product-specific terms presented
              during checkout.
            </p>
            <p className="mb-4">
              Where a separate agreement exists, it controls to the extent of
              any direct conflict with these Terms for that specific engagement.
            </p>
            <p className="mb-4">
              Deliverables, timelines, included revisions, scope and other
              service details are as stated in the applicable offer or
              agreement.
            </p>
            <p className="mb-4">
              You agree to provide promptly and accurately any information,
              reference materials, photos, videos, approvals, account access or
              other materials reasonably required for us to complete your
              service.
            </p>
            <p>
              Delays caused by missing information, delayed approvals, unusable
              materials, lack of response or other customer-side dependencies
              may affect delivery timelines and do not create refund rights.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              9. Licence And Intellectual Property
            </h2>
            <p className="mb-4">
              All content on the Sites and in our products, including videos,
              written materials, prompts, scripts, templates, software, course
              structures, branding and proprietary systems, is owned by Subtasks
              LLC or its licensors and is protected by applicable intellectual
              property laws.
            </p>
            <p className="mb-4">
              Unless a product specifically states otherwise, you receive a
              limited, revocable, non-exclusive, non-transferable licence to use
              the purchased content for your own personal or internal business
              use.
            </p>
            <p className="mb-4">
              You may not resell, redistribute, sublicense, share, publicly
              publish, copy for commercial redistribution, train
              machine-learning models on, or create competing or derivative
              products from our proprietary materials without our prior written
              consent.
            </p>
            <p>
              Custom AI influencer assets and AI-generated outputs may involve
              third-party AI platforms, models or services. Your rights to use
              those outputs may therefore also be subject to the applicable
              third-party platform's terms and policies.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              10. Acceptable Use
            </h2>
            <p className="mb-4">You agree not to:</p>
            <ul className="space-y-2 ml-4 mb-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (a) share, resell or publicly distribute portal content or
                  account credentials;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (b) scrape, crawl, systematically bulk-download or use
                  automated tools to extract our proprietary content;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (c) reverse engineer or interfere with the operation or
                  security of the Sites;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (d) upload unlawful, infringing, malicious or unauthorized
                  material;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (e) use our tools or Services to generate or distribute
                  content that violates applicable law or third-party rights;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (f) impersonate AI Influencer Publishing, Subtasks LLC, our
                  staff or another person without authorization; or
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (g) use our Services in a manner that materially violates the
                  terms of a third-party platform being used.
                </span>
              </li>
            </ul>
            <p>
              We may remove content and suspend or terminate accounts that
              materially breach this section.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              11. Earnings Disclaimer - No Guarantee Of Results
            </h2>
            <p className="mb-4">
              Our products are educational and informational.{" "}
              <strong className="text-white">
                We make no guarantee, promise or representation of any income,
                revenue, profit, sales, savings, audience growth, social media
                performance or other financial or business outcome.
              </strong>
            </p>
            <p className="mb-4">
              Any figures, case studies, examples or testimonials shown in our
              marketing represent individual experiences and should not be
              considered typical or guaranteed results.
            </p>
            <p className="mb-4">
              Your outcome depends on factors we do not control, including your
              background, experience, offer, audience, market conditions,
              content, implementation, work and execution.
            </p>
            <p>
              Nothing on the Sites constitutes financial, legal, tax or
              investment advice. You remain responsible for the business
              decisions you make using our products, training or Services.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              12. AI-Generated Content And Third-Party Platforms
            </h2>
            <p className="mb-4">
              Our products and Services may use, reference, integrate with or
              depend on third-party platforms, including social media platforms,
              AI model providers, voice-generation platforms, image and video
              generation services, payment processors, hosting providers and
              other software.
            </p>
            <p className="mb-4">
              AI-generated content can vary between generations and may contain
              inaccuracies, inconsistencies or unexpected results. You are
              responsible for reviewing generated content before publishing or
              commercially using it.
            </p>
            <p className="mb-4">
              We do not control third-party platforms and are not responsible
              for their availability, pricing, feature changes, generation
              limits, policies, outages, account restrictions, suspensions or
              other decisions.
            </p>
            <p>
              Compliance with each third-party platform's terms, policies and
              applicable law is your responsibility.
            </p>
          </section>

          {/* Section 13 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              13. Chargebacks And Payment Disputes
            </h2>
            <p className="mb-4">
              If you believe there is an error with a charge, you agree to
              contact us at{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
              , or through our support chat, and give us a reasonable
              opportunity to investigate and resolve the issue before initiating
              a payment dispute with your bank or card issuer.
            </p>
            <p className="mb-4">
              If a chargeback or payment dispute is initiated, we may contest
              the dispute using relevant transaction and account records,
              including proof of purchase, proof of delivery, access records,
              account activity, consent records and communications concerning
              the transaction.
            </p>
            <p className="mb-4">
              Where permitted by these Terms and applicable law, we may suspend
              or terminate access associated with a disputed or reversed
              transaction and refuse future purchases.
            </p>
            <p>
              Nothing in this section prevents you from exercising payment
              dispute or consumer rights that cannot lawfully be waived.
            </p>
          </section>

          {/* Section 14 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              14. Disclaimer Of Warranties
            </h2>
            <p className="mb-4">
              The Sites and products are provided "as is" and "as available."
            </p>
            <p className="mb-4">
              To the maximum extent permitted by applicable law, we disclaim
              warranties, express or implied, including warranties of
              merchantability, fitness for a particular purpose and
              non-infringement.
            </p>
            <p className="mb-4">
              We do not warrant that the Sites will always be uninterrupted,
              error-free or secure, or that every piece of educational material,
              software functionality or AI-generated output will be accurate,
              complete or suitable for your specific purposes.
            </p>
            <p>
              Nothing in this section affects warranties or consumer rights that
              cannot lawfully be excluded.
            </p>
          </section>

          {/* Section 15 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              15. Limitation Of Liability
            </h2>
            <p className="mb-4">
              To the maximum extent permitted by applicable law:
            </p>
            <ul className="space-y-2 ml-4 mb-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (a) our total aggregate liability to you for claims arising
                  out of or relating to these Terms, the Sites, Services or any
                  product is limited to the total amount you paid us during the
                  twelve months immediately preceding the event giving rise to
                  the claim; and
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  (b) we are not liable for indirect, incidental, consequential,
                  special, exemplary or punitive damages, or for lost profits,
                  revenue, data, opportunities or goodwill, to the extent those
                  exclusions are permitted by law.
                </span>
              </li>
            </ul>
            <p>
              Nothing in these Terms excludes or limits liability that cannot
              lawfully be excluded or limited.
            </p>
          </section>

          {/* Section 16 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">16. Indemnity</h2>
            <p>
              To the extent permitted by applicable law, you agree to indemnify
              and hold harmless the Company, its members, employees and
              contractors from claims, damages, losses and reasonable expenses
              arising from your material breach of these Terms, misuse of the
              Sites or Services, infringement of third-party rights, or
              violation of applicable law.
            </p>
          </section>

          {/* Section 17 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              17. Termination
            </h2>
            <p className="mb-4">
              We may suspend or terminate your access to the Sites and Services
              if you materially breach these Terms, engage in fraudulent or
              abusive activity, misuse our intellectual property, share your
              account without authorization or otherwise violate the conditions
              of your purchase.
            </p>
            <p className="mb-4">You may stop using the Sites at any time.</p>
            <p className="mb-4">
              Termination of access does not create a refund right for a
              purchase that is otherwise non-refundable.
            </p>
            <p>
              Sections of these Terms that by their nature should survive
              termination, including intellectual property, disclaimers,
              limitation of liability, indemnity and governing law, survive
              termination.
            </p>
          </section>

          {/* Section 18 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              18. Changes To These Terms
            </h2>
            <p className="mb-4">We may update these Terms from time to time.</p>
            <p className="mb-4">
              The version in force at the time of your purchase applies to that
              purchase. The version published on this page applies to your
              ongoing use of the Sites and Services.
            </p>
            <p>
              Material changes will be indicated by updating the "Last updated"
              date above.
            </p>
          </section>

          {/* Section 19 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">19. General</h2>
            <p className="mb-4">
              These Terms, together with the Privacy Policy, Refund Policy and
              any applicable product-specific or service agreement, constitute
              the agreement between you and the Company regarding the applicable
              Sites, products and Services.
            </p>
            <p className="mb-4">
              If any provision is found to be unlawful or unenforceable, the
              remaining provisions continue in effect.
            </p>
            <p className="mb-4">
              Our failure to enforce a provision does not constitute a waiver of
              that provision.
            </p>
            <p>
              You may not assign your rights under these Terms without our
              written consent. We may assign our rights and obligations in
              connection with a merger, acquisition, restructuring or sale of
              all or substantially all of our relevant business or assets.
            </p>
          </section>

          {/* Section 20 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              20. Governing Law And Jurisdiction
            </h2>
            <p className="mb-4">
              These Terms are governed by the laws applicable to Subtasks LLC in
              the United States, without limiting any mandatory consumer
              protection rights that apply to you based on your place of
              residence.
            </p>
            <p>
              Any dispute arising out of or relating to these Terms, the Sites,
              Services or products will be handled in the appropriate courts
              having jurisdiction over Subtasks LLC, except where applicable law
              gives you a non-waivable right to bring proceedings elsewhere.
            </p>
          </section>

          {/* Section 21 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">21. Contact</h2>
            <p className="mb-1">Subtasks LLC</p>
            <p className="mb-1">4539 N 22ND ST, STE R</p>
            <p className="mb-1">PHOENIX AZ 85016</p>
            <p className="mb-4">United States</p>
            <p>
              Email:{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
            </p>
            <p className="mt-4">We aim to respond within two business days.</p>
          </section>
        </div>

        {/* Disclaimer block */}
        <div className="mt-12 pt-8 border-t border-white/10 space-y-4 text-xs text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-white">DISCLAIMER:</strong> The sales
            figures stated on this landing page and discussed are our personal
            sales figures and in some cases the sales figures of previous or
            existing clients. Please understand these results are not typical.
            We're not implying you'll duplicate them or achieve any particular
            result. The average person who buys "how to" information gets little
            to no results. We're using these references for example purposes
            only. Your results will vary and depend on many factors including
            but not limited to your background, experience and work ethic. All
            business entails risk as well as consistent effort and action. If
            you're not willing to accept that, please DO NOT PURCHASE THIS.
          </p>
          <p>
            This site is not a part of the Facebook website or Facebook Inc.
            Additionally, this site is NOT endorsed by Facebook in any way.
            FACEBOOK is a trademark of FACEBOOK, Inc.
          </p>
        </div>

        {/* Footer branding */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="font-headline text-2xl text-yellow-500 mb-2">
            AI INFLUENCER PUBLISHING
          </p>
          <p className="text-xs text-muted-foreground mb-1">
            Subtasks LLC · 4539 N 22ND ST, STE R, PHOENIX AZ 85016, United
            States
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            © {new Date().getFullYear()} Subtasks LLC. By visiting this page,
            you agree to our{" "}
            <span className="text-white">Terms and Conditions</span>,{" "}
            <a
              href="/privacy"
              className="underline hover:text-white transition-colors"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="/refund-policy"
              className="underline hover:text-white transition-colors"
            >
              Refund Policy
            </a>
            .
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsConditions;
