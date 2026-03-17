'use client';

import { useState } from 'react';

const tabs = [
    { id: 'vision', label: 'Vision & Mission' },
    { id: 'services', label: 'Core Services' },
    { id: 'projects', label: 'Past Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
];

export default function Page() {
    const [activeTab, setActiveTab] = useState('vision');

    return (
        <div>
            {/* Hero Section */}
            <section id="hero" className="relative overflow-hidden">
                {/* Hero Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-warm-brown via-warm-brown-light to-primary-dark" />
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
                    <div className="max-w-3xl">
                        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-secondary border border-secondary/40 rounded-full">
                            Preserving India&apos;s Architectural Legacy
                        </div>
                        <h1 className="text-white mb-6 leading-tight">
                            Restoring Heritage,{' '}
                            <span className="text-secondary">Building Legacy</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-stone leading-relaxed mb-8 max-w-2xl">
                            Mudgal Heritage Conservation Pvt. Ltd. specializes in the restoration, conservation, and
                            structural repair of India&apos;s most treasured heritage sites — from ancient forts to
                            historic monuments.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-secondary btn-lg">
                                Our Services
                            </a>
                            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn btn-lg border-2 border-secondary/60 text-secondary hover:bg-secondary/10 transition-colors">
                                Get In Touch
                            </a>
                        </div>
                    </div>
                </div>
                {/* Decorative bottom curve */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full">
                        <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="var(--color-cream)" />
                    </svg>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-cream py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                        <StatItem number="25+" label="Years of Experience" />
                        <StatItem number="150+" label="Projects Completed" />
                        <StatItem number="12" label="States Covered" />
                        <StatItem number="50+" label="Heritage Sites Restored" />
                    </div>
                </div>
            </section>

            {/* Tab Navigation */}
            <section id="vision" className="bg-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
                    <div className="flex overflow-x-auto border-b-2 border-stone/30 gap-1 scrollbar-hide">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`tab-link whitespace-nowrap px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold transition-all border-b-3 -mb-[2px] ${
                                    activeTab === tab.id
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-warm-brown/60 hover:text-warm-brown hover:border-stone-dark'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                    {activeTab === 'vision' && <VisionMissionTab />}
                    {activeTab === 'services' && <ServicesTab />}
                    {activeTab === 'projects' && <ProjectsTab />}
                    {activeTab === 'experience' && <ExperienceTab />}
                    {activeTab === 'contact' && <ContactTab />}
                </div>
            </section>

            {/* Anchors for scroll navigation */}
            <div id="services" className="scroll-mt-20" />
            <div id="projects" className="scroll-mt-20" />
            <div id="experience" className="scroll-mt-20" />
            <div id="contact" className="scroll-mt-20" />
        </div>
    );
}

/* ───────── Sub-components ───────── */

function StatItem({ number, label }) {
    return (
        <div className="text-center">
            <p className="text-3xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'var(--font-serif)' }}>
                {number}
            </p>
            <p className="text-sm sm:text-base text-warm-brown/70 mt-1">{label}</p>
        </div>
    );
}

function VisionMissionTab() {
    return (
        <div className="space-y-14">
            {/* Vision */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h2 className="text-primary">Our Vision</h2>
                    </div>
                    <p className="text-warm-brown/80 leading-relaxed text-lg">
                        To be India&apos;s most trusted name in heritage conservation — safeguarding the architectural
                        marvels of our past so they may inspire generations to come. We envision a future where every
                        historic structure stands as a living testament to our cultural legacy.
                    </p>
                </div>
                <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center">
                        <div className="text-center p-6">
                            <svg className="w-16 h-16 mx-auto mb-3 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <p className="text-primary/60 text-sm font-medium italic">Heritage monument restoration</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden shadow-lg order-2 md:order-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
                        <div className="text-center p-6">
                            <svg className="w-16 h-16 mx-auto mb-3 text-accent/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                            </svg>
                            <p className="text-accent/60 text-sm font-medium italic">Preserving cultural landmarks</p>
                        </div>
                    </div>
                </div>
                <div className="order-1 md:order-2">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h2 className="text-accent">Our Mission</h2>
                    </div>
                    <p className="text-warm-brown/80 leading-relaxed text-lg mb-4">
                        To deliver world-class conservation and restoration services with an unwavering commitment to
                        historical authenticity, structural integrity, and sustainable practices.
                    </p>
                    <ul className="space-y-3">
                        {[
                            'Employ traditional craftsmanship alongside modern engineering',
                            'Maintain historical authenticity in every restoration project',
                            'Collaborate with archaeological and heritage authorities',
                            'Train the next generation of conservation specialists'
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-warm-brown/70">
                                <svg className="w-5 h-5 text-secondary mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

function ServicesTab() {
    const services = [
        {
            title: 'Structural Restoration',
            description: 'Complete structural repair and reinforcement of deteriorating heritage buildings, including foundations, walls, arches, and domes using historically appropriate materials and techniques.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: 'Stone & Masonry Conservation',
            description: 'Expert conservation of stone carvings, masonry joints, decorative elements, and facade treatments. We use traditional lime mortars and stone-matching techniques to preserve authenticity.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
            )
        },
        {
            title: 'Archaeological Documentation',
            description: 'Comprehensive documentation services including 3D laser scanning, photogrammetry, condition mapping, and detailed architectural drawings for heritage structures.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        },
        {
            title: 'Water & Moisture Management',
            description: 'Specialized waterproofing and drainage solutions for heritage structures, including traditional lime-based treatments, de-humidification systems, and rising damp management.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
            )
        },
        {
            title: 'Fort & Rampart Repair',
            description: 'Specialized restoration of fort walls, bastions, ramparts, watchtowers, and defensive structures. We bring ancient fortifications back to their former strength and grandeur.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
            )
        },
        {
            title: 'Heritage Consulting',
            description: 'Expert advisory services on heritage grading, conservation management plans, heritage impact assessments, and compliance with ASI and state archaeology department guidelines.',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            )
        }
    ];

    return (
        <div>
            <div className="text-center mb-10">
                <h2 className="text-primary mb-3">Our Core Services</h2>
                <div className="section-divider mb-4" />
                <p className="text-warm-brown/70 max-w-2xl mx-auto text-lg">
                    We offer a comprehensive range of heritage conservation services, combining
                    traditional craftsmanship with modern engineering excellence.
                </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-stone/20 hover:border-secondary/40"
                    >
                        <div className="w-14 h-14 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                            {service.icon}
                        </div>
                        <h3 className="text-lg mb-2 text-warm-brown">{service.title}</h3>
                        <p className="text-warm-brown/65 text-sm leading-relaxed">{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ProjectsTab() {
    const projects = [
        {
            title: 'Golconda Fort Restoration',
            location: 'Hyderabad, Telangana',
            year: '2022',
            description: 'Comprehensive restoration of the Fateh Darwaza gate complex and surrounding ramparts. Structural reinforcement of deteriorating bastions and restoration of original lime plaster finishes.',
            scope: 'Structural Repair, Stone Conservation',
            color: 'from-primary/25 to-secondary/15'
        },
        {
            title: 'Hampi Temple Complex Conservation',
            location: 'Hampi, Karnataka',
            year: '2021',
            description: 'Conservation of carved stone pillars, ceiling panels, and mandapa structures in the Vitthala Temple complex. Detailed documentation and careful cleaning of sculptural elements.',
            scope: 'Stone Conservation, Documentation',
            color: 'from-accent/25 to-secondary/15'
        },
        {
            title: 'Bidar Fort Wall Stabilization',
            location: 'Bidar, Karnataka',
            year: '2020',
            description: 'Emergency structural stabilization of the fort\'s eastern wall section. Installation of drainage systems to prevent further water damage and reconstruction of collapsed sections.',
            scope: 'Structural Repair, Water Management',
            color: 'from-secondary/30 to-primary/10'
        },
        {
            title: 'Charminar Facade Restoration',
            location: 'Hyderabad, Telangana',
            year: '2019',
            description: 'Meticulous restoration of the ornamental stucco work and lime plaster on the iconic Charminar. Cleaning, re-pointing, and restoration of decorative arches and minarets.',
            scope: 'Facade Restoration, Lime Plastering',
            color: 'from-primary/20 to-accent/15'
        },
        {
            title: 'Raigad Fort Conservation',
            location: 'Raigad, Maharashtra',
            year: '2018',
            description: 'Multi-phase conservation project covering the main darbar area, queen\'s quarters, and market street ruins. Included archaeological excavation and site interpretation planning.',
            scope: 'Conservation, Archaeological Support',
            color: 'from-accent/20 to-secondary/20'
        },
        {
            title: 'Gol Gumbaz Structural Assessment',
            location: 'Bijapur, Karnataka',
            year: '2017',
            description: 'Comprehensive structural health assessment using non-destructive testing methods. Prepared a detailed conservation management plan for this iconic domed monument.',
            scope: 'Heritage Consulting, Documentation',
            color: 'from-secondary/25 to-accent/10'
        }
    ];

    return (
        <div>
            <div className="text-center mb-10">
                <h2 className="text-primary mb-3">Past Projects</h2>
                <div className="section-divider mb-4" />
                <p className="text-warm-brown/70 max-w-2xl mx-auto text-lg">
                    A selection of our most significant heritage conservation and restoration projects
                    across India.
                </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-stone/20">
                        {/* Image placeholder */}
                        <div className={`h-44 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                            <div className="text-center">
                                <svg className="w-12 h-12 mx-auto mb-2 text-warm-brown/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-warm-brown/30 text-xs italic">Project photo</p>
                            </div>
                        </div>
                        <div className="p-5">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">
                                    {project.year}
                                </span>
                                <span className="text-xs text-warm-brown/50">{project.location}</span>
                            </div>
                            <h3 className="text-base mb-2 text-warm-brown">{project.title}</h3>
                            <p className="text-warm-brown/60 text-sm leading-relaxed mb-3">{project.description}</p>
                            <p className="text-xs font-medium text-primary/70">{project.scope}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ExperienceTab() {
    const milestones = [
        { year: '1999', title: 'Company Founded', description: 'Mudgal Heritage Conservation was established with a vision to preserve India\'s architectural heritage.' },
        { year: '2003', title: 'ASI Empanelment', description: 'Empaneled with the Archaeological Survey of India as an approved conservation contractor.' },
        { year: '2007', title: 'First Major Fort Restoration', description: 'Completed our first large-scale fort restoration project, establishing our reputation in the field.' },
        { year: '2012', title: 'ISO 9001 Certification', description: 'Achieved ISO 9001:2008 quality management certification for heritage conservation services.' },
        { year: '2016', title: 'Expanded to 10 States', description: 'Grew operations across 10 Indian states, working with both central and state heritage bodies.' },
        { year: '2020', title: '100th Project Milestone', description: 'Successfully completed our 100th heritage conservation project across India.' },
        { year: '2024', title: 'International Recognition', description: 'Received commendation from ICOMOS for excellence in heritage conservation practices.' }
    ];

    const expertise = [
        { area: 'Fort & Fortification Restoration', years: '20+ years' },
        { area: 'Temple & Religious Structure Conservation', years: '18+ years' },
        { area: 'Mughal & Sultanate Architecture', years: '15+ years' },
        { area: 'Colonial-era Building Restoration', years: '12+ years' },
        { area: 'Archaeological Site Management', years: '10+ years' },
        { area: '3D Documentation & Scanning', years: '8+ years' }
    ];

    return (
        <div className="space-y-14">
            <div className="text-center mb-10">
                <h2 className="text-primary mb-3">Our Experience</h2>
                <div className="section-divider mb-4" />
                <p className="text-warm-brown/70 max-w-2xl mx-auto text-lg">
                    Over two decades of dedicated service in heritage conservation has built our
                    expertise across diverse architectural traditions.
                </p>
            </div>

            {/* Timeline */}
            <div>
                <h3 className="text-primary mb-6">Key Milestones</h3>
                <div className="relative">
                    <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-stone/40" />
                    <div className="space-y-6">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="relative pl-12 sm:pl-16">
                                <div className="absolute left-2.5 sm:left-4.5 top-1 w-3 h-3 rounded-full bg-secondary border-2 border-cream" />
                                <div className="bg-white rounded-lg p-4 shadow-sm border border-stone/15">
                                    <span className="text-xs font-bold text-secondary">{milestone.year}</span>
                                    <h4 className="text-base mt-1 text-warm-brown">{milestone.title}</h4>
                                    <p className="text-sm text-warm-brown/60 mt-1">{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Expertise Areas */}
            <div>
                <h3 className="text-primary mb-6">Areas of Expertise</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                    {expertise.map((item, index) => (
                        <div key={index} className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm border border-stone/15">
                            <span className="text-warm-brown font-medium">{item.area}</span>
                            <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full shrink-0 ml-3">
                                {item.years}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Certifications */}
            <div>
                <h3 className="text-primary mb-6">Certifications & Affiliations</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                    {[
                        'Archaeological Survey of India (ASI) Empaneled',
                        'ISO 9001:2015 Certified',
                        'INTACH Member Organization',
                        'National Conservation Policy Compliant',
                        'Indian National Trust for Art & Cultural Heritage',
                        'State Heritage Committee Recognized'
                    ].map((cert, index) => (
                        <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-stone/15 flex items-center gap-3">
                            <svg className="w-5 h-5 text-accent shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm text-warm-brown/70">{cert}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ContactTab() {
    return (
        <div>
            <div className="text-center mb-10">
                <h2 className="text-primary mb-3">Contact Us</h2>
                <div className="section-divider mb-4" />
                <p className="text-warm-brown/70 max-w-2xl mx-auto text-lg">
                    Get in touch with our team for heritage conservation consultations,
                    project inquiries, or partnership opportunities.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                {/* Contact Form */}
                <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-stone/20">
                    <h3 className="text-lg text-warm-brown mb-6">Send us a message</h3>
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-sm font-medium text-warm-brown/80 mb-1.5">Full Name</label>
                            <input
                                type="text"
                                placeholder="Your name"
                                className="w-full px-4 py-2.5 text-sm border border-stone/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-warm-brown"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-warm-brown/80 mb-1.5">Email</label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="w-full px-4 py-2.5 text-sm border border-stone/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-warm-brown"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-warm-brown/80 mb-1.5">Phone</label>
                            <input
                                type="tel"
                                placeholder="+91 XXXXX XXXXX"
                                className="w-full px-4 py-2.5 text-sm border border-stone/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-warm-brown"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-warm-brown/80 mb-1.5">Project Type</label>
                            <select className="w-full px-4 py-2.5 text-sm border border-stone/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-warm-brown bg-white">
                                <option value="">Select a service</option>
                                <option value="structural">Structural Restoration</option>
                                <option value="stone">Stone &amp; Masonry Conservation</option>
                                <option value="documentation">Archaeological Documentation</option>
                                <option value="water">Water &amp; Moisture Management</option>
                                <option value="fort">Fort &amp; Rampart Repair</option>
                                <option value="consulting">Heritage Consulting</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-warm-brown/80 mb-1.5">Message</label>
                            <textarea
                                rows={4}
                                placeholder="Tell us about your project or inquiry..."
                                className="w-full px-4 py-2.5 text-sm border border-stone/30 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-warm-brown resize-none"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-full">
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-6">
                    {/* Office Address */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone/20">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-base text-warm-brown mb-1">Head Office</h4>
                                <p className="text-sm text-warm-brown/60 leading-relaxed">
                                    123 Heritage Lane, Old City<br />
                                    Hyderabad, Telangana 500002<br />
                                    India
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone/20">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-base text-warm-brown mb-1">Phone</h4>
                                <p className="text-sm text-warm-brown/60">+91 98765 43210 (Office)</p>
                                <p className="text-sm text-warm-brown/60">+91 98765 43211 (Projects)</p>
                            </div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone/20">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-base text-warm-brown mb-1">Email</h4>
                                <p className="text-sm text-warm-brown/60">info@mudgalheritage.com</p>
                                <p className="text-sm text-warm-brown/60">projects@mudgalheritage.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Working Hours */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-stone/20">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-base text-warm-brown mb-1">Working Hours</h4>
                                <p className="text-sm text-warm-brown/60">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                                <p className="text-sm text-warm-brown/60">Sunday: Closed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
