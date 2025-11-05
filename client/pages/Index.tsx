import { useState } from "react";

export default function Index() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#F5FEFE] via-[#F0F8FD] to-[#F0F8FD] px-6 py-24 md:py-32 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-90">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(15, 23, 42, 0.06) 1.25%, transparent 1.25%), linear-gradient(180deg, rgba(15, 23, 42, 0.06) 1.25%, transparent 1.25%)",
              backgroundSize: "80px 80px",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(92.8% 59.35% at 50% 50%, rgba(41, 214, 151, 0.14) 0%, transparent 38%, transparent 60%)",
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#369289] to-[#107375] rounded-xl flex items-center justify-center">
              <div className="w-8 h-8 bg-white/20 rounded-lg" />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#369289]/25 bg-[#CCFBF1]/25 mb-6">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 2L9.2 4.8L12 6L9.2 7.2L8 10L6.8 7.2L4 6L6.8 4.8L8 2ZM3.33333 11.3333L3.93333 12.7333L5.33333 13.3333L3.93333 13.9333L3.33333 15.3333L2.73333 13.9333L1.33333 13.3333L2.73333 12.7333L3.33333 11.3333ZM12.6667 8.66667L13.2667 10.0667L14.6667 10.6667L13.2667 11.2667L12.6667 12.6667L12.0667 11.2667L10.6667 10.6667L12.0667 10.0667L12.6667 8.66667Z"
                fill="#369289"
              />
            </svg>
            <span className="text-sm font-medium text-[#369289]">
              The Future of Crypto Billing
            </span>
          </div>

          {/* Hero Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#1F6CE0] via-[#369289] to-[#369289] bg-clip-text text-transparent">
              The Non-Custodial
              <br />
              Billing Layer
              <br />
            </span>
            <span className="text-[#0F172A]">for Stablecoins</span>
          </h1>

          {/* Hero Description */}
          <p className="text-lg text-[#475569] max-w-3xl mx-auto mb-12">
            Launch subscriptions and invoices in minutes. Get paid globally in
            USDC, USDT, and DAI{" "}
            <span className="font-semibold">
              without custody, chargebacks, or banks.
            </span>
          </p>

          {/* Waitlist Form */}
          <div className="max-w-xl mx-auto mb-4">
            <h3 className="text-base font-semibold text-[#0F172A] mb-2">
              Join the Early Access Waitlist
            </h3>
            <p className="text-sm text-[#475569] mb-4">
              Get early access to the API/UI and help shape the future of
              stablecoin billing.
            </p>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-5 py-4 rounded-md border border-[#E2E8F0] bg-white/90 shadow-sm text-base placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1C50D3]"
              />
              <button
                type="submit"
                className="px-6 py-4 rounded-md bg-gradient-to-r from-[#1C50D3] to-[#107375] text-white font-semibold shadow-lg shadow-[#CCFBF1]/50 hover:shadow-xl transition-shadow"
              >
                Request Early Access
              </button>
            </form>

            <p className="text-xs text-[#1C50D3] mb-6">
              By signing up, you'll be first in line for beta access and updates
              as we build.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path
                    d="M12.5 5L5.625 11.875L2.5 8.75"
                    stroke="#10B981"
                    strokeWidth="1.5625"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#334155]">Zero custody headaches</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path
                    d="M12.5 5L5.625 11.875L2.5 8.75"
                    stroke="#10B981"
                    strokeWidth="1.5625"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#334155]">No chargeback risk</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path
                    d="M12.5 5L5.625 11.875L2.5 8.75"
                    stroke="#10B981"
                    strokeWidth="1.5625"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[#334155]">Global from day one</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="px-6 py-14 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Problem */}
          <div className="p-6 rounded-3xl bg-[#F0FDFA]/50 border border-transparent">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg border border-[#F15353]/25 bg-[#E6F3FA] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 16.5C13.1421 16.5 16.5 13.1421 16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.1421 4.85786 16.5 9 16.5Z"
                    stroke="#EF4444"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M9 5.25V9.75M9 12.75H9.0075"
                    stroke="#EF4444"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">
                What Problem We're Solving
              </h3>
            </div>
            <div className="w-12 h-1.5 rounded-full bg-[#FECACA] mb-4" />
            <p className="text-base text-[#1E293B] leading-relaxed">
              Stablecoins enable instant, global payments but running
              subscriptions or automated billing in crypto is still{" "}
              <span className="font-bold text-[#DC2626]">broken.</span>{" "}
              Traditional processors force bank accounts and KYC. Custodial
              solutions make you surrender control. DIY transfers offer no
              retries, refunds, or automation.
            </p>
          </div>

          {/* Solution */}
          <div className="p-6 rounded-3xl bg-[#F0FDFA]/50 border border-transparent">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg border border-[#369289]/25 bg-[#CCFBF1] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 2.25L10.35 5.4L13.5 6.75L10.35 8.1L9 11.25L7.65 8.1L4.5 6.75L7.65 5.4L9 2.25ZM3.75 12.75L4.425 14.325L6 15L4.425 15.675L3.75 17.25L3.075 15.675L1.5 15L3.075 14.325L3.75 12.75ZM14.25 9.75L14.925 11.325L16.5 12L14.925 12.675L14.25 14.25L13.575 12.675L12 12L13.575 11.325L14.25 9.75Z"
                    fill="#10B981"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">What You Get</h3>
            </div>
            <div className="w-12 h-1.5 rounded-full bg-[#99F6E4] mb-4" />
            <p className="text-base text-[#1E293B] leading-relaxed">
              BillingBase gives you the billing infrastructure crypto deserves:{" "}
              <span className="font-bold text-[#0D9488]">
                non-custodial by design
              </span>
              , with subscriptions, invoices, automatic retries, refunds, and
              instant fulfillment, all through a clean API and UI.{" "}
              <span className="font-bold text-[#0F172A]">
                You keep custody. We handle the rest.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* From Plan Creation Section */}
      <section className="px-6 py-16 bg-[#F9FAFB]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
              From Plan Creation to Instant Fulfillment
            </h2>
            <p className="text-lg text-[#1C50D3]">In minutes, not months.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* For Developers */}
            <div className="p-6 rounded-3xl border border-[#64748B]/25 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-b from-[#1C50D3] to-[#4786FF] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M6 12L3 9L6 6"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 6L15 9L12 12"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  For Developers
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#4786FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">1</span>
                  </div>
                  <p className="text-base text-[#334155]">
                    Developer creates subscription plan via API
                  </p>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5V19M12 19L7 14M12 19L17 14"
                      stroke="#1C50D3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#4786FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">2</span>
                  </div>
                  <p className="text-base text-[#334155]">
                    Customer pays with USDC on their preferred chain
                  </p>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5V19M12 19L7 14M12 19L17 14"
                      stroke="#1C50D3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#4786FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">3</span>
                  </div>
                  <div>
                    <p className="text-base text-[#334155] mb-1">
                      Webhook fires → Access granted instantly
                    </p>
                    <p className="text-sm text-[#1C50D3]">
                      (API key, download)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Small Business */}
            <div className="p-6 rounded-3xl border border-[#64748B]/25 bg-white shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-b from-[#46B3A7] to-[#107375] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M2.25 6.75L3.75 3H14.25L15.75 6.75"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 6.75H15V13.5C15 13.8978 14.842 14.2794 14.5607 14.5607C14.2794 14.842 13.8978 15 13.5 15H4.5C4.10218 15 3.72064 14.842 3.43934 14.5607C3.15804 14.2794 3 13.8978 3 13.5V6.75Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.75 9.75H11.25"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  For Small Business
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#46B3A7] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">1</span>
                  </div>
                  <div>
                    <p className="text-base text-[#334155] mb-1">
                      Set up recurring billing in dashboard
                    </p>
                    <p className="text-sm text-[#1C50D3]">
                      (monthly software, memberships, services)
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5V19M12 19L7 14M12 19L17 14"
                      stroke="#1C50D3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#46B3A7] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">2</span>
                  </div>
                  <p className="text-base text-[#334155]">
                    Customer subscribes and pays with crypto
                  </p>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5V19M12 19L7 14M12 19L17 14"
                      stroke="#1C50D3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#46B3A7] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-semibold">3</span>
                  </div>
                  <div>
                    <p className="text-base text-[#334155] mb-1">
                      Payment confirmed → Immediate access
                    </p>
                    <p className="text-sm text-[#1C50D3]">
                      You get paid with zero chargebacks
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-base italic text-[#475569] mb-8">
            From plan creation to instant fulfillment, in minutes, not months.
          </p>

          {/* Community CTA */}
          <div className="p-10 rounded-3xl border border-[#E6F3FA] bg-[#FCFDFE] shadow-xl shadow-[#369289]/15">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0F172A] mb-6">
                Join Developers, Creators, and Small Businesses
                <br />
                Building the Future of Payments
              </h3>

              <div className="mb-6 flex justify-center">
                <div className="relative h-48 w-full max-w-3xl">
                  <div className="absolute top-0 left-1/4 w-24 h-24 rounded-full bg-pink-200 border-4 border-white shadow-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-pink-300 to-pink-400" />
                  </div>
                  <div className="absolute top-8 left-1/3 w-28 h-28 rounded-full bg-yellow-200 border-4 border-white shadow-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-yellow-300 to-yellow-400" />
                  </div>
                  <div className="absolute top-4 right-1/3 w-32 h-32 rounded-full bg-teal-300 border-4 border-white shadow-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-teal-400 to-teal-500" />
                  </div>
                  <div className="absolute top-0 right-1/4 w-28 h-28 rounded-full bg-slate-700 border-4 border-white shadow-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-slate-600 to-slate-800" />
                  </div>
                  <div className="absolute bottom-8 right-1/4 w-36 h-36 rounded-full bg-blue-500 border-4 border-white shadow-lg overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="px-4 py-3 rounded-lg border border-[#A7F3D0] bg-[#F1F5F9] flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 19.091C11.1941 19.0925 12.3766 18.8581 13.4798 18.401C14.5829 17.9441 15.5849 17.2737 16.4282 16.4283C17.2736 15.585 17.944 14.583 18.4009 13.4799C18.858 12.3767 19.0924 11.1941 19.0909 10.0001C19.0924 8.80605 18.858 7.62347 18.4009 6.52032C17.944 5.41716 17.2736 4.41518 16.4282 3.57191C15.5849 2.72652 14.5829 2.05611 13.4798 1.59915C12.3766 1.14219 11.1941 0.907714 10 0.909187C8.80596 0.907714 7.62338 1.14219 6.52023 1.59915C5.41707 2.05611 4.41509 2.72652 3.57181 3.57191C2.72643 4.41518 2.05602 5.41716 1.59906 6.52032C1.1421 7.62347 0.907622 8.80605 0.909095 10.0001C0.907622 11.1941 1.1421 12.3767 1.59906 13.4799C2.05602 14.583 2.72643 15.585 3.57181 16.4283C4.41509 17.2737 5.41707 17.9441 6.52023 18.401C7.62338 18.8581 8.80596 19.0925 10 19.091Z"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.36365 9.99998L9.09092 12.7273L14.5455 7.27271"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-base font-medium text-[#0F172A]">
                    Zero custody headaches
                  </span>
                </div>
                <div className="px-4 py-3 rounded-lg border border-[#A7F3D0] bg-[#F1F5F9] flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 19.091C11.1941 19.0925 12.3766 18.8581 13.4798 18.401C14.5829 17.9441 15.5849 17.2737 16.4282 16.4283C17.2736 15.585 17.944 14.583 18.4009 13.4799C18.858 12.3767 19.0924 11.1941 19.0909 10.0001C19.0924 8.80605 18.858 7.62347 18.4009 6.52032C17.944 5.41716 17.2736 4.41518 16.4282 3.57191C15.5849 2.72652 14.5829 2.05611 13.4798 1.59915C12.3766 1.14219 11.1941 0.907714 10 0.909187C8.80596 0.907714 7.62338 1.14219 6.52024 1.59915C5.41707 2.05611 4.41509 2.72652 3.57182 3.57191C2.72644 4.41518 2.05602 5.41716 1.59906 6.52032C1.1421 7.62347 0.907625 8.80605 0.909098 10.0001C0.907625 11.1941 1.1421 12.3767 1.59906 13.4799C2.05602 14.583 2.72644 15.585 3.57182 16.4283C4.41509 17.2737 5.41707 17.9441 6.52024 18.401C7.62338 18.8581 8.80596 19.0925 10 19.091Z"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.36364 9.99998L9.09091 12.7273L14.5455 7.27271"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-base font-medium text-[#0F172A]">
                    No chargeback risk
                  </span>
                </div>
                <div className="px-4 py-3 rounded-lg border border-[#A7F3D0] bg-[#F1F5F9] flex items-center gap-3">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 19.091C11.1941 19.0925 12.3766 18.8581 13.4798 18.401C14.5829 17.9441 15.5849 17.2737 16.4282 16.4283C17.2736 15.585 17.944 14.583 18.4009 13.4799C18.858 12.3767 19.0924 11.1941 19.0909 10.0001C19.0924 8.80605 18.858 7.62347 18.4009 6.52032C17.944 5.41716 17.2736 4.41518 16.4282 3.57191C15.5849 2.72652 14.5829 2.05611 13.4798 1.59915C12.3766 1.14219 11.1941 0.907714 10 0.909187C8.80596 0.907714 7.62338 1.14219 6.52023 1.59915C5.41707 2.05611 4.41509 2.72652 3.57181 3.57191C2.72643 4.41518 2.05602 5.41716 1.59906 6.52032C1.1421 7.62347 0.907622 8.80605 0.909095 10.0001C0.907622 11.1941 1.1421 12.3767 1.59906 13.4799C2.05602 14.583 2.72643 15.585 3.57181 16.4283C4.41509 17.2737 5.41707 17.9441 6.52023 18.401C7.62338 18.8581 8.80596 19.0925 10 19.091Z"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.36365 9.99998L9.09092 12.7273L14.5455 7.27271"
                      stroke="#46B3A7"
                      strokeWidth="1.81818"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-base font-medium text-[#0F172A]">
                    Global from day one
                  </span>
                </div>
              </div>

              <p className="text-lg italic text-[#475569]">
                We're building for the developers who've asked:{" "}
                <span className="font-semibold text-[#0F172A]">
                  'Why isn't this easier?'
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
              Core Features
            </h2>
            <p className="text-lg text-[#1C50D3]">
              Everything you need to run subscriptions and billing in crypto.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Plans & Subscriptions */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5A8BFF] to-[#2E5BFF] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">↺</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Plans & Subscriptions
                </h3>
                <p className="text-base text-[#475569]">
                  Recurring billing with automatic retries and grace periods.
                  Accept USDC, USDT, or DAI across Base, Polygon, and Arbitrum.
                </p>
              </div>
            </div>

            {/* Invoices & Omni-Invoices */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#38D0C5] to-[#1BA098] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">🧾</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Invoices & Omni-Invoices
                </h3>
                <p className="text-base text-[#475569]">
                  One link, multiple chains. Customers pick their preferred
                  network and token—no confusion, no underpays.
                </p>
              </div>
            </div>

            {/* Automatic Retries */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#9F57FF] to-[#6C2DEB] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">↻</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Automatic Retries & Revocation
                </h3>
                <p className="text-base text-[#475569]">
                  Missed payment? We retry 5 times. When billing lapses, access
                  revokes automatically.
                </p>
              </div>
            </div>

            {/* Refunds */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF9154] to-[#FF6647] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">↩</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Refunds
                </h3>
                <p className="text-base text-[#475569]">
                  Issue full or partial refunds with complete audit trails.
                </p>
              </div>
            </div>

            {/* RiskService */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6E6E] to-[#EB3D4D] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">🛡</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  RiskService
                </h3>
                <p className="text-base text-[#475569]">
                  Real-time wallet screening against sanctions lists. Protect
                  your business without becoming a gatekeeper.
                </p>
              </div>
            </div>

            {/* Multi-Chain Support */}
            <div className="relative p-6 rounded-3xl border border-[#64748B]/25 bg-[#FCFDFE] shadow-sm overflow-hidden">
              <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1F5F9] to-[#D1FAE5] opacity-70" />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#36C67F] to-[#0CA678] flex items-center justify-center mb-6">
                  <span className="text-white text-lg">🌐</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                  Multi-Chain Support
                </h3>
                <p className="text-base text-[#475569]">
                  Base, Polygon, Arbitrum. Multiple tokens (USDC, USDT, DAI).
                  Webhooks for instant notifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
              How It Works
            </h2>
            <p className="text-lg text-[#1C50D3]">
              Three simple steps to launch your stablecoin billing
              infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Create Plans */}
            <div className="p-6 rounded-3xl border border-[#64748B]/25 bg-white shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F68FF] to-[#2952FF] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M5.99999 4.66675L2.66666 8.00008L5.99999 11.3334"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 4.66675L13.3333 8.00008L10 11.3334"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                Create Plans & Invoices
              </h3>
              <p className="text-base text-[#475569]">
                Use our API or CLI to set up subscriptions, one-time payments,
                or multi-chain invoices in seconds. Integrate directly into your
                website or app.
              </p>
            </div>

            {/* Share Links */}
            <div className="p-6 rounded-3xl border border-[#64748B]/25 bg-white shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2AD3B8] to-[#109C8C] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M7.06 8.9401C6.81166 8.69028 6.67228 8.35235 6.67228 8.0001C6.67228 7.64785 6.81166 7.30992 7.06 7.0601L9.18 4.9401C9.55913 4.58682 10.0606 4.39449 10.5787 4.40363C11.0969 4.41277 11.5912 4.62267 11.9577 4.98911C12.3241 5.35554 12.534 5.8499 12.5431 6.36804C12.5523 6.88617 12.3599 7.38763 12.0067 7.76677L11.0667 8.70677"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.94 7.06006C9.18833 7.30988 9.32772 7.64781 9.32772 8.00006C9.32772 8.35231 9.18833 8.69024 8.94 8.94006L6.82 11.0601C6.44087 11.4133 5.93941 11.6057 5.42127 11.5965C4.90314 11.5874 4.40878 11.3775 4.04234 11.0111C3.67591 10.6446 3.46601 10.1503 3.45687 9.63212C3.44772 9.11398 3.64005 8.61253 3.99333 8.23339L4.93333 7.29339"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                Share Payment Links
              </h3>
              <p className="text-base text-[#475569]">
                Customers choose their chain and token. Works with any wallet.
                QR codes and deeplinks included.
              </p>
            </div>

            {/* Automate */}
            <div className="p-6 rounded-3xl border border-[#64748B]/25 bg-white shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7E6BFF] to-[#5143FF] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 4V8L10.6667 9.33333"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 8.00008C14.0093 9.35665 13.5586 10.6763 12.7215 11.7438C11.8843 12.8113 10.7101 13.5636 9.39041 13.878C8.07073 14.1923 6.68347 14.0502 5.45497 13.4747C4.22647 12.8992 3.22924 11.9244 2.62599 10.7093C2.02273 9.49423 1.84907 8.11056 2.13332 6.78407C2.41757 5.45758 3.14296 4.26657 4.19114 3.40536C5.23932 2.54414 6.54842 2.06356 7.90486 2.04202C9.26129 2.02048 10.585 2.45925 11.66 3.28674"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-3">
                Automate Everything
              </h3>
              <p className="text-base text-[#475569]">
                Webhooks notify your backend on payment. Auto-grant API credits,
                or downloads. Auto-revoke when subscriptions lapse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Built For */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
              Built For
            </h2>
            <p className="text-lg text-[#1C50D3]">
              Designed for everyone who needs flexible, global payment
              infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Indie SaaS */}
            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5691FF] to-[#2E5BFF] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">1</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                  Indie SaaS
                </h3>
                <p className="text-base text-[#475569]">
                  No chargebacks. Lower fees. Accept customers traditional
                  processors reject.
                </p>
              </div>
            </div>

            {/* Crypto Startups */}
            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4EE5D1] to-[#1FA197] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">2</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                  Crypto Startups
                </h3>
                <p className="text-base text-[#475569]">
                  Multi-chain checkout with compliance built-in. Non-custodial
                  means simplified licensing.
                </p>
              </div>
            </div>

            {/* Creator Communities */}
            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#59D676] to-[#14A44D] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">3</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                  Creator Communities
                </h3>
                <p className="text-base text-[#475569]">
                  Charge members globally without geographic restrictions or
                  payment processor limitations.
                </p>
              </div>
            </div>

            {/* Small Business */}
            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9154] to-[#FF6647] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">4</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                  Small Business Owners
                </h3>
                <p className="text-base text-[#475569]">
                  Accept crypto payments without exchange accounts or complex
                  integrations. Get paid directly to your wallet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-12 bg-gradient-to-b from-[#F5FEFE] via-white to-white">
        <div className="max-w-4xl mx-auto">
          <div className="p-10 rounded-[40px] border border-[#E2E8F0] bg-white/95 shadow-xl shadow-[#0F766E]/8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg text-[#1C50D3] mb-6">
                Everything you need, one straightforward price.
              </p>

              <div className="inline-block px-4 py-1.5 rounded-full border border-[#A7F3D0] bg-[#F1F5F9] mb-6">
                <span className="text-sm font-medium text-[#047857]">
                  Standard Plan
                </span>
              </div>

              <div className="mb-2">
                <div className="flex items-end justify-center gap-2">
                  <span className="text-5xl font-bold text-[#0F172A]">
                    2.0%
                  </span>
                  <span className="text-sm font-bold text-[#1C50D3] mb-2 tracking-wide">
                    per transaction
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#475569] mb-8">
                All features included, no hidden fees
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-8">
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  Multi-chain (Base, Polygon, Arbitrum)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  All tokens (USDC, USDT, DAI)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  Subscriptions, invoices, refunds
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  RiskService screening
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  Webhooks, API & UI
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="mt-0.5"
                >
                  <path
                    d="M15 4.5L6.75 12.75L3 9"
                    stroke="#10B981"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm text-[#334155]">
                  Automatic retries & grace periods
                </span>
              </div>
            </div>

            <button className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-[#1C50D3] to-[#107375] text-white font-semibold shadow-lg shadow-[#CCFBF1]/50 hover:shadow-xl transition-shadow mb-3">
              Start Building
            </button>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-[#1C50D3]">
              <div className="flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M13.3333 4L6 11.3333L2.66666 8"
                    stroke="#10B981"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M13.3333 4L6 11.3333L2.66667 8"
                    stroke="#10B981"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>No monthly minimums</span>
              </div>
              <div className="flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M13.3333 4L6.00001 11.3333L2.66667 8"
                    stroke="#10B981"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-gradient-to-b from-[#D9E8FF] via-[#D8F6FF] to-[#D8F6FF]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#5EEAD4]/50 bg-white/60 shadow-sm mb-8">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 2L9.2 4.8L12 6L9.2 7.2L8 10L6.8 7.2L4 6L6.8 4.8L8 2ZM3.33333 11.3333L3.93333 12.7333L5.33333 13.3333L3.93333 13.9333L3.33333 15.3333L2.73333 13.9333L1.33333 13.3333L2.73333 12.7333L3.33333 11.3333ZM12.6667 8.66667L13.2667 10.0667L14.6667 10.6667L13.2667 11.2667L12.6667 12.6667L12.0667 11.2667L10.6667 10.6667L12.0667 10.0667L12.6667 8.66667Z"
                fill="#15B79F"
              />
            </svg>
            <span className="text-sm font-medium text-[#107375]">
              Join the Future of Payments
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-semibold mb-3 leading-tight">
            <span className="text-[#0F172A]">Start Billing in</span>
            <br />
            <span className="bg-gradient-to-r from-[#1C50D3] to-[#46B3A7] bg-clip-text text-transparent">
              Stablecoins Today
            </span>
          </h2>

          <p className="text-base text-[#475569] mb-10">
            Join developers, creators, and small businesses building the future
            of payments.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex gap-6 max-w-2xl mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-4 rounded-lg border border-white/80 bg-white shadow-sm text-base placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1C50D3]"
            />
            <button
              type="submit"
              className="px-6 py-4 rounded-md bg-gradient-to-r from-[#1C50D3] to-[#107375] text-white font-semibold shadow-lg shadow-[#CCFBF1]/50 hover:shadow-xl transition-shadow"
            >
              Get Early Access
            </button>
          </form>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-3">
              Compliance Without Custody
            </h2>
            <p className="text-lg text-[#1C50D3] max-w-4xl mx-auto">
              Non-custodial architecture means no money transmitter licensing in
              most jurisdictions. RiskService adds wallet screening against OFAC
              sanctions and risk categories—without requiring payer KYC.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2AD3B8] to-[#109C8C] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M12 6H3.99999C3.26361 6 2.66666 6.59695 2.66666 7.33333V12C2.66666 12.7364 3.26361 13.3333 3.99999 13.3333H12C12.7364 13.3333 13.3333 12.7364 13.3333 12V7.33333C13.3333 6.59695 12.7364 6 12 6Z"
                    stroke="white"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M5.33334 6.00016V4.00016C5.33334 3.29292 5.61429 2.61464 6.11439 2.11454C6.61449 1.61445 7.29277 1.3335 8.00001 1.3335C8.70725 1.3335 9.38553 1.61445 9.88563 2.11454C10.3857 2.61464 10.6667 3.29292 10.6667 4.00016V6.00016"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                Non-Custodial
              </h3>
              <p className="text-lg text-[#475569]">
                Customers pay directly to your wallet. We never hold funds.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2AD3B8] to-[#109C8C] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2L12.6667 4.66667V8C12.6667 11.3333 10.3333 13.3333 8 14C5.66667 13.3333 3.33333 11.3333 3.33333 8V4.66667L8 2Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.33333 7.99984L7.33333 8.99984L9.66667 6.6665"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                Built-in Screening
              </h3>
              <p className="text-lg text-[#475569]">
                RiskService screens wallets against sanctions lists
                automatically.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-[#E2E8F0] bg-white shadow-lg shadow-[#0F172A]/8">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2AD3B8] to-[#109C8C] flex items-center justify-center mb-6">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8.00001 14.0002C5.14268 13.1115 3.33334 11.3335 3.33334 9.3335V3.3335L8.00001 1.3335L12.6667 3.3335V9.3335C12.6667 11.3335 10.8573 13.1115 8.00001 14.0002Z"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 7.33333L7.33333 8.66667L10 6"
                    stroke="white"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                Stay Compliant
              </h3>
              <p className="text-lg text-[#475569]">
                Reduced regulatory burden while maintaining security.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl border border-[#A7F3D0] bg-[#F1F5F9] text-center">
            <p className="text-sm text-[#047857]">
              <span className="font-medium">Result: </span>
              <span className="font-semibold text-[#065F46]">
                Stay compliant while keeping control.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0F172A] mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#1C50D3]">
              Everything you need to know about BillingBase
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Do we hold customer funds?",
              "What chains and tokens?",
              "What if I'm not technical?",
              "Is it compliant?",
              "Can I issue refunds?",
              "What about chargebacks?",
            ].map((question, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-[#64748B]/25 bg-white shadow-sm"
              >
                <button className="w-full flex items-center justify-between text-left">
                  <span className="text-lg font-medium text-[#0F172A]">
                    {question}
                  </span>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M4.5 7.5L9 12L13.5 7.5"
                      stroke="#0D9488"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#369289] to-[#107375] rounded-2xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">BillingBase</h3>
                  <p className="text-[#94A3B8]">Billing Without Borders</p>
                </div>
              </div>
              <p className="text-base text-[#94A3B8]">
                The Non-Custodial Billing Layer for Stablecoins. Accept
                recurring payments without custody, chargebacks, or banks.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-[#334155] flex items-center justify-center hover:bg-[#334155] transition"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.32001 2.33351C3.76204 2.33528 4.18526 2.51257 4.49657 2.82638C4.80788 3.14019 4.98178 3.56482 4.98001 4.00684C4.97825 4.44887 4.80096 4.87209 4.48714 5.1834C4.17333 5.49471 3.74871 5.66861 3.30668 5.66684C2.86465 5.66507 2.44143 5.48778 2.13012 5.17397C1.81881 4.86016 1.64491 4.43554 1.64668 3.99351C1.64845 3.55148 1.82574 3.12826 2.13955 2.81695C2.45336 2.50564 2.87799 2.33174 3.32001 2.33351ZM2.00001 5.98684H4.64001V14.0002H2.00001V5.98684ZM6.50001 5.98684H8.66668V7.08018H8.70001C9.00001 6.51351 9.74001 5.91351 10.84 5.91351C13.1267 5.91351 13.5533 7.42018 13.5533 9.38018V14.0002H10.92V10.4468C10.92 9.60018 10.9 8.51351 9.74001 8.51351C8.55335 8.51351 8.37335 9.43351 8.37335 10.3802V14.0002H6.50001V5.98684Z"
                      fill="#CBD5E1"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-[#334155] flex items-center justify-center hover:bg-[#334155] transition"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 2H5.73333L7.8 5.2L10.5333 2H14L9.6 7L14.3333 14H11.6L9.2 10.4L6 14H2L6.73333 8.66667L3 2ZM4.6 3.33333L12 12.6667H12.8L5.2 3.33333H4.6Z"
                      fill="#CBD5E1"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full border border-[#334155] flex items-center justify-center hover:bg-[#334155] transition"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2.66668 3.3335H13.3333C13.687 3.3335 14.0261 3.47397 14.2762 3.72402C14.5262 3.97407 14.6667 4.31321 14.6667 4.66683V11.3335C14.6667 11.6871 14.5262 12.0263 14.2762 12.2763C14.0261 12.5264 13.687 12.6668 13.3333 12.6668H2.66668C2.31305 12.6668 1.97392 12.5264 1.72387 12.2763C1.47382 12.0263 1.33334 11.6871 1.33334 11.3335V4.66683C1.33334 4.31321 1.47382 3.97407 1.72387 3.72402C1.97392 3.47397 2.31305 3.3335 2.66668 3.3335ZM2.66668 4.66683V4.80016L8.00001 8.1335L13.3333 4.80016V4.66683H2.66668ZM13.3333 11.3335V6.5335L8.00001 9.86683L2.66668 6.5335V11.3335H13.3333Z"
                      fill="#CBD5E1"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-bold mb-4">Product</h4>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="#"
                      className="text-[#CBD5E1] hover:text-white transition"
                    >
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <span className="text-[#94A3B8]">Documentation</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Legal</h4>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="#"
                      className="text-[#CBD5E1] hover:text-white transition"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-[#CBD5E1] hover:text-white transition"
                    >
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-10">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-center text-sm text-[#94A3B8]">
              © 2025 BillingBase. The Non-Custodial Billing Layer for
              Stablecoins. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
