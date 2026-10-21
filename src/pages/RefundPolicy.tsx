import { TopBanner } from "@/components/TopBanner";
import { Footer } from "@/components/Footer";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-purple-500/30">
      <TopBanner />

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-5xl text-yellow-500 mb-4 tracking-wide">
          REFUND POLICY
        </h1>

        <p className="text-sm text-muted-foreground mb-8">
          Last updated: August 16, 2026
        </p>

        <div className="space-y-8 text-sm leading-relaxed text-[#c9c9c9]">
          <p>
            This Refund Policy (the "Policy") is issued by Subtasks LLC,
            registered office 4539 N 22ND ST, STE R, PHOENIX AZ 85016, United
            States, trading as AI Influencer Publishing (the "Company", "we",
            "us" or "our"). It applies to every product and service sold on or
            through our websites and any associated domain, checkout page, order
            form, sales page or funnel operated by the Company (together, the
            "Sites").
          </p>

          <p>
            This Policy forms part of, and is incorporated by reference into,
            our Terms and Conditions. By accessing or using any of the Sites,
            and again by completing any checkout, you confirm that you have
            read, understood and agreed to this Policy in full. Acceptance is
            recorded at two separate points: (a) your use of the Sites, each of
            which links to this Policy in its footer; and (b) the checkout
            itself, where completion of payment constitutes your express
            agreement to the refund terms applicable to the specific product you
            are buying. If you do not agree with this Policy, do not complete a
            purchase.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              1. SUMMARY OF THE POLICY
            </h2>

            <p className="mb-4">
              Our refund position is deliberately simple and is stated here
              without qualification, so there can be no misunderstanding:
            </p>

            <ul className="space-y-3 ml-4">
              <li className="flex gap-3">
                <span className="text-yellow-500 mt-1">•</span>
                <span>
                  The program is{" "}
                  <strong className="text-white">non-refundable</strong>. Due to
                  the digital nature of the program and immediate access to the
                  training, resources, bonuses and other digital materials, all
                  sales are final. Your purchase is backed by our{" "}
                  <strong className="text-white">
                    180-Day Execution Guarantee
                  </strong>{" "}
                  and, where included with your offer, our{" "}
                  <strong className="text-white">
                    24-Hour Delivery Guarantee
                  </strong>
                  . These guarantees provide additional support and delivery
                  benefits and are not money-back guarantees.
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-yellow-500 mt-1">•</span>
                <span>
                  Every other product and service we sell is{" "}
                  <strong className="text-white">
                    strictly non-refundable
                  </strong>
                  . This includes, without limitation, all order bumps, all
                  upsells and downsells, all in-portal add-on purchases, all
                  subscriptions (including the Platinum Club), all Done For You
                  ("DFY") builds and services, all account rental services, all
                  coaching and mentorship engagements, and all live events and
                  retreats. No refunds, partial refunds or credits will be
                  granted on these products except where required by law.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              2. THE 180-DAY GUARANTEE ON THE $27 MASTERCLASS
            </h2>

            <p className="mb-4">
              The $27 main masterclass (the front-end product sold on our
              primary offer page) is covered by our{" "}
              <strong className="text-white">
                180-Day Execution Guarantee
              </strong>
              . The guarantee applies to the $27 main product only and gives you
              180 days from your original purchase date to receive support and
              guidance from our team as you work through the program and get
              your AI influencer live. The $27 masterclass is non-refundable.
              The guarantee works as follows:
            </p>

            <ul className="space-y-2 ml-4 mb-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  You have 180 days from the date of your original purchase to
                  use our support while working through the masterclass,
                  completing your setup and getting your AI influencer live.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  If you get stuck during execution, you can come to us for
                  help. We will help you identify what is holding you up, answer
                  questions about the process and guide you through the next
                  steps needed to keep moving.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  Support can be accessed through the support chat on our Sites
                  and inside the member portal, or by emailing{" "}
                  <a
                    href="mailto:support@aiinfluencerpublishing.com"
                    className="text-yellow-500 hover:underline font-medium"
                  >
                    support@aiinfluencerpublishing.com
                  </a>{" "}
                  from the email address used at checkout.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  Where your purchase includes a custom AI influencer, it is
                  also covered by our{" "}
                  <strong className="text-white">
                    24-Hour Delivery Guarantee
                  </strong>
                  . If your custom AI influencer is not delivered within 24
                  hours, you will receive{" "}
                  <strong className="text-white">
                    lifetime priority support + 10 free AI credits
                  </strong>
                  .
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  The 180-Day Execution Guarantee and 24-Hour Delivery Guarantee
                  are support and delivery guarantees. They do not provide a
                  right to a monetary refund. All purchases are final and
                  non-refundable.
                </span>
              </li>
            </ul>

            <p>
              The 180-Day Execution Guarantee applies to the $27 main
              masterclass. Any order bump, upsell, downsell or other product
              purchased before, alongside or after the masterclass is governed
              by Section 3 below.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              3. ALL OTHER PRODUCTS – STRICTLY NO REFUNDS
            </h2>

            <p className="mb-4">
              Every other purchase made on or through the Sites is{" "}
              <strong className="text-white">final and non-refundable</strong>.
              Without limiting that statement, the following categories are all
              sold on a strict no-refund basis:
            </p>

            <ul className="space-y-2 ml-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Order bumps</strong> — optional add-on products
                  offered on the checkout page and charged together with the
                  main product.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Upsells and downsells</strong> — any product offered
                  after checkout, whether accepted by one-click purchase using
                  the saved payment method or through a separate checkout.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>In-portal add-ons</strong> — any product, library,
                  template pack, masterclass or upgrade purchased from inside
                  the member portal.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Subscriptions</strong> — including the Platinum Club.
                  You may cancel a subscription at any time to stop future
                  renewals (see Section 4), but amounts already billed are not
                  refunded, in whole or in part.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Done For You builds and services</strong> — including,
                  without limitation, DFY AI influencer builds, DFY content and
                  advertising services, and any other service where our team
                  performs work on your behalf. Team capacity, third-party costs
                  and AI generation costs may be committed as soon as your order
                  is received.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Account rental services</strong> — all rental plans
                  and associated fees.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Coaching and mentorship</strong> — including 1-on-1
                  coaching, group coaching and annual mentorship engagements.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>Live events and retreats</strong> — all tickets, tiers
                  and packages for in-person events. Venue, travel, staffing and
                  production costs may be committed in advance. At our sole
                  discretion, we may permit a seat transfer to a future event of
                  equivalent value, but we are under no obligation to do so.
                </span>
              </li>
            </ul>

            <p className="mt-4">
              The prices, inclusions and nature of each of these products are
              disclosed on the relevant sales or checkout page before purchase.
              By completing the purchase, you acknowledge and agree that the
              purchase is final and that you are not entitled to a refund except
              where a refund or other remedy is required by applicable law and
              cannot lawfully be excluded.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              4. SUBSCRIPTIONS AND CANCELLATION
            </h2>

            <p className="mb-4">
              Recurring subscriptions (including the Platinum Club) renew
              automatically at the price disclosed at signup until cancelled.
              Where a free trial is offered, you may cancel at any time before
              the trial ends to prevent the first recurring charge.
            </p>

            <p className="mb-4">
              Once a subscription payment has been processed, the amount billed
              for that period is non-refundable. Cancellation takes effect at
              the end of the current paid period and stops future renewal
              charges.
            </p>

            <p>
              You can cancel from your member portal billing page, through the
              support chat, or by emailing{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
              . Failure to use a subscription does not entitle you to a refund
              of amounts already billed.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              5. HOW YOUR AGREEMENT TO THIS POLICY IS RECORDED
            </h2>

            <p>
              You agree to this Policy in two independent ways, both of which we
              may record:
            </p>

            <ul className="space-y-2 ml-4 mt-3">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>By using the Sites.</strong> This Policy is linked
                  through our Sites. Continued browsing and use of the Sites
                  constitutes acceptance of this Policy as set out in our Terms
                  and Conditions.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  <strong>At checkout.</strong> Our checkout process provides
                  access to our Terms and Conditions and this Refund Policy
                  before payment is completed. By submitting payment, you
                  acknowledge and agree to the terms applicable to the product
                  you are purchasing, including its refund, cancellation and
                  guarantee terms.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              6. RECORDS, ACTIVITY TRACKING AND DISPUTE EVIDENCE
            </h2>

            <p className="mb-4">
              We maintain records relating to customer accounts, purchases,
              product delivery and account activity. As described in our Privacy
              Policy, these records may include:
            </p>

            <ul className="space-y-2 ml-4 mb-4">
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  checkout details, order records and payment receipts;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  consent records showing when and where you accepted our Terms,
                  this Policy and applicable checkout terms;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  member portal activity, including logins, session information,
                  IP addresses and device information;
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  products, pages, lessons, tools and resources accessed through
                  your account, including progress, tools used, content
                  generated and files downloaded; and
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-muted-foreground mt-1">•</span>
                <span>
                  support conversations, billing inquiries, cancellation
                  requests and other communications with our team.
                </span>
              </li>
            </ul>

            <p>
              If you initiate a payment dispute or chargeback, we may provide
              relevant records, including proof of purchase, delivery, access,
              account activity and acceptance of applicable terms, to the
              payment processor, card network or financial institution handling
              the dispute.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              7. CHARGEBACKS
            </h2>

            <p className="mb-4">
              If you believe there is an error with a charge, you agree to
              contact us at{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>{" "}
              or through the support chat and give us a reasonable opportunity
              to investigate and resolve the issue before initiating a payment
              dispute with your bank or card issuer.
            </p>

            <p className="mb-4">
              If a chargeback is initiated, we reserve the right to respond to
              the dispute with relevant records and evidence concerning the
              transaction. Where permitted by our Terms and applicable law, we
              may also suspend or terminate access associated with a disputed or
              reversed transaction and refuse future purchases.
            </p>

            <p>
              Nothing in this section prevents you from exercising any dispute
              or consumer rights that cannot lawfully be waived.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              8. GUARANTEE USE AND ABUSE
            </h2>

            <p className="mb-4">
              Our{" "}
              <strong className="text-white">
                180-Day Execution Guarantee
              </strong>{" "}
              exists to give customers an extended period of support while they
              put the masterclass into action. It is a commitment to help you
              execute, work through roadblocks and get your AI influencer live.
              It is not a money-back guarantee and does not create a right to a
              refund.
            </p>

            <p className="mb-4">
              We reserve the right to limit or refuse support where we
              reasonably determine that an account is being used fraudulently or
              abusively, including account sharing, unauthorized redistribution
              or resale of our materials, fraudulent transactions, harassment of
              our support team, or other material violations of our Terms and
              Conditions.
            </p>

            <p>
              Where the{" "}
              <strong className="text-white">24-Hour Delivery Guarantee</strong>{" "}
              applies, failure to deliver the custom AI influencer within the
              applicable 24-hour period entitles the purchaser to the stated
              guarantee benefits of{" "}
              <strong className="text-white">
                lifetime priority support + 10 free AI credits
              </strong>
              , not a monetary refund.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              9. STATUTORY RIGHTS
            </h2>

            <p className="mb-4">
              Nothing in this Policy limits or excludes any right or remedy you
              may have under applicable consumer protection law that cannot
              lawfully be limited, waived or excluded.
            </p>

            <p>
              Where applicable law provides mandatory cancellation, withdrawal,
              refund or other consumer rights, those rights will apply
              notwithstanding anything in this Policy. For digital content,
              services or other products delivered or made available immediately
              after purchase, any applicable statutory rights will be determined
              in accordance with the laws that apply to the transaction.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">
              10. CHANGES TO THIS POLICY
            </h2>

            <p>
              We may update this Policy from time to time. The version in force
              at the time of your purchase is the version that applies to that
              purchase. The "Last updated" date at the top of this page shows
              when the Policy was last revised.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-white font-bold text-lg mb-4">11. CONTACT</h2>

            <p>
              All questions about this Policy, billing, cancellations,
              guarantees or your purchase can be directed to{" "}
              <a
                href="mailto:support@aiinfluencerpublishing.com"
                className="text-yellow-500 hover:underline font-medium"
              >
                support@aiinfluencerpublishing.com
              </a>
              , or through the support chat available on the Sites and inside
              the member portal. We aim to respond within two business days.
            </p>
          </section>
        </div>

        {/* Footer branding */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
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
            ,{" "}
            <a
              href="/privacy"
              className="underline hover:text-white transition-colors"
            >
              Privacy Policy
            </a>{" "}
            and <span className="text-white">Refund Policy</span>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RefundPolicy;
