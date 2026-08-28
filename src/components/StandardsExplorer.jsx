import { useState } from "react";


function StandardsExplorer() {
  const [selectedStandard, setSelectedStandard] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
    const [selectedRegion, setSelectedRegion] = useState("All");

  const standards = [
    {
      id: "ip",
      icon: "🇮🇳",
      name: "Indian Pharmacopoeia",
      shortName: "IP",
      region: "India",
      description:
        "Official standards for the identity, purity and strength of medicines used in India.",
      purpose: [
        "Drug identity testing",
        "Purity and quality testing",
        "Strength and assay requirements",
        "Pharmaceutical quality control"
      ],
      reference:
        "Indian Pharmacopoeia Commission (IPC)"
    },
    {
      id: "usp",
      icon: "🇺🇸",
      name: "United States Pharmacopeia",
      shortName: "USP",
      region: "United States",
      description:
        "Pharmaceutical quality standards covering medicines, ingredients and related products.",
      purpose: [
        "Identity and purity",
        "Assay requirements",
        "Quality specifications",
        "Analytical testing"
      ],
      reference:
        "United States Pharmacopeia–National Formulary (USP–NF)"
    },
    {
      id: "bp",
      icon: "🇬🇧",
      name: "British Pharmacopoeia",
      shortName: "BP",
      region: "United Kingdom",
      description:
        "Standards and quality specifications for pharmaceutical substances and medicinal products.",
      purpose: [
        "Quality specifications",
        "Identification tests",
        "Purity testing",
        "Assay methods"
      ],
      reference:
        "British Pharmacopoeia"
    },
    {
      id: "ph-eur",
      icon: "🇪🇺",
      name: "European Pharmacopoeia",
      shortName: "Ph. Eur.",
      region: "Europe",
      description:
        "Common quality standards for medicines and pharmaceutical substances in Europe.",
      purpose: [
        "Quality control",
        "Identification",
        "Purity requirements",
        "Analytical procedures"
      ],
      reference:
        "European Pharmacopoeia"
    },
    {
      id: "jp",
      icon: "🇯🇵",
      name: "Japanese Pharmacopoeia",
      shortName: "JP",
      region: "Japan",
      description:
        "Official quality standards for drugs and pharmaceutical substances in Japan.",
      purpose: [
        "Drug quality testing",
        "Identity testing",
        "Purity testing",
        "Assay procedures"
      ],
      reference:
        "Japanese Pharmacopoeia"
    },
    {
      id: "who",
      icon: "🌍",
      name: "The International Pharmacopoeia",
      shortName: "Ph. Int.",
      region: "WHO",
      description:
        "Internationally developed quality specifications for selected pharmaceutical substances and products.",
      purpose: [
        "International quality guidance",
        "Identification",
        "Purity requirements",
        "Analytical procedures"
      ],
      reference:
        "World Health Organization"
    }
  ];
  const officialLinks = {
  ip: "https://www.ipc.gov.in/",
  usp: "https://www.usp.org/",
  bp: "https://www.pharmacopoeia.com/",
  "ph-eur": "https://www.edqm.eu/en/european-pharmacopoeia",
  jp: "https://www.pmda.go.jp/english/rs-sb-std/standards-development/jp/0009.html",
  who: "https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/the-international-pharmacopoeia",
};
const filteredStandards = standards.filter((standard) =>
  standard.name.toLowerCase().includes(searchTerm.toLowerCase())
);
<div className="standards-search">
  <input
    type="text"
    placeholder="Search pharmacopoeia..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
  <div className="standards-toolbar">

  <div className="standards-search">
    <input
      type="text"
      placeholder="Search pharmacopoeia..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  <div className="standards-filter">
    <select
      value={selectedRegion}
      onChange={(e) => setSelectedRegion(e.target.value)}
    >
      <option value="All">All Regions</option>
      <option value="India">India</option>
      <option value="United States">United States</option>
      <option value="United Kingdom">United Kingdom</option>
      <option value="Europe">Europe</option>
      <option value="Japan">Japan</option>
      <option value="WHO">WHO</option>
    </select>
  </div>

</div>
</div>
  return (
    <section className="standards-section" id="standards">

      {/* HEADER */}
      <div className="standards-heading">
        <div>
          <p className="section-label">PHARMACEUTICAL QUALITY</p>

          <h2>Pharmaceutical Standards</h2>

          <p>
            Explore major pharmacopoeial standards used for pharmaceutical
            identity, purity, strength and quality testing.
          </p>
        </div>

        <div className="standards-count">
          <strong>250+</strong>
          <span>Standards</span>
        </div>
      </div>
{/* SEARCH */}
<div className="standards-search">
  <input
    type="text"
    placeholder="Search pharmacopoeia..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>
      {/* STANDARD CARDS */}
      <div className="standards-grid">

        {filteredStandards.map((standard) => (
          <div
            className={`standard-card ${
              selectedStandard?.id === standard.id ? "selected" : ""
            }`}
            key={standard.id}
          >

            <div className="standard-card-top">
              <div className="standard-icon">
                {standard.icon}
              </div>

              <span className="standard-badge">
                {standard.shortName}
              </span>
            </div>

            <h3>{standard.name}</h3>

            <p className="standard-region">
              📍 {standard.region}
            </p>

            <p className="standard-description">
              {standard.description}
            </p>

            <button
              className="standard-explore-btn"
              onClick={() => setSelectedStandard(standard)}
            >
              Explore Standard →
            </button>

          </div>
        ))}

      </div>

      {/* DETAIL PANEL */}
      <div className="standard-detail-panel"></div>
      {selectedStandard && (
        <div className="standard-detail-panel">

          <button
            className="standard-close"
            onClick={() => setSelectedStandard(null)}
          >
            ×
          </button>

          <div className="standard-detail-header">

            <div className="standard-detail-icon">
              {selectedStandard.icon}
            </div>

            <div>
              <p className="section-label">STANDARD PROFILE</p>

              <h2>{selectedStandard.name}</h2>

              <p>{selectedStandard.region}</p>
            </div>

          </div>

          <div className="standard-detail-grid">

            <div className="standard-info-box">
              <span>SHORT NAME</span>
              <strong>{selectedStandard.shortName}</strong>
            </div>

            <div className="standard-info-box">
              <span>REGION / AUTHORITY</span>
              <strong>{selectedStandard.region}</strong>
            </div>

          </div>

          <div className="standard-content">

            <div className="standard-content-box">

              <h3>📋 About the Standard</h3>

              <p>
                {selectedStandard.description}
              </p>

            </div>

            <div className="standard-content-box">

              <h3>🔬 Main Quality Areas</h3>

              <div className="standard-points">

                {selectedStandard.purpose.map((item, index) => (
                  <div className="standard-point" key={index}>
                    <span>✓</span>
                    {item}
                  </div>
                ))}

              </div>

            </div>
<div className="standard-reference-box">

  <span>OFFICIAL REFERENCE</span>

  <strong>
    {selectedStandard.reference}
  </strong>

  <a
    href={officialLinks[selectedStandard.id]}
    target="_blank"
    rel="noopener noreferrer"
    className="official-reference-btn"
  >
    Visit Official Source ↗
  </a>

</div>

          </div>

        </div>
      )}

    </section>
  );
}

export default StandardsExplorer;
