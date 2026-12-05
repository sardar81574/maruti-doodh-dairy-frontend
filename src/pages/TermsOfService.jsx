
import { Link } from "react-router-dom";
import { FileText, ArrowLeft } from "lucide-react";

function TermsOfService() {
  return (
    <main className="min-h-screen bg-[#fffdf5] px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-green-900 font-semibold mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-green-950 text-yellow-400 p-3 rounded-xl">
              <FileText size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-green-950">
                Terms of Service
              </h1>
              <p className="text-sm text-gray-500">
                Maruti Doodh Dairy
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-8">
            Last updated: December 6, 2026
          </p>

          <div className="space-y-7 text-gray-700 leading-7">
            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using the Maruti Doodh Dairy website or
                application, you agree to these Terms of Service. If you
                do not agree, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                2. Our Services
              </h2>
              <p>
                Maruti Doodh Dairy provides an online platform for customers
                to view available dairy products and place orders, subject
                to product availability and delivery service in their area.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                3. Customer Accounts
              </h2>
              <p>
                Customers may create an account using the registration
                options provided, including Google Sign-In where available.
                You are responsible for providing accurate information
                and keeping access to your account secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                4. Orders and Availability
              </h2>
              <p>
                Product listings, prices, and availability may change.
                Placing an order does not guarantee acceptance. Orders
                are subject to confirmation by Maruti Doodh Dairy.
                We will communicate relevant order updates through
                the available channels.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                5. Pricing and Payments
              </h2>
              <p>
                Prices are displayed on the website or application and
                may be updated. Available payment methods and any
                applicable charges will be shown during checkout.
                Customers should review their order total before
                confirming a purchase.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                6. Delivery
              </h2>
              <p>
                Delivery depends on service availability, the address
                provided, product availability, and other operational
                conditions. Customers should provide a complete and
                accurate delivery address and contact number.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                7. Cancellations and Refunds
              </h2>
              <p>
                Order cancellation and refund requests are handled
                according to the applicable order status and the
                cancellation and refund process communicated by
                Maruti Doodh Dairy. Please contact us for assistance.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                8. Acceptable Use
              </h2>
              <p>
                You agree not to misuse the website or application,
                interfere with its operation, attempt unauthorized
                access, or provide false information when placing orders.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                9. Intellectual Property
              </h2>
              <p>
                Website content, branding, design, and other materials
                belonging to Maruti Doodh Dairy may not be copied or
                reused without appropriate permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                10. Changes to These Terms
              </h2>
              <p>
                We may update these Terms of Service when our services
                or operating practices change. Updated terms will be
                published on this page.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                11. Contact Us
              </h2>
              <p>
                For questions about these terms, orders, or our services,
                please contact us through our website.
              </p>
              <Link
                to="/contact"
                className="inline-block mt-3 text-green-800 font-bold underline"
              >
                Contact Maruti Doodh Dairy
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default TermsOfService;
