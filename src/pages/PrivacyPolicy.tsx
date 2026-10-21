import { TopBanner } from "@/components/TopBanner";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-purple-500/30">
      <TopBanner />

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-5xl text-yellow-500 mb-4 tracking-wide">
          PRIVACY POLICY
        </h1>

        <p className="text-sm text-muted-foreground mb-8">
          Last updated: August 16, 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#c9c9c9]">
          <p>
            This Privacy Policy explains what personal data Subtasks LLC,
            registered office 4539 N 22ND ST, STE R, PHOENIX AZ 85016, United
            States, trading as AI Influencer Publishing ("we", "us" or "our"),
            collects when you visit our websites and any associated domain,
            sales page, checkout, order form, member portal, application, tool
            or service we operate (the "Sites"), why we collect it, how long we
            keep it, who we share it with, and the rights you have over it. We
            are the data controller for the personal data described in this
            Policy.
          </p>

          <p>
            By using the Sites you acknowledge this Policy. It should be read
            together with our Terms and Conditions and our Refund Policy, both
            of which are linked in the footer of every page.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              1. Data We Collect
            </h2>
            <ul className="space-y-2 ml-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">
                    Identity and contact data:
                  </strong>{" "}
                  name, email address, phone number, country and billing
                  address, collected when you buy a product, create an account,
                  join a waitlist or contact support.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">Payment data:</strong> payments
                  are processed by our payment processor; we never receive or
                  store full card numbers. We retain a customer reference, the
                  transaction record, and the last 4 digits and brand of cards
                  used, for billing, refunds and dispute defence.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">
                    Account and portal activity data:
                  </strong>{" "}
                  we log logins and session times, IP addresses, browser
                  user-agent and device information, pages visited, lessons
                  started and completed, time spent on each lesson, videos
                  watched, tools used, content generated with our AI tools,
                  files downloaded, and progress recorded. This is the activity
                  record referred to in our Terms and Refund Policy.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">Consent records:</strong> the
                  exact text of every agreement you accept (terms checkboxes,
                  checkout consents, service agreements), with timestamp, IP
                  address and user-agent, retained for dispute defence.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">Communications:</strong>{" "}
                  emails, SMS, WhatsApp messages, support chat conversations
                  (including conversations with our AI support assistant) and
                  any other messages you exchange with us.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong className="text-white">
                    Marketing and attribution data:
                  </strong>{" "}
                  the source you arrived from, UTM parameters, affiliate
                  referral identifiers, and engagement with our emails and ads.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              2. How We Use Your Data
            </h2>
            <ul className="space-y-2 ml-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To deliver the products you purchase, operate your account and
                  provide the member portal (performance of contract).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To process payments and refunds, and to detect, prevent and
                  respond to fraud, abuse, chargebacks and payment disputes —
                  including using account activity logs, access records and
                  consent records as evidence (performance of contract and
                  legitimate interests).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To provide customer support, including through our AI support
                  assistant, and to verify your identity before actioning
                  account or billing requests (performance of contract).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To send transactional messages such as receipts, access
                  details and account notices (performance of contract).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To send marketing communications about our products and
                  offers; you can unsubscribe from marketing at any time via the
                  link in any marketing email (consent / legitimate interests).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To measure and improve our Sites, products and advertising
                  through analytics and ad-platform measurement (legitimate
                  interests / consent where required).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  To comply with legal obligations, including tax and accounting
                  requirements (legal obligation).
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              3. Activity Tracking In The Member Portal
            </h2>
            <p>
              For transparency, and as stated in our Terms and Refund Policy:
              the member portal records the products, pages, lessons, tools and
              resources each account accesses, together with timestamps, IP
              addresses and device information. We keep these records to operate
              the Services, to support you effectively, to prevent account
              sharing and content theft, and to provide proof of delivery and
              proof of access if a payment is disputed. If you initiate a
              chargeback, this evidence will be submitted to the payment
              processor, card network and bank handling the dispute.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              4. Who We Share Data With
            </h2>
            <p className="mb-4">
              We share personal data only with the service providers needed to
              run our business, each bound by a data processing agreement and
              permitted to use your data solely to provide their service to us.
              These may include payment processors, transactional and marketing
              email providers, messaging platforms, CRM and scheduling
              providers, authentication providers, hosting and storage
              providers, AI model providers (including for the AI support
              assistant and in-portal AI tools), advertising measurement
              platforms, and affiliate tracking providers.
            </p>
            <p className="mb-4">
              We may also disclose data to payment processors, card networks and
              banks in connection with disputes, to professional advisers, and
              to authorities where required by law.
            </p>
            <p>We do not sell your personal data.</p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              5. Cookies And Tracking Technologies
            </h2>
            <p>
              We use cookies and similar technologies for: essential session
              management and security; affiliate attribution (so the person who
              referred you is credited); first-party analytics on our own
              infrastructure; and advertising measurement. You can block or
              delete non-essential cookies through your browser settings;
              essential cookies are required for checkout and portal login to
              function.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">6. Retention</h2>
            <p className="mb-4">
              Account, order, payment, consent and portal activity records are
              retained for seven years after your last interaction with us,
              which is the standard period for tax, accounting and dispute
              purposes.
            </p>
            <p className="mb-4">
              Support conversations are retained for the same period where
              connected to an order. Marketing engagement data is retained until
              you unsubscribe or request erasure. Backups roll off on a fixed
              schedule after deletion from live systems.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              7. Your Rights
            </h2>
            <p className="mb-4">
              Under applicable data protection laws you have the right to:
              access a copy of your personal data; correct inaccurate data;
              erase data ("right to be forgotten"); restrict or object to
              certain processing, including direct marketing; and receive your
              data in a portable format.
            </p>
            <p className="mb-4">
              To exercise any right, email{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>{" "}
              from the address on your account; we respond within 30 days. We
              may retain data that is subject to a statutory retention
              requirement or that we need for the establishment, exercise or
              defence of legal claims (including consent and activity records
              connected with a payment).
            </p>
            <p>
              You also have the right to lodge a complaint with your local data
              protection supervisory authority.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              8. International Transfers
            </h2>
            <p>
              Some of our processors are located in the United States or other
              countries outside your place of residence. Where personal data is
              transferred internationally, the transfer is made under
              appropriate safeguards, including Standard Contractual Clauses or
              another mechanism recognised by the relevant data protection
              authority.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">9. Security</h2>
            <p>
              We protect personal data with industry-standard measures,
              including encryption in transit, encrypted storage of sensitive
              records, access controls limiting staff access to what their role
              requires, and logging of administrative access. No system is
              perfectly secure; if a breach affecting your data occurs, we will
              notify you and the relevant authority as required by law.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">10. Children</h2>
            <p>
              The Sites are intended for adults. We do not knowingly collect
              personal data from anyone under 18. If you believe a minor has
              provided us data, contact{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>{" "}
              and we will delete it.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              11. Changes To This Policy
            </h2>
            <p>
              We may update this Policy from time to time. Material changes will
              be indicated by updating the "Last updated" date at the top of
              this page. Continued use of the Sites after a change constitutes
              acknowledgement of the revised Policy.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">12. Contact</h2>
            <p className="mb-1">
              Data controller: Subtasks LLC, 4539 N 22ND ST, STE R, PHOENIX AZ
              85016, United States.
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
            </p>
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
            <a
              href="/terms"
              className="underline hover:text-white transition-colors"
            >
              Terms and Conditions
            </a>
            , <span className="text-white">Privacy Policy</span> and{" "}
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

export default PrivacyPolicy;
