export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-4xl mx-auto border-b border-gray-100">
        <a href="/" className="text-2xl font-bold" style={{ color: "#8B5CF6" }}>
          traksy
        </a>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: April 18, 2026</p>

        <div className="space-y-10 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>
              Welcome to <strong>Traksy</strong>. We are committed to protecting your personal
              information and your right to privacy. This Privacy Policy explains what information
              we collect, how we use it, and what rights you have in relation to it.
            </p>
            <p className="mt-3">
              By using the Traksy app or website, you agree to the collection and use of
              information in accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>
                <strong>Account information:</strong> Name and email address when you create an account.
              </li>
              <li>
                <strong>Expense data:</strong> Amounts, categories, dates, and notes that you
                manually enter into the app.
              </li>
              <li>
                <strong>Device information:</strong> Device type, operating system version, and
                unique device identifiers for analytics and crash reporting purposes.
              </li>
              <li>
                <strong>Usage data:</strong> Information about how you interact with the app
                (screens visited, features used) to improve user experience.
              </li>
            </ul>
            <p className="mt-3">
              We do <strong>not</strong> collect or access your bank accounts, payment cards,
              or any financial institution credentials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
            <p>We use the collected information for the following purposes:</p>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>To provide and maintain the Traksy service.</li>
              <li>To sync your expense data across your devices (if you are signed in).</li>
              <li>To improve, personalize, and expand our app's functionality.</li>
              <li>To detect and prevent technical issues, bugs, or crashes.</li>
              <li>To communicate with you regarding updates, security notices, or support requests.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Data Storage and Security</h2>
            <p>
              Your data is stored securely. We implement industry-standard security measures
              including encryption in transit (TLS) and at rest to protect your personal information.
            </p>
            <p className="mt-3">
              Expense data you enter is stored locally on your device and, if you opt in to
              cloud sync, on our secure servers. We retain your data for as long as your account
              is active or as needed to provide you with our services.
            </p>
            <p className="mt-3">
              No method of transmission over the Internet or method of electronic storage is 100%
              secure. While we strive to protect your data, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Sharing of Information</h2>
            <p>
              We do <strong>not</strong> sell, trade, or rent your personal information to third
              parties. We may share data only in the following limited circumstances:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li>
                <strong>Service providers:</strong> Trusted third-party vendors who assist us in
                operating the app (e.g., cloud hosting, analytics), under strict confidentiality
                agreements.
              </li>
              <li>
                <strong>Legal requirements:</strong> If required by law or in response to valid
                legal requests (e.g., a court order or government authority).
              </li>
              <li>
                <strong>Business transfers:</strong> In the event of a merger, acquisition, or
                sale of assets, your data may be transferred as part of that transaction.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Children's Privacy</h2>
            <p>
              Traksy is not intended for use by children under the age of 13. We do not knowingly
              collect personal information from children under 13. If we become aware that a child
              under 13 has provided us with personal information, we will delete it immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Your Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your data:</p>
            <ul className="list-disc list-inside mt-3 space-y-2">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data at any time.</li>
              <li><strong>Portability:</strong> Request your data in a portable, machine-readable format.</li>
              <li><strong>Objection:</strong> Object to the processing of your personal data.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us at the email address below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Third-Party Services</h2>
            <p>
              Traksy may use third-party services such as Google Analytics or Firebase for crash
              reporting and usage analytics. These services have their own privacy policies governing
              the use of your information. We encourage you to review them.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              significant changes by updating the "Last updated" date at the top of this page
              and, where appropriate, by sending you a notification through the app.
            </p>
            <p className="mt-3">
              We encourage you to review this policy periodically to stay informed about how
              we are protecting your information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data
              practices, please contact us at:
            </p>
            <div
              className="mt-4 p-4 rounded-xl border"
              style={{ borderColor: "#EDE9FE", backgroundColor: "#FAF5FF" }}
            >
              <p className="font-semibold" style={{ color: "#8B5CF6" }}>Traksy Support</p>
              <p className="text-sm text-gray-600 mt-1">Email: <a href="mailto:support@traksy.app" className="underline" style={{ color: "#8B5CF6" }}>support@traksy.app</a></p>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-gray-400 border-t border-gray-100 mt-12">
        <span className="font-bold" style={{ color: "#8B5CF6" }}>traksy</span>
        {" "}© {new Date().getFullYear()} — All rights reserved.
      </footer>
    </div>
  );
}
