const ITEMS = [
  '40,000+ Hand-Tied Bandhani Knots',
  'Antique Dabka & Zardozi',
  'Made to Measure · 90-Day Atelier',
  'Handloom Mulberry Silk & Gajji',
  'Lucknowi Chikankari Shadow-Work',
  'Private Bridal Consultations',
];

export function EditorialMarquee() {
  return (
    <div
      aria-label="Atelier Craft Highlights"
      className="overflow-hidden border-y border-[#DFB253]/25 bg-[#120F0D] py-3.5 text-[#FAF6EE]"
    >
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-6">
            <span className="micro-label whitespace-nowrap text-[#FAF6EE]/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB253]" />
          </div>
        ))}
      </div>
    </div>
  );
}
