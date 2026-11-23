import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bmaart.com";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Bikroymart BD Privacy Policy - Learn how we collect, use, and protect your personal information and transaction details.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Bikroymart BD",
    description:
      "Learn how Bikroymart BD collects, protects, and handles your personal information securely.",
    url: `${SITE_URL}/privacy-policy`,
    siteName: "Bikroymart BD",
    type: "website",
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Bikroymart BD Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Bikroymart BD",
    description: "Learn how Bikroymart BD safeguards your data.",
    images: ["/og-image.png?v=2"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#00215B] mb-2">Privacy Policy</h1>
        <p className="text-xs text-gray-500 mb-6">Last Updated: 09 July 2026</p>

        <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">স্বাগতম Bikroymart BD-এ।</h2>
            <p>Bikroymart BD আপনার ব্যক্তিগত তথ্যের গোপনীয়তা রক্ষা করতে প্রতিশ্রুতিবদ্ধ। এই Privacy Policy-তে ব্যাখ্যা করা হয়েছে আমরা কী ধরনের তথ্য সংগ্রহ করি, কীভাবে ব্যবহার করি এবং কীভাবে সুরক্ষিত রাখি। আমাদের ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি এই নীতিমালার সাথে সম্মত হচ্ছেন।</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">Welcome to Bikroymart BD.</h2>
            <p>At Bikroymart BD, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, disclose, and safeguard your information when you visit our website, create an account, or purchase products from us.</p>
            <p>By accessing or using our website, you acknowledge that you have read and agreed to this Privacy Policy.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">১. আমরা কী ধরনের তথ্য সংগ্রহ করি / 1. Information We Collect</h2>
            <p>আপনি অর্ডার করা, অ্যাকাউন্ট তৈরি করা বা আমাদের সাথে যোগাযোগ করার সময় আমরা নিম্নলিখিত তথ্য সংগ্রহ করতে পারি:</p>
            <p>We may collect the following categories of information when you use our website or services:</p>

            <h3 className="text-base font-semibold text-[#00215B] mt-4 mb-2">Personal Information</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Full Name / পূর্ণ নাম</li>
              <li>Mobile Number / মোবাইল নম্বর</li>
              <li>Email Address (if provided) / ইমেইল ঠিকানা (যদি প্রদান করেন)</li>
              <li>Delivery &amp; Billing Address / ডেলিভারি ও বিলিং ঠিকানা</li>
              <li>Order Information / অর্ডার সংক্রান্ত তথ্য</li>
            </ul>

            <h3 className="text-base font-semibold text-[#00215B] mt-4 mb-2">Payment Information</h3>
            <p>আপনার নিরাপত্তার স্বার্থে Bikroymart BD কোনো ডেবিট বা ক্রেডিট কার্ডের পূর্ণ তথ্য নিজস্ব সার্ভারে সংরক্ষণ করে না।</p>
            <p>For your security, Bikroymart BD does not store your complete debit or credit card details on its servers.</p>

            <h3 className="text-base font-semibold text-[#00215B] mt-4 mb-2">Technical Information</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>IP Address, Browser Information &amp; Device Information</li>
              <li>Operating System, Website Usage Data</li>
              <li>Cookies and Similar Technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">২. তথ্য কেন ব্যবহার করি / 2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>অর্ডার গ্রহণ, প্রক্রিয়াকরণ ও ডেলিভারি নিশ্চিত করতে। / Process and fulfill your orders.</li>
              <li>গ্রাহক সহায়তা প্রদান করতে। / Provide customer support and respond to inquiries.</li>
              <li>পেমেন্ট যাচাই করতে। / Verify payments and prevent fraudulent transactions.</li>
              <li>নতুন অফার, ডিসকাউন্ট ও আপডেট জানাতে (আপনার সম্মতিতে)। / Send promotional offers, discounts, and updates (with your consent).</li>
              <li>ওয়েবসাইটের নিরাপত্তা ও কার্যকারিতা উন্নত করতে। / Improve website functionality and performance.</li>
              <li>প্রতারণা ও অননুমোদিত কার্যকলাপ প্রতিরোধ করতে। / Detect, prevent, and investigate fraud or unauthorized activities.</li>
              <li>আইনগত বাধ্যবাধকতা পালন করতে। / Comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৩. Cookies</h2>
            <p>আমাদের ওয়েবসাইট Cookies ব্যবহার করতে পারে যাতে আপনার লগইন অবস্থা মনে রাখা যায়, শপিং কার্ট সংরক্ষণ করা যায় এবং ওয়েবসাইটের কার্যকারিতা উন্নত করা যায়।</p>
            <p>You may disable Cookies through your browser settings. However, doing so may limit certain features and functionality of our website.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৪. তথ্যের নিরাপত্তা / 4. Data Security</h2>
            <p>আপনার ব্যক্তিগত তথ্য সুরক্ষার জন্য আমরা যুক্তিসঙ্গত প্রযুক্তিগত ও প্রশাসনিক নিরাপত্তা ব্যবস্থা গ্রহণ করি। তবে ইন্টারনেটের মাধ্যমে তথ্য আদান-প্রদান শতভাগ নিরাপদ নিশ্চিত করা সম্ভব নয়।</p>
            <p>We implement appropriate technical and organizational security measures to protect your personal information. You are responsible for maintaining the confidentiality of your account credentials.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৫. তৃতীয় পক্ষের সাথে তথ্য শেয়ার / 5. Sharing of Information</h2>
            <p>আমরা আপনার ব্যক্তিগত তথ্য বিক্রি বা ভাড়া দিই না। প্রয়োজনে নিম্নোক্ত পক্ষের সাথে সীমিত তথ্য শেয়ার করা হতে পারে:</p>
            <p>Bikroymart BD does not sell, rent, or trade your personal information. We may share limited information only when necessary with:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Courier and Delivery Partners / কুরিয়ার ও ডেলিভারি পার্টনার</li>
              <li>Payment Service Providers / পেমেন্ট সার্ভিস প্রদানকারী</li>
              <li>Technology and IT Service Providers / প্রযুক্তিগত সেবা প্রদানকারী</li>
              <li>Government or Regulatory Authorities (when required by law) / আইন অনুযায়ী সরকারি কর্তৃপক্ষ</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৬. পেমেন্ট তথ্য / 6. Payment Information</h2>
            <p>আপনার নিরাপত্তার স্বার্থে Bikroymart BD কোনো ডেবিট বা ক্রেডিট কার্ডের পূর্ণ তথ্য নিজস্ব সার্ভারে সংরক্ষণ করে না। অনলাইন পেমেন্ট অনুমোদিত নিরাপদ পেমেন্ট গেটওয়ের মাধ্যমে সম্পন্ন হয়।</p>
            <p>All online payments are processed through secure and authorized payment gateways that comply with applicable security standards.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৭. আপনার অধিকার / 7. Your Rights</h2>
            <p>আপনি যেকোনো সময়:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>আপনার ব্যক্তিগত তথ্য দেখতে চাইতে পারেন। / Access your personal information.</li>
              <li>ভুল তথ্য সংশোধনের অনুরোধ করতে পারেন। / Request correction of inaccurate information.</li>
              <li>নির্দিষ্ট ক্ষেত্রে তথ্য মুছে ফেলার অনুরোধ করতে পারেন। / Request deletion of your personal information.</li>
              <li>প্রচারণামূলক বার্তা গ্রহণ বন্ধ করতে পারেন। / Opt out of receiving promotional communications.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৮. শিশুদের গোপনীয়তা / 8. Children&apos;s Privacy</h2>
            <p>১৩ বছরের কম বয়সী শিশুদের কাছ থেকে ইচ্ছাকৃতভাবে ব্যক্তিগত তথ্য সংগ্রহ করা হয় না। এ ধরনের তথ্য সংগ্রহ হয়েছে বলে জানা গেলে তা দ্রুত মুছে ফেলা হবে।</p>
            <p>Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">৯. তৃতীয় পক্ষের লিংক / 9. Third-Party Websites</h2>
            <p>আমাদের ওয়েবসাইটে অন্য ওয়েবসাইটের লিংক থাকতে পারে। সেসব ওয়েবসাইটের Privacy Policy ও কার্যক্রমের জন্য Bikroymart BD দায়ী নয়।</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">১০. Privacy Policy পরিবর্তন / 10. Changes to This Policy</h2>
            <p>প্রয়োজন অনুযায়ী আমরা যেকোনো সময় এই Privacy Policy হালনাগাদ করতে পারি। পরিবর্তিত নীতিমালা এই পেজে প্রকাশের সাথে সাথে কার্যকর হবে।</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#00215B] mt-6 mb-3">১১. যোগাযোগ / 11. Contact Us</h2>
            <p>Privacy Policy বা আপনার ব্যক্তিগত তথ্য সম্পর্কিত যেকোনো প্রশ্নের জন্য আমাদের সাথে যোগাযোগ করুন।</p>
            <div className="bg-gray-50 rounded-lg p-4 mt-3">
              <p className="font-semibold text-[#00215B]">Bikroymart BD</p>
              <p>Email: bikroymartbd24@gmail.com</p>
              <p>Phone: 01713678644</p>
              <p>WhatsApp: 01713678644</p>
              <p>Facebook: <a href="https://www.facebook.com/bmaartbd" target="_blank" rel="noopener noreferrer" className="text-[#EC008C] hover:underline">facebook.com/bmaartbd</a></p>
              <p>Website: <a href="https://bmaart.com" target="_blank" rel="noopener noreferrer" className="text-[#EC008C] hover:underline">bmaart.com</a></p>
              <p className="mt-2 text-gray-500">Customer Support: শনিবার – বৃহস্পতিবার, সকাল ১০:০০টা থেকে রাত ৯:০০টা</p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
