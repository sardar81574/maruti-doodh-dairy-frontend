
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowLeft } from "lucide-react";

function PrivacyPolicy() {
  const lastUpdated = "December 6, 2026";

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
              <ShieldCheck size={28} />
            </div>

            <div>
              <h1 className="text-3xl font-black text-green-950">
                Privacy Policy
              </h1>
              <p className="text-sm text-gray-500">
                Maruti Doodh Dairy
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-8">
            Last updated: {lastUpdated}
          </p>

          <div className="space-y-7 text-gray-700 leading-7">

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                1. Introduction
              </h2>
              <p>
                Maruti Doodh Dairy respects your privacy. This Privacy Policy
                explains what information may be collected when you use our
                website, mobile application, and services, and how that
                information is used.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                2. Information We Collect
              </h2>
              <p>Depending on how you use our services, we may collect:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Name and email address.</li>
                <li>Mobile number and delivery address.</li>
                <li>Order details and purchase history.</li>
                <li>Account and login-related information.</li>
                <li>Information you voluntarily provide to customer support.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                3. Google Sign-In
              </h2>
              <p>
                You may sign in using your Google account. When you choose
                Google Sign-In, we receive the basic profile information
                permitted by your Google account authorization, such as your
                name, email address, and profile information.
              </p>
              <p className="mt-2">
                We use this information to create or access your customer
                account. Google's use of your information is governed by
                Google's own Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                4. How We Use Information
              </h2>
              <p>We may use collected information to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Create and manage customer accounts.</li>
                <li>Process and deliver customer orders.</li>
                <li>Display order history and account information.</li>
                <li>Respond to customer questions and support requests.</li>
                <li>Maintain and improve our services.</li>
                <li>Protect accounts and prevent unauthorized activity.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                5. Information Sharing
              </h2>
              <p>
                We do not sell customers' personal information. Information
                may be shared with service providers when necessary to operate
                our services, process payments, provide delivery, or meet
                legal requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                6. Data Storage and Security
              </h2>
              <p>
                We take reasonable measures to protect customer information
                against unauthorized access, alteration, or disclosure.
                However, no internet-based service can guarantee absolute
                security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                7. Data Retention and Account Deletion
              </h2>
              <p>
                We retain customer information for as long as needed to
                provide our services, maintain order records, and meet
                applicable legal obligations.
              </p>
              <p className="mt-2">
                Customers can contact us through our Contact page to request
                account deletion or ask about their personal information.
                Some records may need to be retained where required by law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                8. Third-Party Services
              </h2>
              <p>
                Our services may use third-party providers for authentication,
                hosting, payment processing, and other operational functions.
                Their own privacy policies may also apply when you use those
                services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy when our services or
                practices change. The latest version will be published on
                this page with an updated date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-green-950 mb-2">
                10. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, your
                personal information, or account deletion, please contact
                us through our website's Contact page.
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

        <p className="text-center text-sm text-gray-500 mt-6">
          © {new Date().getFullYear()} Maruti Doodh Dairy. All rights reserved.
        </p>

      </div>
    </main>
  );
}

export default PrivacyPolicy;
