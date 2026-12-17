import '../assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better/assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better.css';

const H1 =
  'unlocked-apple-iphone-17-pro-by-redpocket-mobile-deals-plans-esim-activation-complete-buyers-guide';

export const FAQS = [
  {
    q: 'How Do I Transfer My Line to the iPhone 17 Pro?',
    a: 'Sign in to your Red Pocket account, select your current line and choose Swap Device or Change SIM. Then generate a new eSIM QR code or start the transfer process to activate your line on your iPhone 17 Pro.',
  },
  {
    q: 'Can I keep my current phone number?',
    a: 'Yes, you can keep your existing number by porting it from an eligible carrier during activation.',
  },
  {
    q: 'Does Red Pocket offer 5G on the iPhone 17 Pro?',
    a: 'Yes, the iPhone 17 Pro supports 5G on compatible Red Pocket networks where coverage is available.',
  },
  {
    q: 'Will I receive Apple warranty coverage?',
    a: 'Yes, the iPhone 17 Pro includes Apple’s standard limited warranty and you can also purchase AppleCare+ separately if eligible.',
  },
];

const TOC = [
  { href: '#included', label: 'What’s Included in the Deal?' },
  { href: '#cost', label: 'How Much Does It Really Cost?' },
  { href: '#hotspot', label: 'Personal Hotspot with a Secondary eSIM' },
  { href: '#rebate', label: 'When You Get the $150 Rebate' },
  { href: '#esim', label: 'eSIM Support and Activation' },
  { href: '#financing', label: 'Financing the Unlocked iPhone 17 Pro' },
  { href: '#compare', label: 'Compare with Other Carriers' },
  { href: '#checklist', label: 'Buying Checklist' },
  { href: '#conclusion', label: 'Conclusion' },
  { href: '#faqs', label: 'FAQs' },
];

const PLAN_ROWS = [
  ['Monthly', 'Essentials: $10/mo\nPlus: $20/mo', 'Essentials: 3GB\nPlus: 20GB', 'Up to 20 countries', 'Light to moderate users who want flexibility without an annual commitment.'],
  ['Monthly', 'Premium: $30/mo', '50GB high-speed (Unlimited data)', 'Up to 80 countries', 'Heavy users, remote workers, gamers and frequent travellers.'],
  ['Annual', 'Essentials: $120/yr\nPlus: $240/yr', 'Essentials: 3GB\nPlus: 20GB', 'Up to 20 countries', 'Users who prefer paying once a year and saving over monthly billing.'],
  ['Annual', 'Premium: $360/yr', '50GB high-speed (Unlimited data)', 'Up to 80 countries', 'Power users looking for the best value with long-term service.'],
];

const PRICE_ROWS = [
  ['Retail Price (MSRP)', '$1,099'],
  ['Instant Discount', '$150'],
  ['Price You Pay at Checkout', '$949'],
  ['Rebate (after qualifying)', '$150'],
  ['Effective Cost After Rebate', '$799'],
];

const CARRIER_ROWS = [
  ['Red Pocket', 'Yes, with instant discounts and rebate offers', '$10/month', 'AT&T, T-Mobile & Verizon', 'Buyers who want an unlocked iPhone with flexible, low-cost plans'],
  ['Mint Mobile', 'Limited phone bundles', '$15/month*', 'T-Mobile', 'Budget-conscious users willing to pay several months in advance'],
  ['Visible', 'Yes, with direct purchase and financing', '$25/month', 'Verizon', 'Users who want unlimited data and unlimited hotspot'],
  ['Total Wireless', 'Yes, with trade-in promotions and bill credits', '$25–$35/month', 'Verizon', 'Families and heavy data users who want Verizon coverage'],
  ['Boost Mobile', 'Yes, with financing and promotional offers', '$25/month', 'Boost Native, AT&T & T-Mobile', 'Buyers looking for affordable financing and upgrade options'],
];

const IPHONE_ROWS = [
  ['iPhone 17', '$679', 'Best overall value', 'Offers the best balance of performance, features and price for most users.'],
  ['iPhone 17 Pro', '$949', 'Best camera', 'Ideal for photography, videography, and users who want Apple’s premium features.'],
  ['iPhone 17 Pro Max', '$1,049', 'Largest display & battery', 'Perfect for gaming, streaming, multitasking, and longer battery life.'],
  ['iPhone 17e', '$449', 'Lowest-priced 17 Series model', 'A budget-friendly choice for users who want a newer iPhone at the lowest cost.'],
  ['iPhone 16 Pro', '$749', 'Premium features under $800', 'Delivers flagship performance and Pro features while costing less than the 17 Pro.'],
  ['iPhone 15', '$579', 'Cheapest unlocked iPhone', 'A reliable option for everyday use without paying for the latest model.'],
];

function DataTable({ headers, rows }) {
  return (
    <div className="tw-table-wrap">
      <table className="tw-table">
        <thead>
          <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function UnlockedAppleIphone17ProRedPocketArticle() {
  return (
    <div className="tw-page">
      <div className="tw-wrap">
        <section className="tw-hero" aria-labelledby="redpocket-iphone-title">
          <div className="tw-hero-copy">
            <div className="tw-kicker">Phones &amp; Plans</div>
            <h1 id="redpocket-iphone-title">{H1}</h1>
            <p>
              Buying an unlocked iPhone 17 Pro gives you the freedom to choose your carrier,
              switch networks whenever you want and avoid being tied to long term contracts.
            </p>
            <div className="tw-meta">
              <span>Unlocked iPhone 17 Pro</span>
              <span>RedPocket Mobile buyer’s guide</span>
            </div>
            <div className="tw-actions">
              <a className="tw-btn" href="https://www.redpocket.com/shop/iphone/apple-iphone-17-pro-unlocked">
                Buy your unlocked iPhone 17 Pro
              </a>
              <a className="tw-btn tw-btn-light" href="#compare">
                Compare with other carriers
              </a>
            </div>
          </div>
          <div className="tw-hero-visual">
            <img
              src="/assets/Unlocked-Apple-iPhone-17-Pro-by-RedPocket-Mobile-Deals.webp"
              alt={H1}
            />
          </div>
        </section>

        <div className="tw-layout">
          <nav className="tw-toc" aria-label="On this page">
            <strong>ON THIS PAGE</strong>
            {TOC.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>

          <article className="tw-article">
            <div className="tw-lead">
              <p>
                Buying an unlocked iPhone 17 Pro gives you the freedom to choose your carrier,
                switch networks whenever you want and avoid being tied to long term contracts. One
                of the most talked about offers right now comes from RedPocket Mobile.
              </p>
              <p>
                You can literally get the iPhone 17 Pro at a discounted price of $949 along with
                additional savings and rebate promotion of $150 which implies after you meet
                requirements.
              </p>
              <p>
                However, it’s important to understand how the deal actually works before placing
                your order. The advertised price isn’t the full story and rebate comes with
                specific eligibility requirements including AutoPay and a qualifying wireless
                plan.
              </p>
              <p>
                There are a lot of queries if the phone supports eSIM, which plans qualify, how
                activation works, shipping timelines, financing options and trade-in availability.
                We have reached out to employees of Red Pocket{' '}
                <a href="https://www.linkedin.com/in/alex-salas-598714117/">Alex Salas</a>
                (National Sales Director) and{' '}
                <a href="https://www.linkedin.com/in/jaime-joaquin-angel-marco-del-villar-24646119b/">
                  Jaime Joaquin
                </a>{' '}
                (Customer Service Director) to ask the same queries for accurate details.
              </p>
              <p>
                So this guide of FreePhoneWireless is based on what Alex and Jaime shared about
                the deals, offers and requirements. We have explained everything from getting a
                rebate to activating an eSIM and choosing a qualifying plan in this guide. So you
                can decide whether it’s the right choice for your budget and mobile needs.
              </p>
            </div>

            <section className="tw-section" id="included">
              <h2>What’s Included in the Red Pocket iPhone 17 Pro Deal?</h2>
              <p>
                The Red Pocket iPhone 17 Pro promotion includes more than just a lower price. You
                can save up to <strong>$300</strong> through an instant discount and a rebate
                depending on your eligibility. Here’s what the offer includes.
              </p>
              <h3>1. Unlocked iPhone 17 Pro</h3>
              <p>
                The iPhone 17 Pro sold by Red Pocket is factory unlocked which means it isn’t tied
                to a single carrier. You can activate it with Red Pocket or use it with another
                compatible carrier later if you decide to switch. The phone also supports eSIM
                which makes it easy to activate service without waiting for a physical SIM card.
              </p>
              <h3>2. $150 Instant Discount</h3>
              <p>
                Red Pocket reduces the phone’s price immediately at checkout. Instead of paying
                the regular retail price of $1,099, you only have to pay $949 while instantly
                saving $150 upfront.
              </p>
              <h3>3. Additional $150 Rebate</h3>
              <p>
                You can also earn a $150 rebate on top of the instant discount. Unlike the instant
                discount, this rebate is not applied at checkout. You will receive it only after
                meeting Red Pocket’s promotion requirements.
              </p>
              <h3>4. Free Standard Shipping</h3>
              <p>
                The offer also includes free standard shipping within the United States. Delivery
                times may vary depending on product availability and demand especially during new
                iPhone launches.
              </p>
              <h3>5. Buy &amp; Save Eligibility</h3>
              <p>
                You will need to purchase the iPhone with an eligible Buy &amp; Save monthly plan
                to qualify for the rebate. The promotion also requires you to transfer your
                existing phone number, enroll in AutoPay and keep your service active for the
                required period.
              </p>
              <h3>6. Compatible Plans</h3>
              <p>
                The rebate promotion is available with qualifying monthly Buy &amp; Save plans.
                Not every Red Pocket plan is eligible so it’s important to check the current
                promotion details before placing your order. Here’s a side-by-side comparison of
                RedPocket’s data plans as of August 2026:
              </p>
              <DataTable
                headers={['Billing Cycle', 'Plans & Price', 'High-Speed Data', 'International Calling', 'Best For']}
                rows={PLAN_ROWS}
              />
              <p>
                Check your data coverage based on your location{' '}
                <a href="https://www.redpocket.com/coverage">HERE</a>.
              </p>
            </section>

            <section className="tw-section" id="cost">
              <h2>How Much Does the iPhone 17 Pro Really Cost?</h2>
              <p>
                The Red Pocket iPhone 17 Pro looks like a $949 deal but your total cost depends
                on whether you qualify for and successfully redeem the rebate.
              </p>
              <DataTable headers={['Price Breakdown', 'Amount']} rows={PRICE_ROWS} />
              <p>Here’s what each price means:</p>
              <ul>
                <li><strong>MSRP</strong>: Apple’s standard retail price for the unlocked iPhone 17 Pro.</li>
                <li><strong>Sale Price:</strong> The discounted price you pay immediately on Red Pocket’s website.</li>
                <li><strong>Instant Savings:</strong> A $150 discount applied automatically during checkout.</li>
                <li><strong>Rebate:</strong> An additional $150 available after meeting all promotion requirements.</li>
                <li><strong>Effective Cost</strong>: If you qualify for the rebate then your total savings reach $300 which keep the phone’s effective cost down to $799.</li>
              </ul>
              <p>
                Keep in mind that you’ll initially pay $949 not $799. The lower price is only
                achieved after your rebate is approved.
              </p>
              <h3>Can I Add an Apple Watch to My Red Pocket Plan?</h3>
              <p>
                Yes, you can add it to your RedPocket account for $5 per month (plus applicable
                taxes), Alex described. The watch is activated through the Watch app on your paired
                iPhone under the Cellular settings.
              </p>
              <p>
                Once activated then your Apple Watch gets its own cellular data connection while
                still using the same phone number as your iPhone. This means you can make and
                receive calls, send and receive text messages, stream music and use supported apps.
              </p>
              <p>
                You can also stay connected even when your iPhone isn’t nearby or is turned off.
                Keep in mind that the Apple Watch uses a separate data line although it’s linked to
                your existing Red Pocket phone line.
              </p>
            </section>

            <section className="tw-section" id="hotspot">
              <h2>Can I use my iPhone’s Personal Hotspot with a secondary eSIM while Red Pocket is my primary SIM?</h2>
              <p>
                Yes, you can but it depends on how your iPhone manages dual SIM settings. If
                you’re using Red Pocket on one line and another carrier for mobile data. Then make
                sure your secondary eSIM is selected for cellular data and Allow Cellular Data
                Switching is turned off.
              </p>
              <p>
                If your hotspot still doesn’t work then the issue may be related to your carrier
                settings or iPhone configuration rather than the iPhone 17 Pro itself. Jaime
                mentioned that customers often come with such frustrating situations and shared
                how they can see personal hotspots.
              </p>
              <h3>How Can I Use a Personal Hotspot with a Secondary eSIM?</h3>
              <p>To make sure your hotspot uses the secondary eSIM:</p>
              <ol>
                <li>Open Settings and go to Cellular (or Mobile Data).</li>
                <li>Tap Cellular Data and select your secondary eSIM as the data line.</li>
                <li>Turn Allow Cellular Data Switching off to stop your iPhone from switching to the Red Pocket line automatically.</li>
                <li>If the hotspot still doesn’t work then check your secondary eSIM’s APN settings to make sure they support tethering.</li>
                <li>Go to Settings and then Personal Hotspot and turn on Allow Others to Join.</li>
              </ol>
              <p>
                If you’re still having trouble, restart your iPhone or contact your eSIM provider
                to confirm that your plan includes hotspot support. Some carriers disable
                tethering on certain plans.
              </p>
            </section>

            <section className="tw-section" id="rebate">
              <h2>When You Get the $150 Rebate?</h2>
              <p>
                The rebate is the biggest part of Red Pocket’s promotion but it’s also where many
                buyers have questions. You must purchase the phone with an eligible monthly Buy
                &amp; Save plan to be a part of the rebate. The annual plans and non-qualifying
                plans are generally excluded from the offer.
              </p>
              <p>
                You also need to transfer (port) your existing phone number from another eligible
                carrier, enroll in AutoPay and keep your qualifying plan active. In addition, you
                must complete three consecutive recurring AutoPay payments after activating your
                service.
              </p>
              <p>
                This is an important requirement because the rebate is not issued immediately
                after purchase or activation. Once your third AutoPay payment has been
                successfully processed then RedPocket typically makes your $150 rebate code
                available in your account dashboard within 10 business days. You can then redeem
                the code according to the promotion’s instructions which reduces the iPhone 17
                Pro’s effective cost.
              </p>
              <h3>Common Mistakes That Can Cost You the Rebate</h3>
              <p>Many buyers miss out on the rebate because they overlook the promotion terms. Make sure you:</p>
              <ul>
                <li>Choose a qualifying monthly Buy &amp; Save plan.</li>
                <li>Port your existing phone number instead of activating a new one if required by the promotion.</li>
                <li>Keep AutoPay enabled throughout the qualifying period.</li>
                <li>Complete all required recurring payments without interruption.</li>
                <li>Avoid changing or cancelling your plan before becoming eligible.</li>
                <li>Carefully read the latest promotion terms before purchasing, as eligibility requirements may change over time.</li>
              </ul>
              <p>If you follow all of these steps then you can receive the $150 rebate.</p>
            </section>

            <section className="tw-section" id="esim">
              <h2>Does RedPocket Mobile Deals Have eSIM Support?</h2>
              <p>
                Yes, the iPhone 17 Pro works with GSMA (AT&amp;T coverage), GSMT (T-Mobile
                coverage) and CDMA (Verizon coverage) eSIM-supported carriers in the US because
                it’s unlocked. If you decide to switch providers in the future then you can simply
                activate a new plan without replacing your phone.
              </p>
              <p>
                The iPhone 17 Pro also supports eSIM so you can activate your service digitally
                without inserting a physical SIM card. Jaime mentioned that if you prefer then
                you can still use a physical SIM with supported carriers. This flexibility makes
                setup easier and is especially useful if you want to switch networks or activate
                your phone quickly.
              </p>
              <p>
                This unlocked iPhone 17 Pro is a convenient option for travellers. You can keep
                your primary number active while adding a compatible international eSIM or local
                SIM for data and calls abroad while avoiding expensive roaming charges.
              </p>
              <h3>How Do I Activate My iPhone 17 Pro on Red Pocket?</h3>
              <p>You can activate your iPhone 17 Pro in two ways:</p>
              <ul>
                <li>
                  <strong>Physical SIM</strong>: Visit Red Pocket’s{' '}
                  <a href="https://www.redpocket.com/activate">activation page</a>, enter your SIM
                  card ICCID (or confirmation code) and your iPhone’s IMEI then follow the
                  on-screen instructions to complete activation.
                </li>
                <li>
                  <strong>eSIM:</strong> Scan the eSIM QR code provided by Red Pocket and follow
                  the prompts on your iPhone to activate your line digitally without inserting a
                  physical SIM.
                </li>
              </ul>
              <h3>Can Existing Red Pocket Customers Get iPhone 17 Pro Offer?</h3>
              <p>
                No, because iPhone 17 Pro promotion is mainly designed for customers switching to
                Red Pocket from another carrier. One of the key requirements is to port (transfer)
                an existing phone number from an eligible provider. Since existing customers
                already have an active line so they usually cannot complete a qualifying port-in
                for that same line. However, always check the latest promotion terms as Red Pocket
                may update its offers from time to time.
              </p>
            </section>

            <section className="tw-section" id="financing">
              <h2>How to Finance the Unlocked iPhone 17 Pro?</h2>
              <p>
                Red Pocket offers financing options if you’d rather spread the cost of the iPhone
                17 Pro over time instead of paying the full amount upfront. Alex shared three ways:
              </p>
              <ol>
                <li>
                  <strong>Monthly Installments</strong>: Eligible buyers can finance their
                  purchase through Affirm which lets you pay in fixed monthly installments for up
                  to 24 months. You’ll see your repayment terms before completing your purchase
                  and checking your eligibility won’t affect your credit score.
                </li>
                <li>
                  <strong>Weekly Payment Option:</strong> Red Pocket also offers a weekly payment
                  option through a lease to its own provider for customers who qualify. This
                  option doesn’t require a traditional credit history although approval isn’t
                  guaranteed.
                </li>
                <li>
                  <strong>Eligibility Requirements: </strong>Financing approval depends on the
                  payment provider. You’ll need to complete a short application during checkout
                  and if approved then you can choose the financing option that best fits your
                  budget.
                </li>
              </ol>
              <h3>Buy Now or Finance?</h3>
              <p>
                Paying the full amount upfront is the better choice if you want to own the phone
                immediately and avoid monthly payments. Financing on the other hand can make the
                iPhone 17 Pro more affordable by spreading the cost over time. Keep in mind that
                orders placed using lease to own financing do not qualify for the $150 rebate
                promotion.
              </p>
              <p>
                Visit Affirm for queries{' '}
                <a href="https://helpcenter.affirm.com/s/">HERE</a> or reach RedPocket’s customer
                support at for financing options at:
              </p>
              <ul>
                <li>
                  (Mon – Sun 5 AM – 9 PM PST)
                  <br />
                  English, Spanish, Chinese and Filipino
                  <br />
                  1-712-775-8777 Toll Free1-888-993-3888
                </li>
                <li>
                  Text (Mon-Sun 5 AM – 9 PM PST)
                  <br />
                  1-305-842-3314
                </li>
              </ul>
              <h3>Can You Trade In Your Old Phone for the iPhone 17 Pro?</h3>
              <p>
                Yes, Red Pocket allows eligible customers to trade in their current phone to help
                reduce the cost of a new iPhone 17 Pro. The value of your trade-in depends on
                factors such as your device’s model, storage capacity and condition.
              </p>
              <p>
                If you don’t have a device to trade in then you’ll pay the full phone price of
                $1,099 (before any applicable discounts or rebates). If you choose the Premium
                monthly plan then you’ll also pay $30 per month for your wireless services plus
                any applicable taxes and fees.
              </p>
              <h3>Can You Return or Exchange the iPhone 17 Pro?</h3>
              <p>
                Yes, Red Pocket allows returns and exchanges on eligible iPhones but you must
                request the return within 7 days of receiving the device. The iPhone must be
                unused, inactivated and in its original condition including the original box,
                accessories, manuals and SIM card.
              </p>
              <p>
                If the phone has been activated or added to an active account then it generally
                won’t be eligible for a refund. You are also responsible for the return shipping
                cost and approved returns are subject to a 20% restocking fee plus a $25 handling
                fee.
              </p>
              <p>
                Any original shipping and handling charges paid at the time of purchase are non
                refundable. Make sure to review Red Pocket’s latest return policy before sending
                your device back as terms may change over time.
              </p>
            </section>

            <section className="tw-section" id="compare">
              <h2>How Does Red Pocket Compare with Other Carriers?</h2>
              <p>
                If you’re shopping for an unlocked iPhone 17 Pro then Red Pocket isn’t your only
                option. Other prepaid carriers also offer competitive plans but the overall value
                depends on what matters most to you. The price, network coverage, data or
                promotional offers:
              </p>
              <DataTable
                headers={['Carrier', 'Unlocked iPhone Deals', 'Starting Plan', 'Network', 'Best For']}
                rows={CARRIER_ROWS}
              />
              <p>So choose the one that meets your requirements.</p>
              <h3>Which Red Pocket iPhone Offers the Best Value?</h3>
              <p>
                Apart from the iPhone 17 Pro, RedPocket also offers other unlocked iPhone models
                without agreements and contracts along with a $150 rebate on all. So here is how
                much they cost and what they are best for:
              </p>
              <DataTable
                headers={['Model', 'Sale Price', 'Who Should Buy It?', 'Why Choose It?']}
                rows={IPHONE_ROWS.map((row) => {
                  if (row[0] === 'iPhone 17') {
                    return [row[0], row[1], row[2], <>Offers the best balance of performance, features and <a href="https://www.redpocket.com/shop/iphone/apple-iphone-17-unlocked">price</a> for most users.</>];
                  }
                  if (row[0] === 'iPhone 17 Pro Max') {
                    return [row[0], row[1], row[2], <>Perfect for gaming, streaming, multitasking, and longer battery life. Check <a href="https://www.redpocket.com/shop/iphone/apple-iphone-17-pro-max-unlocked">here</a></>];
                  }
                  return row;
                })}
              />
              <p>
                <strong>Note</strong>: This price is shared as of 5 August 2026, visit this{' '}
                <a href="https://www.redpocket.com/shop">website</a>to check the latest prices
                along with discounts.
              </p>
            </section>

            <section className="tw-section" id="checklist">
              <h2>Buying Checklist Before Placing Your Order</h2>
              <p>
                Before purchasing the RedPocket iPhone 17 Pro, take a few minutes to review these
                10 things to avoid surprises later.
              </p>
              <ol>
                <li>Confirm the phone is in stock, especially during new iPhone launches or major sales.</li>
                <li>Choose the right storage capacity and colour before checking out.</li>
                <li>Read the rebate terms to understand the eligibility requirements and timeline.</li>
                <li>Select a qualifying monthly Buy &amp; Save plan if you want to receive the $150 rebate.</li>
                <li>Make sure you can port your existing phone number, as it’s typically required for the promotion.</li>
                <li>Plan to keep AutoPay enabled and complete the required recurring payments to qualify for the rebate.</li>
                <li>Decide whether you’ll use a physical SIM or eSIM for activation.</li>
                <li>Review the financing and trade-in options if you don’t want to pay the full price upfront.</li>
                <li>Check the return policy, including the return window and any applicable restocking or handling fees.</li>
                <li>Verify your shipping address and payment details before submitting your order to help avoid delivery delays.</li>
              </ol>
              <p>
                Spending a few minutes on this checklist can help you make the most of Red Pocket’s
                offer and ensure you qualify for all available savings.
              </p>
              <p>
                Buy your unlocked iPhone 17 Pro{' '}
                <a href="https://www.redpocket.com/shop/iphone/apple-iphone-17-pro-unlocked">HERE</a>.
              </p>
            </section>

            <section className="tw-section" id="conclusion">
              <h2>Conclusion</h2>
              <p>
                The Red Pocket iPhone 17 Pro unlocked deal is a solid option if you’re looking
                for a factory unlocked iPhone at a lower upfront price. You get a $150 rebate,
                flexible monthly plans and support for both physical SIM and eSIM.
              </p>
              <p>
                It offers good value for buyers who meet the promotion requirements. Just be sure
                to read the rebate terms carefully, especially the port-in and AutoPay conditions
                before placing your order. If you’re comfortable staying on a qualifying plan for
                a few months then this deal can save more than buying the phone at full retail
                price.
              </p>
            </section>

            <section className="tw-section tw-faq" id="faqs">
              <h2>FAQs</h2>
              {FAQS.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
