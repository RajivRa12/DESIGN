export default function Partners() {
  const partners = [
    { name: "TechCorp Global", logo: "TC" },
    { name: "SecureBank", logo: "SB" },
    { name: "DataSecure Inc", logo: "DS" },
    { name: "CyberShield", logo: "CS" },
    { name: "RiskTech Solutions", logo: "RT" },
    { name: "FinanceHub", logo: "FH" },
    { name: "HealthGuard", logo: "HG" },
    { name: "CloudSafe", logo: "CS" },
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-black mb-3">Trusted By Industry Leaders</h2>
        <p className="text-gray-600">
          Organizations worldwide trust us for digital risk management excellence
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-orange-500 transition-all hover:shadow-lg group"
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform">
                {partner.logo}
              </div>
              <div className="text-sm font-semibold text-gray-700">{partner.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
