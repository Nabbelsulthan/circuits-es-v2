




import React, { useMemo, useState } from "react";
import "./ITSolutionsPricing.css";

const WHATSAPP_NUMBER = "918248691329";
const EMAIL = "design@circuitses.com";

const categories = [
    { id: "all", label: "All services" },
    { id: "websites", label: "Websites" },
    { id: "webapps", label: "Web applications" },
    { id: "mobile", label: "Mobile apps" },
    { id: "addons", label: "Add-ons" },
];

const packages = [
    // WEBSITE PACKAGES — prices retained from the CES WORKS brochure
    {
        id: "launch",
        category: "websites",
        tier: "TIER 01",
        name: "Launch",
        price: "₹4,999",
        suffix: "",
        unit: "1 page",
        description: "A simple website to establish your online presence.",
        features: [
            "Responsive design",
            "WhatsApp and enquiry form",
            "Google Maps integration",
            "Basic SEO",
            "1 revision",
            "7-day bug support",
        ],
        cta: "Enquire about Launch",
    },
    {
        id: "starter",
        category: "websites",
        tier: "TIER 02",
        name: "Starter",
        price: "₹7,999",
        suffix: "",
        unit: "Up to 4 pages",
        description: "Essential pages for a small business or service provider.",
        features: [
            "Responsive design",
            "Up to 4 standard pages",
            "WhatsApp and enquiry form",
            "Google Maps integration",
            "Basic SEO",
            "2 revisions",
            "14-day bug support",
        ],
        cta: "Enquire about Starter",
    },
    {
        id: "business",
        category: "websites",
        tier: "TIER 03",
        name: "Business",
        price: "₹12,999",
        suffix: "",
        unit: "Up to 6 pages",
        description: "A company website to showcase your services and projects.",
        features: [
            "Custom UI",
            "Up to 6 standard pages",
            "Forms and WhatsApp",
            "Projects or gallery section",
            "SEO foundation",
            "Analytics setup",
            "30-day bug support",
        ],
        popular: true,
        cta: "Enquire about Business",
    },
    {
        id: "professional",
        category: "websites",
        tier: "TIER 04",
        name: "Professional",
        price: "₹19,999",
        suffix: "",
        unit: "Up to 10 pages",
        description: "For businesses needing more content and page layouts.",
        features: [
            "Advanced UI",
            "Up to 10 standard pages",
            "Products or services pages",
            "Projects or blog section",
            "SEO structure",
            "Analytics setup",
            "45-day bug support",
        ],
        cta: "Enquire about Professional",
    },
    {
        id: "custom-website",
        category: "websites",
        tier: "TIER 05",
        name: "Custom Website / Web App",
        price: "₹29,999",
        suffix: "+",
        unit: "Custom scope",
        description: "Custom functionality for specific business requirements.",
        features: [
            "Custom pages and interfaces",
            "Admin dashboard, if required",
            "Customer portal, if required",
            "Authentication and user access",
            "Database integration",
            "Custom workflows",
        ],
        cta: "Discuss your requirements",
    },

    // WEB APPLICATIONS — startup starting prices
    {
        id: "basic-webapp",
        category: "webapps",
        tier: "WEB APPLICATION",
        name: "Basic Web App",
        price: "₹16,999",
        suffix: "+",
        unit: "Basic functionality",
        description: "A small web application for a defined business task.",
        features: [
            "Responsive interface",
            "Basic forms and workflows",
            "Simple data storage, as scoped",
            "Basic admin functionality",
            "Testing and handover",
        ],
        cta: "Enquire about Web Apps",
    },
    {
        id: "business-portal",
        category: "webapps",
        tier: "BUSINESS PORTAL",
        name: "Business Portal",
        price: "₹27,999",
        suffix: "+",
        unit: "Based on modules",
        description: "A portal for customers, employees or internal business use.",
        features: [
            "Login and user access",
            "Basic admin panel",
            "Forms and data management",
            "User roles, as scoped",
            "Reports, if required",
            "Testing and handover",
        ],
        popular: true,
        cta: "Discuss a Portal",
    },
    {
        id: "business-software",
        category: "webapps",
        tier: "CUSTOM SOFTWARE",
        name: "Business Software",
        price: "₹54,999",
        suffix: "+",
        unit: "Defined project scope",
        description: "Custom software for business processes and internal operations.",
        features: [
            "Custom business modules",
            "User roles and permissions",
            "Data management",
            "Reports and dashboards",
            "Workflow features, as scoped",
            "Testing and handover",
        ],
        cta: "Discuss Software",
    },
    {
        id: "industrial-dashboard",
        category: "webapps",
        tier: "INDUSTRIAL SOFTWARE",
        name: "Industrial Dashboard",
        price: "₹54,999",
        suffix: "+",
        unit: "Integration-dependent",
        description: "A dashboard for operational data and monitoring requirements.",
        features: [
            "Operational data dashboard",
            "Charts and historical trends",
            "Basic reports",
            "Alerts, if required",
            "Data integration, as scoped",
            "Testing and handover",
        ],
        note:
            "Hardware, meters, gateways, PLC work and industrial protocol integration are quoted separately.",
        cta: "Discuss an Industrial Project",
    },
    {
        id: "multisite",
        category: "webapps",
        tier: "ADVANCED SOFTWARE",
        name: "Multi-site Platform",
        price: "₹2,19,999",
        suffix: "+",
        unit: "For larger requirements",
        description: "A platform for multiple locations or connected departments.",
        features: [
            "Multi-site data structure",
            "User roles and access control",
            "Centralised dashboards",
            "Reports, as scoped",
            "Required integrations",
            "Testing and deployment planning",
        ],
        note:
            "Final pricing depends on the number of modules, users and integrations.",
        cta: "Discuss Your Project",
    },

    // MOBILE APPS — proposed startup starting prices
    {
        id: "app-starter",
        category: "mobile",
        tier: "MOBILE APP 01",
        name: "App Starter",
        price: "₹11,999",
        suffix: "+",
        unit: "Basic app scope",
        description: "A simple mobile app for a clearly defined requirement.",
        features: [
            "Basic app screens",
            "Mobile-friendly interface",
            "Simple forms or data display",
            "Basic testing",
            "Handover support",
        ],
        cta: "Enquire about App Starter",
    },
    {
        id: "app-business",
        category: "mobile",
        tier: "MOBILE APP 02",
        name: "App Business",
        price: "₹22,999",
        suffix: "+",
        unit: "Based on screens",
        description: "A mobile app with additional screens and functionality.",
        features: [
            "Multiple app screens",
            "Login, if required",
            "API integration, as scoped",
            "Backend functionality, as scoped",
            "Basic testing",
            "Handover support",
        ],
        popular: true,
        cta: "Enquire about App Business",
    },
    {
        id: "mobile-web",
        category: "mobile",
        tier: "CONNECTED APPLICATION",
        name: "Mobile App + Web Admin",
        price: "₹34,999",
        suffix: "+",
        unit: "Defined project scope",
        description: "A mobile application with a supporting admin interface.",
        features: [
            "Mobile application",
            "Basic web admin panel",
            "Backend and database, as scoped",
            "User access, if required",
            "Core workflows",
            "Testing and handover",
        ],
        cta: "Discuss App + Web",
    },
];

const addons = [
    ["Extra standard website page", "₹1,000+"],
    ["Extra detailed page", "₹1,500+"],
    ["Advanced SEO setup", "₹3,000+"],
    ["Content writing", "₹750 / page+"],
    ["Logo / basic brand kit", "₹2,500+"],
    ["Analytics / tracking setup", "₹1,500+"],
    ["Product catalogue", "₹2,500+"],
    ["Admin dashboard", "₹8,000+"],
    ["Customer portal", "₹12,000+"],
    ["Payment gateway integration", "₹3,000+"],
    ["E-commerce functionality", "₹25,000+"],
    ["Custom app / software", "₹29,999+"],
    ["Optional website care", "₹2,499 / year"],
];

const included = [
    [
        "Design and development",
        "The pages, screens and features listed in the approved quotation.",
    ],
    [
        "Listed integrations",
        "Forms, WhatsApp, maps, analytics or APIs where included in the scope.",
    ],
    [
        "Testing and handover",
        "Checks for the agreed functionality and responsive layouts.",
    ],
];

const excluded = [
    [
        "Domain and hosting",
        "Domain registration, hosting, renewals and business email services.",
    ],
    [
        "Third-party charges",
        "Paid APIs, SMS/OTP, app-store fees, licences and gateway charges.",
    ],
    [
        "Additional requirements",
        "New features, major changes and integrations outside the agreed scope.",
    ],
    [
        "Hardware and installation",
        "Industrial hardware, PLC work, gateways and on-site installation.",
    ],
];

const faqs = [
    [
        "Are these final prices?",
        "Website package prices follow the CircuitsES brochure. Other prices are starting estimates. The final quotation depends on the agreed features and project scope.",
    ],
    [
        "Are domain and hosting included?",
        "Domain, hosting and third-party service charges are separate unless stated in the quotation.",
    ],
    [
        "Can I request additional features?",
        "Yes. Additional features can be quoted separately before work begins.",
    ],
    [
        "Do you provide maintenance?",
        "Website care is available as an optional service. Major changes and new features are quoted separately.",
    ],
];

function CheckMark() {
    return (
        <span className="its-check-mark" aria-hidden="true">
            ✓
        </span>
    );
}

function PricingCard({ item }) {
    const message = encodeURIComponent(
        `Hi CIRCUITSES, I would like to enquire about ${item.name} starting at ${item.price}${item.suffix}. Please share the scope and quotation details.`
    );

    return (
        <article
            className={`its-card ${item.popular ? "its-card--featured" : ""}`}
        >
            {item.popular && (
                <span className="its-featured-label">POPULAR</span>
            )}

            <div className="its-card-meta">
                <span className="its-tier">{item.tier}</span>
                <span className="its-unit">{item.unit}</span>
            </div>

            <h3>{item.name}</h3>
            <p className="its-card-description">{item.description}</p>

            <div className="its-price">
                <span className="its-price-main">{item.price}</span>
                {item.suffix && (
                    <span className="its-price-suffix">{item.suffix}</span>
                )}
            </div>

            <ul className="its-feature-list">
                {item.features.map((feature) => (
                    <li key={feature}>
                        <CheckMark />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            {item.note && <p className="its-card-note">{item.note}</p>}

            <a
                className={`its-button ${item.popular ? "its-button--primary" : "its-button--outline"
                    }`}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
                target="_blank"
                rel="noreferrer"
            >
                {item.cta}
            </a>
        </article>
    );
}

export default function ITSolutionsPricing() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [faqOpen, setFaqOpen] = useState(0);
    const visiblePackages = useMemo(() => {
        const filtered =
            activeCategory === "all"
                ? packages
                : packages.filter((item) => item.category === activeCategory);

        return filtered;
    }, [activeCategory]);

    const whatsappLink = (message) =>
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    return (
        <section className="its-page" aria-labelledby="its-page-title">
            <div className="its-container">
                <header className="its-hero">
                    <div className="its-hero-copy">
                        <span className="its-eyebrow">
                           CIRCUITSES · DIGITAL SOLUTIONS
                        </span>

                        <p className="its-overline">
                            WEBSITES · APPS · CUSTOM SOFTWARE
                        </p>

                        <h2 id="its-page-title">
                            Digital solutions for
                            <span> growing businesses.</span>
                        </h2>

                        <p className="its-hero-description">
                            Websites, mobile applications and custom software for business
                            requirements.
                        </p>

                        <div className="its-hero-actions">
                            <a className="its-button its-button--primary" href="#its-pricing">
                                View pricing
                            </a>

                            <a
                                className="its-button its-button--outline"
                                href={whatsappLink(
                                    "Hi CIRCUITSES, I would like to discuss an IT project."
                                )}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Discuss a project
                            </a>
                        </div>
                    </div>

                    <aside
                        className="its-hero-summary"
                        aria-label="Digital services"
                    >
                        <div className="its-summary-row">
                            <span className="its-summary-number">01</span>
                            <div>
                                <h3>Websites</h3>
                                <p>Business, service and product websites.</p>
                            </div>
                        </div>

                        <div className="its-summary-row">
                            <span className="its-summary-number">02</span>
                            <div>
                                <h3>Web applications</h3>
                                <p>Portals, dashboards and business tools.</p>
                            </div>
                        </div>

                        <div className="its-summary-row">
                            <span className="its-summary-number">03</span>
                            <div>
                                <h3>Mobile apps</h3>
                                <p>Mobile applications and connected services.</p>
                            </div>
                        </div>

                        <div className="its-summary-price">
                            <span>Website packages start from</span>
                            <strong>₹4,999</strong>
                        </div>
                    </aside>
                </header>
            </div>

            <div className="its-services-band">
                <div className="its-container its-services-grid">
                    {[
                        ["01", "Websites", "Company and service websites."],
                        ["02", "Web applications", "Portals and dashboards."],
                        ["03", "Mobile apps", "Custom mobile applications."],
                        ["04", "Software", "Business and operational tools."],
                    ].map(([number, title, description]) => (
                        <article className="its-service-item" key={number}>
                            <span>{number}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
            </div>

            <div className="its-container">
                <section id="its-pricing" className="its-section">
                    <div className="its-section-heading">
                        <div>
                            <span className="its-section-kicker">PRICING</span>
                            <h2>Services and packages</h2>
                        </div>
                        <p>
                            Website prices follow our brochure. Other projects are priced
                            according to requirements.
                        </p>
                    </div>

                    <div
                        className="its-filter-row"
                        role="group"
                        aria-label="Filter services"
                    >
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                aria-pressed={activeCategory === category.id}
                                className={`its-filter ${activeCategory === category.id ? "is-active" : ""
                                    }`}
                                onClick={() => {
                                    setActiveCategory(category.id);
                                }}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>

                    {activeCategory === "addons" ? (
                        <div className="its-addon-grid">
                            {addons.map(([name, price]) => (
                                <div className="its-addon-row" key={name}>
                                    <span>{name}</span>
                                    <strong>{price}</strong>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            <div className="its-pricing-grid">
                                {visiblePackages.map((item) => (
                                    <PricingCard key={item.id} item={item} />
                                ))}
                            </div>


                        </>
                    )}
                </section>
            </div>

            {activeCategory === "all" && (
                <section className="its-addons-section">
                    <div className="its-container its-section">
                        <div className="its-section-heading">
                            <div>
                                <span className="its-section-kicker">ADD-ONS</span>
                                <h2>Additional services</h2>
                            </div>
                            <p>Add only the services your project needs.</p>
                        </div>

                        <div className="its-addon-grid">
                            {addons.map(([name, price]) => (
                                <div className="its-addon-row" key={name}>
                                    <span>{name}</span>
                                    <strong>{price}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <div className="its-container">
                <section className="its-section">
                    <div className="its-section-heading">
                        <div>
                            <span className="its-section-kicker">PROJECT SCOPE</span>
                            <h2>What is included?</h2>
                        </div>
                        <p>
                            All deliverables are confirmed in the project quotation before
                            development begins.
                        </p>
                    </div>

                    <div className="its-included-grid">
                        <div className="its-included-column">
                            <h3>Included as agreed</h3>
                            {included.map(([title, description]) => (
                                <div className="its-info-item" key={title}>
                                    <strong>{title}</strong>
                                    <p>{description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="its-included-column its-separate-column">
                            <h3>Quoted separately</h3>
                            {excluded.map(([title, description]) => (
                                <div className="its-info-item" key={title}>
                                    <strong>{title}</strong>
                                    <p>{description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            <section className="its-process-section">
                <div className="its-container">
                    <div className="its-section-heading its-section-heading--light">
                        <div>
                            <span className="its-section-kicker">PROCESS</span>
                            <h2>How we work</h2>
                        </div>
                    </div>

                    <div className="its-process-grid">
                        {[
                            [
                                "01",
                                "Discuss",
                                "We review your requirements and agree on the project scope.",
                            ],
                            [
                                "02",
                                "Develop",
                                "We build the agreed pages and features.",
                            ],
                            [
                                "03",
                                "Test and hand over",
                                "We test the agreed functionality and hand over the project.",
                            ],
                        ].map(([number, title, description]) => (
                            <article className="its-process-card" key={number}>
                                <span>{number}</span>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <div className="its-container">
                <section className="its-section its-faq-section">
                    <div className="its-section-heading">
                        <div>
                            <span className="its-section-kicker">FAQ</span>
                            <h2>Common questions</h2>
                        </div>
                    </div>

                    <div className="its-faq-list">
                        {faqs.map(([question, answer], index) => (
                            <div className="its-faq" key={question}>
                                <button
                                    type="button"
                                    aria-expanded={faqOpen === index}
                                    onClick={() =>
                                        setFaqOpen(faqOpen === index ? -1 : index)
                                    }
                                >
                                    <span>{question}</span>
                                    <span className="its-faq-symbol" aria-hidden="true">
                                        {faqOpen === index ? "−" : "+"}
                                    </span>
                                </button>

                                {faqOpen === index && <p>{answer}</p>}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="its-contact-panel">
                    <div>
                        <span className="its-section-kicker">CONTACT</span>
                        <h2>Discuss your project</h2>
                        <p>Contact us with your requirements for a quotation.</p>
                    </div>

                    <div className="its-contact-details">
                        <a
                            className="its-button its-button--light"
                            href={whatsappLink(
                                "Hi CIRCUITSES, I would like a quotation for a digital project."
                            )}
                            target="_blank"
                            rel="noreferrer"
                        >
                            WhatsApp us
                        </a>

                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        <a href="tel:+918248691329">+91 82486 91329</a>
                    </div>
                </section>

                <footer className="its-footer">
                    <strong>CIRCUITSES</strong>
                    <span>
                        A digital services division of Circuits Energy System (OPC) Pvt.
                        Ltd.
                    </span>
                    <p>
                        Prices are starting estimates for the stated scope. Taxes and
                        external costs are separate unless specified.
                    </p>
                </footer>
            </div>
        </section>
    );
}






// import React, { useMemo, useState } from "react";
// import "./ITSolutionsPricing.css";

// const categories = [
//     { id: "all", label: "All services" },
//     { id: "websites", label: "Websites" },
//     { id: "webapps", label: "Web applications" },
//     { id: "mobile", label: "Mobile apps" },
//     { id: "addons", label: "Additional services" },
// ];

// const packages = [
//     {
//         id: "launch", category: "websites", tier: "WEBSITE PACKAGE 01",
//         name: "Launch Website", price: "₹4,999", suffix: "+", unit: "Single page",
//         description: "A straightforward online presence for a new business, service or campaign.",
//         features: ["Responsive single-page website", "WhatsApp and enquiry form", "Google Maps integration", "Basic SEO setup", "1 revision", "7-day bug-fix support"],
//         cta: "Enquire about Launch",
//     },
//     {
//         id: "starter", category: "websites", tier: "WEBSITE PACKAGE 02",
//         name: "Starter Website", price: "₹7,999", suffix: "+", unit: "Up to 4 pages",
//         description: "Essential website pages for a small business ready to establish its online presence.",
//         features: ["Responsive website design", "Up to 4 standard pages", "WhatsApp and enquiry form", "Google Maps integration", "Basic SEO setup", "2 revisions", "14-day bug-fix support"],
//         cta: "Enquire about Starter",
//     },
//     {
//         id: "business", category: "websites", tier: "WEBSITE PACKAGE 03",
//         name: "Business Website", price: "₹12,999", suffix: "+", unit: "Up to 6 pages",
//         description: "A professional company website built to present your services and generate enquiries.",
//         features: ["Customised page styling", "Up to 6 standard pages", "Projects or gallery section", "Forms and WhatsApp integration", "SEO foundation and analytics setup", "30-day bug-fix support"],
//         popular: true, cta: "Enquire about Business",
//     },
//     {
//         id: "professional", category: "websites", tier: "WEBSITE PACKAGE 04",
//         name: "Professional Website", price: "₹19,999", suffix: "+", unit: "Up to 10 pages",
//         description: "For businesses that need more service information, content and a broader web presence.",
//         features: ["Advanced page layouts", "Up to 10 standard pages", "Products, services, projects or blog section", "SEO structure", "Analytics setup", "45-day bug-fix support"],
//         cta: "Enquire about Professional",
//     },
//     {
//         id: "custom-web", category: "webapps", tier: "CUSTOM DEVELOPMENT",
//         name: "Custom Website or Web App", price: "₹29,999", suffix: "+", unit: "Based on requirements",
//         description: "Custom functionality for business portals, dashboards and digital workflows.",
//         features: ["Admin dashboard or customer portal", "Authentication and access control", "Database or API integration as scoped", "Custom forms and workflows", "Responsive interface", "Testing and handover"],
//         cta: "Discuss a custom project",
//     },
//     {
//         id: "portal", category: "webapps", tier: "BUSINESS APPLICATION",
//         name: "Business Portal", price: "₹75,000", suffix: "–₹3 lakh+", unit: "Medium-sized application",
//         description: "A connected portal for customers, vendors, employees or internal teams.",
//         features: ["Role-based user access", "Workflow and approval screens", "Admin tools and dashboards", "Database or API integration", "Notifications where required", "Testing and deployment planning"],
//         note: "Indicative estimate. Final pricing depends on modules and integrations.",
//         cta: "Scope a business portal",
//     },
//     {
//         id: "enterprise", category: "webapps", tier: "ENTERPRISE SOFTWARE",
//         name: "Custom Enterprise Software", price: "₹1.5 lakh", suffix: "–₹8 lakh+", unit: "Multi-module system",
//         description: "Purpose-built software designed around your organisation's operational requirements.",
//         features: ["Multiple connected modules", "User roles and permissions", "Business data and reporting", "Workflow automation", "API and database integration", "Documentation and handover"],
//         popular: true,
//         note: "A discovery phase and written scope are required before a fixed quotation.",
//         cta: "Discuss enterprise software",
//     },
//     {
//         id: "ems", category: "webapps", tier: "INDUSTRIAL SOFTWARE",
//         name: "Industrial EMS / Operations Dashboard", price: "₹1.5 lakh", suffix: "–₹15 lakh+", unit: "Scope-dependent",
//         description: "Digital dashboards for energy monitoring, operational data, alerts and reports.",
//         features: ["Energy dashboard and historical trends", "Meter and asset views", "Alerts and acknowledgement workflows", "Reports and data exports", "Backend integration where available", "Industrial protocol integration scoped separately"],
//         note: "Hardware, gateways, PLC work, installation and licences are separate unless specified.",
//         cta: "Discuss an industrial dashboard",
//     },
//     {
//         id: "multisite", category: "webapps", tier: "ADVANCED PLATFORM",
//         name: "Multi-site Enterprise Platform", price: "₹8 lakh", suffix: "+", unit: "Complex deployments",
//         description: "For multi-location organisations and projects with complex integrations or operational requirements.",
//         features: ["Multi-site or multi-department structure", "Advanced reporting and access controls", "Complex API and data integrations", "Audit trail requirements as scoped", "Staged testing and rollout", "Deployment and support plan"],
//         note: "Requires technical discovery. Complex projects may exceed this estimate.",
//         cta: "Plan an enterprise project",
//     },
//     {
//         id: "app-starter", category: "mobile", tier: "MOBILE APP 01",
//         name: "App Starter", price: "₹24,999", suffix: "+", unit: "One platform · up to 5 screens",
//         description: "A focused first version of an Android or iOS mobile application.",
//         features: ["Up to 5 core screens", "Mobile-first interface", "API integration as scoped", "Basic testing", "Handover support"],
//         cta: "Enquire about App Starter",
//     },
//     {
//         id: "app-business", category: "mobile", tier: "MOBILE APP 02",
//         name: "App Business", price: "₹49,999", suffix: "+", unit: "Android or iOS",
//         description: "A broader mobile application with user accounts and connected services.",
//         features: ["Multiple application screens", "Authentication", "Backend and API integration", "Notifications where required", "Testing and handover"],
//         popular: true, cta: "Enquire about App Business",
//     },
//     {
//         id: "mobile-web", category: "mobile", tier: "CONNECTED PRODUCT",
//         name: "Mobile App + Web Admin", price: "₹79,999", suffix: "+", unit: "App, backend and admin",
//         description: "A connected application with an administrative interface and backend services.",
//         features: ["Mobile application", "Admin panel", "Backend and database", "User roles", "Custom workflows", "Testing and handover"],
//         cta: "Discuss mobile and web",
//     },
// ];

// const addons = [
//     ["Extra standard website page", "₹1,000+"],
//     ["Extra detailed page", "₹1,500+"],
//     ["Advanced SEO setup", "₹3,000+"],
//     ["Content writing", "₹750 / page+"],
//     ["Logo / basic brand kit", "₹2,500+"],
//     ["Analytics / tracking setup", "₹1,500+"],
//     ["Product catalogue", "₹2,500+"],
//     ["Admin dashboard", "₹8,000+"],
//     ["Customer portal", "₹12,000+"],
//     ["Payment gateway integration", "₹3,000+"],
//     ["E-commerce functionality", "₹25,000+"],
//     ["Custom app / software", "₹29,999+"],
// ];

// const included = [
//     ["Design and development", "The pages, screens and features explicitly listed in the approved project scope."],
//     ["Standard integrations", "Forms, WhatsApp, maps, analytics or APIs where included in the selected package."],
//     ["SEO foundation", "Basic metadata, headings and indexing setup where relevant to the project."],
//     ["Testing and handover", "Agreed functional and responsive checks, plus handover information."],
// ];

// const excluded = [
//     ["Domain and hosting", "Domain registration, renewals, hosting, server resources and business email services."],
//     ["Third-party costs", "Paid APIs, SMS/OTP, payment gateway charges, app-store fees and software licences."],
//     ["Content production", "Professional photography/video, extensive copywriting and bulk data entry."],
//     ["Additional scope and maintenance", "New modules, integrations, major changes and support beyond the agreed period."],
// ];

// const faqs = [
//     ["Are these fixed prices?", "These are starting prices or indicative ranges. The final quotation depends on the approved scope, integrations, content, data, complexity and delivery requirements."],
//     ["What can an enterprise project include?", "Depending on the agreed scope, a project may include requirements discovery, UI/UX, frontend, backend APIs, database integration, user roles, reports, testing and deployment planning."],
//     ["Are hosting and hardware included?", "Domain, hosting, paid third-party services, industrial meters, gateways, PLC work and on-site installation are separate unless explicitly included in the quotation."],
//     ["Can you connect to an existing database?", "Potentially. We first review the database type, schema, access method, security requirements and data quality. Data acquisition or protocol integration is scoped separately."],
//     ["How are additional features handled?", "Requested changes are documented, with cost and timeline impacts shared for approval before additional work begins."],
// ];

// function CheckMark() {
//     return <span className="its-check-mark" aria-hidden="true">✓</span>;
// }

// function PricingCard({ item }) {
//     const message = encodeURIComponent(
//         `Hi CES WORKS, I would like to enquire about ${item.name}. Please share the scope and quotation details.`
//     );

//     return (
//         <article className={`its-card ${item.popular ? "its-card--featured" : ""}`}>
//             {item.popular && <span className="its-featured-label">POPULAR PACKAGE</span>}

//             <div className="its-card-meta">
//                 <span className="its-tier">{item.tier}</span>
//                 <span className="its-unit">{item.unit}</span>
//             </div>

//             <h3>{item.name}</h3>
//             <p className="its-card-description">{item.description}</p>

//             <div className="its-price">
//                 <span className="its-price-main">{item.price}</span>
//                 <span className="its-price-suffix">{item.suffix}</span>
//             </div>

//             <ul className="its-feature-list">
//                 {item.features.map((feature) => (
//                     <li key={feature}>
//                         <CheckMark />
//                         <span>{feature}</span>
//                     </li>
//                 ))}
//             </ul>

//             {item.note && <p className="its-card-note">{item.note}</p>}

//             <a
//                 className={`its-button ${item.popular ? "its-button--primary" : "its-button--outline"}`}
//                 href={`https://wa.me/918248691329?text=${message}`}
//                 target="_blank"
//                 rel="noreferrer"
//             >
//                 {item.cta}
//             </a>
//         </article>
//     );
// }

// export default function ITSolutionsPricing() {
//     const [activeCategory, setActiveCategory] = useState("all");
//     const [showAll, setShowAll] = useState(false);
//     const [faqOpen, setFaqOpen] = useState(0);

//     const visiblePackages = useMemo(() => {
//         const list = activeCategory === "all"
//             ? packages
//             : packages.filter((item) => item.category === activeCategory);

//         return activeCategory === "all" && !showAll ? list.slice(0, 8) : list;
//     }, [activeCategory, showAll]);

//     return (
//         <section className="its-page" aria-labelledby="its-page-title">
//             <div className="its-container">
//                 <header className="its-hero">
//                     <div className="its-hero-copy">
//                         <span className="its-eyebrow">CES WORKS · DIGITAL SOLUTIONS</span>
//                         <p className="its-overline">WEBSITES · APPLICATIONS · SOFTWARE</p>
//                         <h2 id="its-page-title">
//                             Digital solutions for
//                             <span> growing businesses.</span>
//                         </h2>
//                         <p className="its-hero-description">
//                             From business websites and mobile apps to enterprise portals and custom software,
//                             we build digital tools around your goals, workflows and customers.
//                         </p>
//                         <div className="its-hero-actions">
//                             <a className="its-button its-button--primary" href="#its-pricing">View pricing</a>
//                             <a
//                                 className="its-button its-button--outline"
//                                 href="https://wa.me/918248691329?text=Hi%20CES%20WORKS%2C%20I%20would%20like%20to%20discuss%20an%20IT%20solution."
//                                 target="_blank"
//                                 rel="noreferrer"
//                             >
//                                 Discuss a project
//                             </a>
//                         </div>
//                     </div>

//                     <aside className="its-hero-summary" aria-label="Digital services overview">
//                         <div className="its-summary-row">
//                             <span className="its-summary-number">01</span>
//                             <div>
//                                 <h3>Websites and web apps</h3>
//                                 <p>Company websites, portals and dashboards.</p>
//                             </div>
//                         </div>
//                         <div className="its-summary-row">
//                             <span className="its-summary-number">02</span>
//                             <div>
//                                 <h3>Mobile applications</h3>
//                                 <p>Android, iOS and connected applications.</p>
//                             </div>
//                         </div>
//                         <div className="its-summary-row">
//                             <span className="its-summary-number">03</span>
//                             <div>
//                                 <h3>Enterprise software</h3>
//                                 <p>Business workflows, reporting and integrations.</p>
//                             </div>
//                         </div>
//                         <div className="its-summary-price">
//                             <span>Website packages start from</span>
//                             <strong>₹4,999+</strong>
//                         </div>
//                     </aside>
//                 </header>
//             </div>

//             <div className="its-services-band">
//                 <div className="its-container its-services-grid">
//                     {[
//                         ["01", "Business websites", "Company, service and product websites."],
//                         ["02", "Web applications", "Portals, dashboards and workflows."],
//                         ["03", "Mobile apps", "Android, iOS and custom applications."],
//                         ["04", "Enterprise software", "Connected data and operational tools."],
//                     ].map(([number, title, description]) => (
//                         <article className="its-service-item" key={number}>
//                             <span>{number}</span>
//                             <h3>{title}</h3>
//                             <p>{description}</p>
//                         </article>
//                     ))}
//                 </div>
//             </div>

//             <div className="its-container">
//                 <section id="its-pricing" className="its-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">PRICING GUIDE</span>
//                             <h2>Choose the right starting point.</h2>
//                         </div>
//                         <p>
//                             Packages cover common requirements. Custom and enterprise projects are quoted
//                             after reviewing the scope.
//                         </p>
//                     </div>

//                     <div className="its-filter-row" role="group" aria-label="Filter solution packages">
//                         {categories.map((category) => (
//                             <button
//                                 key={category.id}
//                                 type="button"
//                                 aria-pressed={activeCategory === category.id}
//                                 className={`its-filter ${activeCategory === category.id ? "is-active" : ""}`}
//                                 onClick={() => {
//                                     setActiveCategory(category.id);
//                                     setShowAll(false);
//                                 }}
//                             >
//                                 {category.label}
//                             </button>
//                         ))}
//                     </div>

//                     {activeCategory === "addons" ? (
//                         <div className="its-addon-grid">
//                             {addons.map(([name, price]) => (
//                                 <div className="its-addon-row" key={name}>
//                                     <span>{name}</span>
//                                     <strong>{price}</strong>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : (
//                         <>
//                             <div className="its-pricing-grid">
//                                 {visiblePackages.map((item) => <PricingCard key={item.id} item={item} />)}
//                             </div>
//                             {activeCategory === "all" && (
//                                 <div className="its-show-more-wrap">
//                                     <button
//                                         type="button"
//                                         className="its-button its-button--outline"
//                                         onClick={() => setShowAll((current) => !current)}
//                                     >
//                                         {showAll ? "Show fewer packages" : "View all packages"}
//                                     </button>
//                                 </div>
//                             )}
//                         </>
//                     )}
//                 </section>
//             </div>

//             {activeCategory === "all" && (
//                 <section className="its-addons-section">
//                     <div className="its-container its-section">
//                         <div className="its-section-heading">
//                             <div>
//                                 <span className="its-section-kicker">OPTIONAL SERVICES</span>
//                                 <h2>Extend your project as needed.</h2>
//                             </div>
//                             <p>Additional services are quoted according to functionality and the existing setup.</p>
//                         </div>
//                         <div className="its-addon-grid">
//                             {addons.map(([name, price]) => (
//                                 <div className="its-addon-row" key={name}>
//                                     <span>{name}</span>
//                                     <strong>{price}</strong>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             )}

//             <div className="its-container">
//                 <section className="its-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">PROJECT SCOPE</span>
//                             <h2>Know what is included.</h2>
//                         </div>
//                         <p>The approved quotation will specify deliverables, revisions, integrations and support.</p>
//                     </div>

//                     <div className="its-included-grid">
//                         <div className="its-included-column">
//                             <h3>Generally included, as scoped</h3>
//                             {included.map(([title, description]) => (
//                                 <div className="its-info-item" key={title}>
//                                     <strong>{title}</strong>
//                                     <p>{description}</p>
//                                 </div>
//                             ))}
//                         </div>
//                         <div className="its-included-column its-separate-column">
//                             <h3>Usually quoted separately</h3>
//                             {excluded.map(([title, description]) => (
//                                 <div className="its-info-item" key={title}>
//                                     <strong>{title}</strong>
//                                     <p>{description}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             </div>

//             <section className="its-process-section">
//                 <div className="its-container">
//                     <div className="its-section-heading its-section-heading--light">
//                         <div>
//                             <span className="its-section-kicker">OUR PROCESS</span>
//                             <h2>From requirements to handover.</h2>
//                         </div>
//                     </div>
//                     <div className="its-process-grid">
//                         {[
//                             ["01", "Discover and scope", "We discuss your goals, users, data and constraints, then agree on deliverables."],
//                             ["02", "Design and develop", "We build the approved experience and functionality with reviews at agreed milestones."],
//                             ["03", "Test and hand over", "We test the agreed scope, support deployment and provide handover information."],
//                         ].map(([number, title, description]) => (
//                             <article className="its-process-card" key={number}>
//                                 <span>{number}</span>
//                                 <h3>{title}</h3>
//                                 <p>{description}</p>
//                             </article>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             <div className="its-container">
//                 <section className="its-section its-faq-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">COMMON QUESTIONS</span>
//                             <h2>Before we get started.</h2>
//                         </div>
//                     </div>
//                     <div className="its-faq-list">
//                         {faqs.map(([question, answer], index) => (
//                             <div className="its-faq" key={question}>
//                                 <button
//                                     type="button"
//                                     aria-expanded={faqOpen === index}
//                                     onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}
//                                 >
//                                     <span>{question}</span>
//                                     <span className="its-faq-symbol" aria-hidden="true">
//                                         {faqOpen === index ? "−" : "+"}
//                                     </span>
//                                 </button>
//                                 {faqOpen === index && <p>{answer}</p>}
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 <section className="its-contact-panel">
//                     <div>
//                         <span className="its-section-kicker">LET'S DISCUSS YOUR PROJECT</span>
//                         <h2>Have a digital project in mind?</h2>
//                         <p>Tell us what you want to build. We will help define a practical scope and quotation.</p>
//                     </div>
//                     <div className="its-contact-details">
//                         <a
//                             className="its-button its-button--light"
//                             href="https://wa.me/918248691329?text=Hi%20CES%20WORKS%2C%20I%20want%20to%20discuss%20a%20digital%20project."
//                             target="_blank"
//                             rel="noreferrer"
//                         >
//                             Contact us on WhatsApp
//                         </a>
//                         <a href="mailto:design@circuitses.com">design@circuitses.com</a>
//                         <a href="tel:+918248691329">+91 82486 91329</a>
//                     </div>
//                 </section>

//                 <footer className="its-footer">
//                     <strong>CES WORKS</strong>
//                     <span>A digital services division of Circuits Energy System (OPC) Pvt. Ltd.</span>
//                     <p>Indicative pricing for 2026. Taxes and external costs are separate unless stated otherwise.</p>
//                 </footer>
//             </div>
//         </section>
//     );
// }





// import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
// import "./ITSolutionsPricing.css";

// const WHATSAPP_NUMBER = "918248691329";
// const EMAIL = "design@circuitses.com";

// const categories = [
//     { id: "all", label: "All services" },
//     { id: "websites", label: "Websites" },
//     { id: "webapps", label: "Web applications" },
//     { id: "mobile", label: "Mobile apps" },
//     { id: "addons", label: "Add-ons" },
// ];

// const packages = [
//     // WEBSITE PACKAGES — prices retained from the CES WORKS brochure
//     {
//         id: "launch",
//         category: "websites",
//         tier: "TIER 01",
//         name: "Launch",
//         price: "₹4,999",
//         suffix: "",
//         unit: "1 page",
//         description: "A simple website to establish your online presence.",
//         features: [
//             "Responsive design",
//             "WhatsApp and enquiry form",
//             "Google Maps integration",
//             "Basic SEO",
//             "1 revision",
//             "7-day bug support",
//         ],
//         cta: "Enquire about Launch",
//     },
//     {
//         id: "starter",
//         category: "websites",
//         tier: "TIER 02",
//         name: "Starter",
//         price: "₹7,999",
//         suffix: "",
//         unit: "Up to 4 pages",
//         description: "Essential pages for a small business or service provider.",
//         features: [
//             "Responsive design",
//             "Up to 4 standard pages",
//             "WhatsApp and enquiry form",
//             "Google Maps integration",
//             "Basic SEO",
//             "2 revisions",
//             "14-day bug support",
//         ],
//         cta: "Enquire about Starter",
//     },
//     {
//         id: "business",
//         category: "websites",
//         tier: "TIER 03",
//         name: "Business",
//         price: "₹12,999",
//         suffix: "",
//         unit: "Up to 6 pages",
//         description: "A company website to showcase your services and projects.",
//         features: [
//             "Custom UI",
//             "Up to 6 standard pages",
//             "Forms and WhatsApp",
//             "Projects or gallery section",
//             "SEO foundation",
//             "Analytics setup",
//             "30-day bug support",
//         ],
//         popular: true,
//         cta: "Enquire about Business",
//     },
//     {
//         id: "professional",
//         category: "websites",
//         tier: "TIER 04",
//         name: "Professional",
//         price: "₹19,999",
//         suffix: "",
//         unit: "Up to 10 pages",
//         description: "For businesses needing more content and page layouts.",
//         features: [
//             "Advanced UI",
//             "Up to 10 standard pages",
//             "Products or services pages",
//             "Projects or blog section",
//             "SEO structure",
//             "Analytics setup",
//             "45-day bug support",
//         ],
//         cta: "Enquire about Professional",
//     },
//     {
//         id: "custom-website",
//         category: "websites",
//         tier: "TIER 05",
//         name: "Custom Website / Web App",
//         price: "₹29,999",
//         suffix: "+",
//         unit: "Custom scope",
//         description: "Custom functionality for specific business requirements.",
//         features: [
//             "Custom pages and interfaces",
//             "Admin dashboard, if required",
//             "Customer portal, if required",
//             "Authentication and user access",
//             "Database integration",
//             "Custom workflows",
//         ],
//         cta: "Discuss your requirements",
//     },

//     // WEB APPLICATIONS — startup starting prices
//     {
//         id: "basic-webapp",
//         category: "webapps",
//         tier: "WEB APPLICATION",
//         name: "Basic Web App",
//         price: "₹16,999",
//         suffix: "+",
//         unit: "Basic functionality",
//         description: "A small web application for a defined business task.",
//         features: [
//             "Responsive interface",
//             "Basic forms and workflows",
//             "Simple data storage, as scoped",
//             "Basic admin functionality",
//             "Testing and handover",
//         ],
//         cta: "Enquire about Web Apps",
//     },
//     {
//         id: "business-portal",
//         category: "webapps",
//         tier: "BUSINESS PORTAL",
//         name: "Business Portal",
//         price: "₹27,999",
//         suffix: "+",
//         unit: "Based on modules",
//         description: "A portal for customers, employees or internal business use.",
//         features: [
//             "Login and user access",
//             "Basic admin panel",
//             "Forms and data management",
//             "User roles, as scoped",
//             "Reports, if required",
//             "Testing and handover",
//         ],
//         popular: true,
//         cta: "Discuss a Portal",
//     },
//     {
//         id: "business-software",
//         category: "webapps",
//         tier: "CUSTOM SOFTWARE",
//         name: "Business Software",
//         price: "₹54,999",
//         suffix: "+",
//         unit: "Defined project scope",
//         description: "Custom software for business processes and internal operations.",
//         features: [
//             "Custom business modules",
//             "User roles and permissions",
//             "Data management",
//             "Reports and dashboards",
//             "Workflow features, as scoped",
//             "Testing and handover",
//         ],
//         cta: "Discuss Software",
//     },
//     {
//         id: "industrial-dashboard",
//         category: "webapps",
//         tier: "INDUSTRIAL SOFTWARE",
//         name: "Industrial Dashboard",
//         price: "₹54,999",
//         suffix: "+",
//         unit: "Integration-dependent",
//         description: "A dashboard for operational data and monitoring requirements.",
//         features: [
//             "Operational data dashboard",
//             "Charts and historical trends",
//             "Basic reports",
//             "Alerts, if required",
//             "Data integration, as scoped",
//             "Testing and handover",
//         ],
//         note:
//             "Hardware, meters, gateways, PLC work and industrial protocol integration are quoted separately.",
//         cta: "Discuss an Industrial Project",
//     },
//     {
//         id: "multisite",
//         category: "webapps",
//         tier: "ADVANCED SOFTWARE",
//         name: "Multi-site Platform",
//         price: "₹2,19,999",
//         suffix: "+",
//         unit: "For larger requirements",
//         description: "A platform for multiple locations or connected departments.",
//         features: [
//             "Multi-site data structure",
//             "User roles and access control",
//             "Centralised dashboards",
//             "Reports, as scoped",
//             "Required integrations",
//             "Testing and deployment planning",
//         ],
//         note:
//             "Final pricing depends on the number of modules, users and integrations.",
//         cta: "Discuss Your Project",
//     },

//     // MOBILE APPS — proposed startup starting prices
//     {
//         id: "app-starter",
//         category: "mobile",
//         tier: "MOBILE APP 01",
//         name: "App Starter",
//         price: "₹11,999",
//         suffix: "+",
//         unit: "Basic app scope",
//         description: "A simple mobile app for a clearly defined requirement.",
//         features: [
//             "Basic app screens",
//             "Mobile-friendly interface",
//             "Simple forms or data display",
//             "Basic testing",
//             "Handover support",
//         ],
//         cta: "Enquire about App Starter",
//     },
//     {
//         id: "app-business",
//         category: "mobile",
//         tier: "MOBILE APP 02",
//         name: "App Business",
//         price: "₹22,999",
//         suffix: "+",
//         unit: "Based on screens",
//         description: "A mobile app with additional screens and functionality.",
//         features: [
//             "Multiple app screens",
//             "Login, if required",
//             "API integration, as scoped",
//             "Backend functionality, as scoped",
//             "Basic testing",
//             "Handover support",
//         ],
//         popular: true,
//         cta: "Enquire about App Business",
//     },
//     {
//         id: "mobile-web",
//         category: "mobile",
//         tier: "CONNECTED APPLICATION",
//         name: "Mobile App + Web Admin",
//         price: "₹34,999",
//         suffix: "+",
//         unit: "Defined project scope",
//         description: "A mobile application with a supporting admin interface.",
//         features: [
//             "Mobile application",
//             "Basic web admin panel",
//             "Backend and database, as scoped",
//             "User access, if required",
//             "Core workflows",
//             "Testing and handover",
//         ],
//         cta: "Discuss App + Web",
//     },
// ];

// const addons = [
//     ["Extra standard website page", "₹1,000+"],
//     ["Extra detailed page", "₹1,500+"],
//     ["Advanced SEO setup", "₹3,000+"],
//     ["Content writing", "₹750 / page+"],
//     ["Logo / basic brand kit", "₹2,500+"],
//     ["Analytics / tracking setup", "₹1,500+"],
//     ["Product catalogue", "₹2,500+"],
//     ["Admin dashboard", "₹8,000+"],
//     ["Customer portal", "₹12,000+"],
//     ["Payment gateway integration", "₹3,000+"],
//     ["E-commerce functionality", "₹25,000+"],
//     ["Custom app / software", "₹29,999+"],
//     ["Optional website care", "₹2,499 / year"],
// ];

// const included = [
//     [
//         "Design and development",
//         "The pages, screens and features listed in the approved quotation.",
//     ],
//     [
//         "Listed integrations",
//         "Forms, WhatsApp, maps, analytics or APIs where included in the scope.",
//     ],
//     [
//         "Testing and handover",
//         "Checks for the agreed functionality and responsive layouts.",
//     ],
// ];

// const excluded = [
//     [
//         "Domain and hosting",
//         "Domain registration, hosting, renewals and business email services.",
//     ],
//     [
//         "Third-party charges",
//         "Paid APIs, SMS/OTP, app-store fees, licences and gateway charges.",
//     ],
//     [
//         "Additional requirements",
//         "New features, major changes and integrations outside the agreed scope.",
//     ],
//     [
//         "Hardware and installation",
//         "Industrial hardware, PLC work, gateways and on-site installation.",
//     ],
// ];

// const faqs = [
//     [
//         "Are these final prices?",
//         "Website package prices follow the CES WORKS brochure. Other prices are starting estimates. The final quotation depends on the agreed features and project scope.",
//     ],
//     [
//         "Are domain and hosting included?",
//         "Domain, hosting and third-party service charges are separate unless stated in the quotation.",
//     ],
//     [
//         "Can I request additional features?",
//         "Yes. Additional features can be quoted separately before work begins.",
//     ],
//     [
//         "Do you provide maintenance?",
//         "Website care is available as an optional service. Major changes and new features are quoted separately.",
//     ],
// ];

// function CheckMark() {
//     return (
//         <span className="its-check-mark" aria-hidden="true">
//             ✓
//         </span>
//     );
// }

// function PricingCard({ item }) {
//     const message = encodeURIComponent(
//         `Hi CES WORKS, I would like to enquire about ${item.name} starting at ${item.price}${item.suffix}. Please share the scope and quotation details.`
//     );

//     return (
//         <article
//             className={`its-card ${item.popular ? "its-card--featured" : ""}`}
//         >
//             {item.popular && (
//                 <span className="its-featured-label">POPULAR</span>
//             )}

//             <div className="its-card-meta">
//                 <span className="its-tier">{item.tier}</span>
//                 <span className="its-unit">{item.unit}</span>
//             </div>

//             <h3>{item.name}</h3>
//             <p className="its-card-description">{item.description}</p>

//             <div className="its-price">
//                 <span className="its-price-main">{item.price}</span>
//                 {item.suffix && (
//                     <span className="its-price-suffix">{item.suffix}</span>
//                 )}
//             </div>

//             <ul className="its-feature-list">
//                 {item.features.map((feature) => (
//                     <li key={feature}>
//                         <CheckMark />
//                         <span>{feature}</span>
//                     </li>
//                 ))}
//             </ul>

//             {item.note && <p className="its-card-note">{item.note}</p>}

//             <a
//                 className={`its-button ${item.popular ? "its-button--primary" : "its-button--outline"
//                     }`}
//                 href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
//                 target="_blank"
//                 rel="noreferrer"
//             >
//                 {item.cta}
//             </a>
//         </article>
//     );
// }

// export default function ITSolutionsPricing() {
//     const [activeCategory, setActiveCategory] = useState("all");
//     const [showAll, setShowAll] = useState(false);
//     const [faqOpen, setFaqOpen] = useState(0);
//     const packageToggleRef = useRef(null);
//     const pendingToggleTop = useRef(null);

//     // Keep the toggle button in the same viewport position when the grid changes height.
//     useLayoutEffect(() => {
//         if (pendingToggleTop.current === null || !packageToggleRef.current) return;

//         const currentTop = packageToggleRef.current.getBoundingClientRect().top;
//         const difference = currentTop - pendingToggleTop.current;

//         if (Math.abs(difference) > 1) {
//             window.scrollTo({
//                 top: window.scrollY + difference,
//                 left: 0,
//                 behavior: "auto",
//             });
//         }

//         pendingToggleTop.current = null;
//     }, [showAll]);

//     const visiblePackages = useMemo(() => {
//         const filtered =
//             activeCategory === "all"
//                 ? packages
//                 : packages.filter((item) => item.category === activeCategory);

//         return activeCategory === "all" && !showAll
//             ? filtered.slice(0, 8)
//             : filtered;
//     }, [activeCategory, showAll]);

//     const whatsappLink = (message) =>
//         `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

//     return (
//         <section className="its-page" aria-labelledby="its-page-title">
//             <div className="its-container">
//                 <header className="its-hero">
//                     <div className="its-hero-copy">
//                         <span className="its-eyebrow">
//                             CES WORKS · DIGITAL SOLUTIONS
//                         </span>

//                         <p className="its-overline">
//                             WEBSITES · APPS · CUSTOM SOFTWARE
//                         </p>

//                         <h2 id="its-page-title">
//                             Digital solutions for
//                             <span> growing businesses.</span>
//                         </h2>

//                         <p className="its-hero-description">
//                             Websites, mobile applications and custom software for business
//                             requirements.
//                         </p>

//                         <div className="its-hero-actions">
//                             <a className="its-button its-button--primary" href="#its-pricing">
//                                 View pricing
//                             </a>

//                             <a
//                                 className="its-button its-button--outline"
//                                 href={whatsappLink(
//                                     "Hi CES WORKS, I would like to discuss an IT project."
//                                 )}
//                                 target="_blank"
//                                 rel="noreferrer"
//                             >
//                                 Discuss a project
//                             </a>
//                         </div>
//                     </div>

//                     <aside
//                         className="its-hero-summary"
//                         aria-label="Digital services"
//                     >
//                         <div className="its-summary-row">
//                             <span className="its-summary-number">01</span>
//                             <div>
//                                 <h3>Websites</h3>
//                                 <p>Business, service and product websites.</p>
//                             </div>
//                         </div>

//                         <div className="its-summary-row">
//                             <span className="its-summary-number">02</span>
//                             <div>
//                                 <h3>Web applications</h3>
//                                 <p>Portals, dashboards and business tools.</p>
//                             </div>
//                         </div>

//                         <div className="its-summary-row">
//                             <span className="its-summary-number">03</span>
//                             <div>
//                                 <h3>Mobile apps</h3>
//                                 <p>Mobile applications and connected services.</p>
//                             </div>
//                         </div>

//                         <div className="its-summary-price">
//                             <span>Website packages start from</span>
//                             <strong>₹4,999</strong>
//                         </div>
//                     </aside>
//                 </header>
//             </div>

//             <div className="its-services-band">
//                 <div className="its-container its-services-grid">
//                     {[
//                         ["01", "Websites", "Company and service websites."],
//                         ["02", "Web applications", "Portals and dashboards."],
//                         ["03", "Mobile apps", "Custom mobile applications."],
//                         ["04", "Software", "Business and operational tools."],
//                     ].map(([number, title, description]) => (
//                         <article className="its-service-item" key={number}>
//                             <span>{number}</span>
//                             <h3>{title}</h3>
//                             <p>{description}</p>
//                         </article>
//                     ))}
//                 </div>
//             </div>

//             <div className="its-container">
//                 <section id="its-pricing" className="its-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">PRICING</span>
//                             <h2>Services and packages</h2>
//                         </div>
//                         <p>
//                             Website prices follow our brochure. Other projects are priced
//                             according to requirements.
//                         </p>
//                     </div>

//                     <div
//                         className="its-filter-row"
//                         role="group"
//                         aria-label="Filter services"
//                     >
//                         {categories.map((category) => (
//                             <button
//                                 key={category.id}
//                                 type="button"
//                                 aria-pressed={activeCategory === category.id}
//                                 className={`its-filter ${activeCategory === category.id ? "is-active" : ""
//                                     }`}
//                                 onClick={() => {
//                                     setActiveCategory(category.id);
//                                     setShowAll(false);
//                                 }}
//                             >
//                                 {category.label}
//                             </button>
//                         ))}
//                     </div>

//                     {activeCategory === "addons" ? (
//                         <div className="its-addon-grid">
//                             {addons.map(([name, price]) => (
//                                 <div className="its-addon-row" key={name}>
//                                     <span>{name}</span>
//                                     <strong>{price}</strong>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : (
//                         <>
//                             <div className="its-pricing-grid">
//                                 {visiblePackages.map((item) => (
//                                     <PricingCard key={item.id} item={item} />
//                                 ))}
//                             </div>

//                             {activeCategory === "all" && (
//                                 <div className="its-show-more-wrap">
                                


//                                     <button
//                                         ref={packageToggleRef}
//                                         type="button"
//                                         className="its-button its-button--outline"
//                                         onClick={() => {
//                                             pendingToggleTop.current =
//                                                 packageToggleRef.current?.getBoundingClientRect().top ?? null;
//                                             setShowAll((current) => !current);
//                                         }}
//                                     >
//                                         {showAll ? "Show fewer packages" : "View all packages"}
//                                     </button>

//                                 </div>
//                             )}
//                         </>
//                     )}
//                 </section>
//             </div>

//             {activeCategory === "all" && (
//                 <section className="its-addons-section">
//                     <div className="its-container its-section">
//                         <div className="its-section-heading">
//                             <div>
//                                 <span className="its-section-kicker">ADD-ONS</span>
//                                 <h2>Additional services</h2>
//                             </div>
//                             <p>Add only the services your project needs.</p>
//                         </div>

//                         <div className="its-addon-grid">
//                             {addons.map(([name, price]) => (
//                                 <div className="its-addon-row" key={name}>
//                                     <span>{name}</span>
//                                     <strong>{price}</strong>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             )}

//             <div className="its-container">
//                 <section className="its-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">PROJECT SCOPE</span>
//                             <h2>What is included?</h2>
//                         </div>
//                         <p>
//                             All deliverables are confirmed in the project quotation before
//                             development begins.
//                         </p>
//                     </div>

//                     <div className="its-included-grid">
//                         <div className="its-included-column">
//                             <h3>Included as agreed</h3>
//                             {included.map(([title, description]) => (
//                                 <div className="its-info-item" key={title}>
//                                     <strong>{title}</strong>
//                                     <p>{description}</p>
//                                 </div>
//                             ))}
//                         </div>

//                         <div className="its-included-column its-separate-column">
//                             <h3>Quoted separately</h3>
//                             {excluded.map(([title, description]) => (
//                                 <div className="its-info-item" key={title}>
//                                     <strong>{title}</strong>
//                                     <p>{description}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </section>
//             </div>

//             <section className="its-process-section">
//                 <div className="its-container">
//                     <div className="its-section-heading its-section-heading--light">
//                         <div>
//                             <span className="its-section-kicker">PROCESS</span>
//                             <h2>How we work</h2>
//                         </div>
//                     </div>

//                     <div className="its-process-grid">
//                         {[
//                             [
//                                 "01",
//                                 "Discuss",
//                                 "We review your requirements and agree on the project scope.",
//                             ],
//                             [
//                                 "02",
//                                 "Develop",
//                                 "We build the agreed pages and features.",
//                             ],
//                             [
//                                 "03",
//                                 "Test and hand over",
//                                 "We test the agreed functionality and hand over the project.",
//                             ],
//                         ].map(([number, title, description]) => (
//                             <article className="its-process-card" key={number}>
//                                 <span>{number}</span>
//                                 <h3>{title}</h3>
//                                 <p>{description}</p>
//                             </article>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             <div className="its-container">
//                 <section className="its-section its-faq-section">
//                     <div className="its-section-heading">
//                         <div>
//                             <span className="its-section-kicker">FAQ</span>
//                             <h2>Common questions</h2>
//                         </div>
//                     </div>

//                     <div className="its-faq-list">
//                         {faqs.map(([question, answer], index) => (
//                             <div className="its-faq" key={question}>
//                                 <button
//                                     type="button"
//                                     aria-expanded={faqOpen === index}
//                                     onClick={() =>
//                                         setFaqOpen(faqOpen === index ? -1 : index)
//                                     }
//                                 >
//                                     <span>{question}</span>
//                                     <span className="its-faq-symbol" aria-hidden="true">
//                                         {faqOpen === index ? "−" : "+"}
//                                     </span>
//                                 </button>

//                                 {faqOpen === index && <p>{answer}</p>}
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 <section className="its-contact-panel">
//                     <div>
//                         <span className="its-section-kicker">CONTACT</span>
//                         <h2>Discuss your project</h2>
//                         <p>Contact us with your requirements for a quotation.</p>
//                     </div>

//                     <div className="its-contact-details">
//                         <a
//                             className="its-button its-button--light"
//                             href={whatsappLink(
//                                 "Hi CES WORKS, I would like a quotation for a digital project."
//                             )}
//                             target="_blank"
//                             rel="noreferrer"
//                         >
//                             WhatsApp us
//                         </a>

//                         <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
//                         <a href="tel:+918248691329">+91 82486 91329</a>
//                     </div>
//                 </section>

//                 <footer className="its-footer">
//                     <strong>CES WORKS</strong>
//                     <span>
//                         A digital services division of Circuits Energy System (OPC) Pvt.
//                         Ltd.
//                     </span>
//                     <p>
//                         Prices are starting estimates for the stated scope. Taxes and
//                         external costs are separate unless specified.
//                     </p>
//                 </footer>
//             </div>
//         </section>
//     );
// }

