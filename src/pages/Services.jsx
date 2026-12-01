
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  Smartphone,
  Palette,
  Settings2,
  ShieldCheck,
  Headset,
  Target,
  Workflow,
  TrendingUp,
  Layers3,
  Sparkles,
  CheckCircle2,
  MoveRight,
} from 'lucide-react';
import { PageHero } from '../components/Shell';
import './services.css';

const services = [
  {
    number: '01',
    icon: TrendingUp,
    title: 'AI, Business Intelligence & Data Analytics',
    description:
      'Transform business data into actionable insights through KPI monitoring, reporting, advanced analytics and intelligent solutions.',
    features: [
      {
        title: 'Microsoft Power BI',
        description:
          'Interactive dashboards, DAX development, data modelling and enterprise reporting solutions.',
      },
      {
        title: 'Qlik Sense & Qlik Cloud',
        description:
          'Application development, dashboard modernisation, cloud migration and automation.',
      },
      {
        title: 'Oracle Analytics & Fusion Data Intelligence',
        description:
          'Enterprise reporting, analytics implementation and business performance insights.',
      },
      {
        title: 'Artificial Intelligence Solutions',
        description:
          'AI-powered applications, intelligent assistants and enterprise AI integration.',
      },
      {
        title: 'AI-Powered Automation',
        description:
          'Automating business processes, workflows and repetitive operational tasks.',
      },
      {
        title: 'Predictive Analytics & Machine Learning',
        description:
          'Forecasting, predictive modelling and intelligent decision support.',
      },
    ],
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Data Engineering & Cloud Solutions',
    description:
      'Build scalable data foundations and connected cloud platforms that help organizations manage, integrate and use their data effectively.',
    features: [
      {
        title: 'Data Engineering & ETL',
        description:
          'Scalable data pipelines, ETL/ELT development and data integration.',
      },
      {
        title: 'Cloud Data Solutions',
        description:
          'Microsoft Azure, Fabric, Synapse Analytics, Databricks and Google Cloud.',
      },
      {
        title: 'API Integration & Automation',
        description:
          'Secure API integration, application connectivity and data synchronisation.',
      },
      {
        title: 'Data Warehousing & Lakehouse',
        description:
          'Modern enterprise data architecture and cloud-based data platforms.',
      },
      {
        title: 'Data Quality & Governance',
        description:
          'Data validation, quality monitoring and governance solutions.',
      },
    ],
  },
  {
    number: '03',
    icon: Settings2,
    title: 'Enterprise Consulting & Managed Services',
    description:
      'Support your analytics journey with expert consulting, platform modernisation, ongoing services and specialist technology professionals.',
    features: [
      {
        title: 'BI Migration & Modernisation',
        description:
          'Migration across Power BI, Qlik and Oracle analytics platforms.',
      },
      {
        title: 'BI Managed Services',
        description:
          'Ongoing development, maintenance, optimisation and technical support.',
      },
      {
        title: 'IT Staff Augmentation',
        description:
          'Dedicated BI developers, data engineers and AI professionals.',
      },
      {
        title: 'Enterprise Analytics Consulting',
        description:
          'Analytics strategy, architecture, implementation and optimisation.',
      },
    ],
  },
];

const deliverySteps = [
  {
    number: '01',
    icon: Target,
    title: 'Discover',
    description:
      'Understand your goals, users and challenges before deciding on the right direction.',
  },
  {
    number: '02',
    icon: Workflow,
    title: 'Plan & Design',
    description:
      'Create a clear roadmap and shape an experience that fits your business needs.',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Develop',
    description:
      'Build reliable digital solutions with thoughtful engineering and quality practices.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Improve',
    description:
      'Measure, refine and evolve the solution as your organization grows.',
  },
];

function ServiceReveal({ children, className = '', delay = 0 }) {
  return (
    <div
      className={`service-reveal ${className}`}
      style={{ '--service-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function CapabilityVisual() {
  return (
    <div className="services-capability-visual">
      <div className="services-visual-grid" />
      <div className="services-visual-glow" />

      <div className="services-visual-ring services-ring-one" />
      <div className="services-visual-ring services-ring-two" />
      <div className="services-visual-ring services-ring-three" />

      <div className="services-visual-center">
        <div className="services-center-icon">
          <Layers3 size={35} strokeWidth={1.4} />
        </div>
        <span>CONNECTED CAPABILITIES</span>
      </div>

      <div className="services-capability-node services-node-one">
        <Code2 size={21} />
        <span>DEVELOP</span>
      </div>

      <div className="services-capability-node services-node-two">
        <Palette size={21} />
        <span>DESIGN</span>
      </div>

      <div className="services-capability-node services-node-three">
        <ShieldCheck size={21} />
        <span>QUALITY</span>
      </div>

      <div className="services-capability-node services-node-four">
        <TrendingUp size={21} />
        <span>GROWTH</span>
      </div>

      <div className="services-visual-bottom">
        <span className="services-pulse-dot" />
        Strategy / Design / Engineering
      </div>
    </div>
  );
}

export default function Services() {
  useEffect(() => {
    const elements = document.querySelectorAll('.service-reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) =>
        element.classList.add('service-visible')
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('service-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="services-page">

      {/* HERO */}
      <PageHero
        eyebrow="OUR SERVICES / BRAYNEX INFOTECH"
        title="The expertise to move ideas forward."
        description="A connected set of data, analytics and technology capabilities — shaped around your goals, your customers and the realities of your business."
      />

      {/* INTRODUCTION */}
      <section className="section services-intro-section">
        <div className="container services-intro-grid">

          <ServiceReveal className="services-intro-copy">
            <span className="eyebrow">What we bring</span>

            <h2 className="section-title">
              From business data
              <br />
              <span className="services-heading-accent">
                to intelligent decisions.
              </span>
            </h2>

            <p className="muted">
              We bring together business intelligence, data engineering,
              cloud platforms and artificial intelligence to help
              organizations turn information into meaningful outcomes.
              Choose a focused capability or work with us across
              your analytics journey.
            </p>

            <div className="services-tag-list">
              <span className="pill">Business Intelligence</span>
              <span className="pill">Microsoft Power BI</span>
              <span className="pill">Qlik & Oracle Analytics</span>
              <span className="pill">Artificial Intelligence</span>
              <span className="pill">Data Engineering</span>
              <span className="pill">Cloud Solutions</span>
              <span className="pill">Enterprise Consulting</span>
            </div>

            <Link className="btn services-intro-btn" to="/contact">
              Find your fit
              <ArrowUpRight size={17} />
            </Link>
          </ServiceReveal>

          <ServiceReveal className="services-visual-wrap" delay={150}>
            <CapabilityVisual />
          </ServiceReveal>

        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section services-list-section">
        <div className="container">

          <ServiceReveal className="services-section-heading">
            <div>
              <span className="eyebrow">Our capabilities</span>

              <h2 className="section-title">
                Technology that
                <br />
                <span className="services-heading-accent">
                  works for your goals.
                </span>
              </h2>
            </div>

            <p className="muted">
              Explore our core service areas and the specialist
              capabilities we bring to every business challenge.
            </p>
          </ServiceReveal>

          <div className="services-card-grid">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;

              return (
                <ServiceReveal
                  key={service.number}
                  delay={index * 85}
                >
                  <article className="services-capability-card">

                    <div className="services-card-top">
                      <span className="services-card-number">
                        {service.number}
                      </span>

                      <div className="services-card-icon">
                        <ServiceIcon size={25} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="services-card-features">
                      {service.features.map((feature) => (
                        <div
                          className="services-subservice"
                          key={feature.title}
                        >
                          <div className="services-subservice-icon">
                            <CheckCircle2 size={15} />
                          </div>

                          <div className="services-subservice-content">
                            <strong>{feature.title}</strong>
                            <p>{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="services-card-link"
                      aria-label={`Discuss ${service.title}`}
                    >
                      Discuss this service
                      <ArrowUpRight size={17} />
                    </Link>

                  </article>
                </ServiceReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* APPROACH */}
      <section className="section services-approach-section">
        <div className="container">

          <ServiceReveal className="services-approach-heading">
            <span className="eyebrow">The Braynex difference</span>

            <h2 className="section-title">
              Clear thinking at
              <br />
              <span className="services-heading-accent">
                every step.
              </span>
            </h2>

            <p className="muted">
              We follow a thoughtful delivery approach that connects
              business understanding, creative decisions and
              dependable engineering.
            </p>
          </ServiceReveal>

          <div className="services-process-grid">
            {deliverySteps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <ServiceReveal
                  key={step.number}
                  delay={index * 110}
                >
                  <article className="services-process-card">

                    <div className="services-process-top">
                      <span>{step.number}</span>
                      <StepIcon size={23} />
                    </div>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>

                    <div className="services-process-line">
                      <span />
                    </div>

                  </article>
                </ServiceReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* DELIVERY PARTNERSHIP */}
      <section className="section services-partnership-section">
        <div className="container services-partnership-grid">

          <ServiceReveal className="services-partnership-copy">
            <span className="eyebrow">A connected partnership</span>

            <h2 className="section-title">
              More than a service.
              <br />
              <span className="services-heading-accent">
                A team moving with you.
              </span>
            </h2>

            <p className="muted">
              Good technology is not just about tools and platforms.
              It is about understanding people, solving meaningful
              problems and building data-driven solutions that
              continue to deliver value.
            </p>

            <Link className="btn services-partnership-btn" to="/about">
              Get to know us
              <ArrowUpRight size={17} />
            </Link>
          </ServiceReveal>

          <ServiceReveal className="services-partnership-visual" delay={130}>
            <div className="services-partnership-art">
              <div className="services-partnership-orbit" />
              <div className="services-partnership-orbit orbit-small" />

              <div className="services-partnership-core">
                <Sparkles size={35} />
                <span>IDEAS</span>
              </div>

              <div className="services-partnership-label label-strategy">
                Strategy
              </div>

              <div className="services-partnership-label label-design">
                Analytics
              </div>

              <div className="services-partnership-label label-engineering">
                Engineering
              </div>
            </div>
          </ServiceReveal>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section services-final-section">
        <div className="container">

          <ServiceReveal>
            <div className="services-final-card">

              <div className="services-final-decoration" />

              <div className="services-final-content">
                <span className="eyebrow">
                  Let's create what's next
                </span>

                <h2>
                  Let's build something
                  <br />
                  that moves you forward.
                </h2>

                <p>
                  Have a data challenge, an analytics requirement or
                  a project in mind? Let's explore the right technology
                  path together.
                </p>

                <Link className="btn services-final-btn" to="/contact">
                  Talk to our team
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="services-final-symbol">
                <div className="services-final-symbol-ring" />
                <div className="services-final-symbol-inner">
                  <MoveRight size={42} />
                </div>
              </div>

            </div>
          </ServiceReveal>

        </div>
      </section>

    </div>
  );
}
