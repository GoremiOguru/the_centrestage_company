import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { getApprovedCheckoutUrl } from '../config/toolkitConfig';
import type { NavigationPath } from '../types';
import logoImg from '../assets/the_centrestage_company_logo.jpg';
import './ToolkitSalesPage.css';

interface ToolkitSalesPageProps {
  onNavigate: (path: NavigationPath) => void;
}

const PAIN_POINTS = [
  {
    index: '01',
    title: 'You became everybody’s reliable person.',
    body: 'You explained the process, rescued the presentation and helped resolve the difficult situation. But when asked about your own contribution, you said, “I just supported the team.”',
  },
  {
    index: '02',
    title: 'You watched someone else move forward and quietly questioned yourself.',
    body: 'You congratulated them, then went home wondering, “After everything I’ve done, why am I still here?” You have experience, but struggle to explain how it prepares you for more.',
  },
  {
    index: '03',
    title: 'You submitted another CV while financial pressure kept building.',
    body: 'You changed the format, asked AI for stronger language and sent it again. The document sounded professional, but your actual contribution was still difficult to see.',
  },
  {
    index: '04',
    title: 'You dismissed the work that came naturally to you.',
    body: 'Because organising, explaining, noticing problems or bringing people together felt easy, you assumed it could not be particularly valuable. You rarely recorded it.',
  },
  {
    index: '05',
    title: 'You looked at your business, volunteering or career break and wondered what counted.',
    body: 'You handled responsibilities, made decisions and learned through experience. But you could not connect those experiences clearly to the opportunity in front of you.',
  },
  {
    index: '06',
    title: 'You prepared for an important conversation and either disappeared behind “we” or worried about saying “I.”',
    body: 'You wanted to acknowledge the team without erasing yourself. Instead, you left out details that would have helped someone understand your part.',
  },
];

const OUTCOMES = [
  {
    title: 'Recognise experience you have stopped counting.',
    body: 'Begin before the achievement list. Explore what people relied on you for, what you organised or resolved, and what became easier because you were involved. Include relevant experience from employment, business, projects and volunteering.',
  },
  {
    title: 'Document three clear contributions.',
    body: 'Separate your responsibilities from your actions and the difference you helped make. Identify your judgement, your level of involvement and the people who contributed alongside you.',
  },
  {
    title: 'Build an evidence record you can stand behind.',
    body: 'Identify appropriate feedback, records and examples that support your statements. Learn to explain qualitative outcomes when numerical measures are unavailable, without inventing figures or copying confidential documents.',
  },
  {
    title: 'Explain why your contribution matters.',
    body: 'Connect your experience to a role, responsibility, organisational priority or development goal. Move beyond describing an activity to explaining its relevance to the person considering your application, proposal or next step.',
  },
  {
    title: 'Prepare language for a real opportunity or conversation.',
    body: 'Develop a written statement and practise explaining an example aloud. Apply the work to CVs, interviews, introductions, performance discussions, career transitions or founder conversations, then keep recording your progress.',
  },
];

const BONUS_ITEMS = [
  {
    number: '01',
    theme: 'cream' as const,
    title: 'The Overlooked Work Checklist',
    description:
      'Notice the everyday support, decisions, improvements and problem solving you might otherwise dismiss.',
  },
  {
    number: '02',
    theme: 'slate' as const,
    title: 'From “I Just Helped” to “Here’s What I Contributed”',
    description:
      'Use practical examples to explain the value of your experience, including shared work and outcomes without numbers.',
  },
  {
    number: '03',
    theme: 'olive' as const,
    title: 'Scripts for Career Conversations',
    description:
      'Adapt language for introductions, interviews, feedback requests, performance discussions and career progression.',
  },
  {
    number: '04',
    theme: 'clay' as const,
    title: 'The 90 Day Career Growth Tracker',
    description:
      'Record contributions, learning and feedback while following a specific development goal.',
  },
  {
    number: '05',
    theme: 'stone' as const,
    title: 'AI CV Prompt Card',
    description:
      'Give AI accurate evidence and a target role, ask for clarification before drafting and produce wording you understand.',
    wide: true,
  },
];

export const ToolkitSalesPage: React.FC<ToolkitSalesPageProps> = ({ onNavigate }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevLang = html.lang;

    html.classList.add('cs-sales-page-active');
    body.classList.add('cs-sales-page-active');
    html.lang = 'en-NG';

    let themeMeta = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement | null;
    const hadThemeMeta = Boolean(themeMeta);
    const prevThemeContent = themeMeta?.content ?? '';

    if (!themeMeta) {
      themeMeta = document.createElement('meta');
      themeMeta.name = 'theme-color';
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = '#111f30';

    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      html.classList.remove('cs-sales-page-active');
      body.classList.remove('cs-sales-page-active');
      html.lang = prevLang || 'en';
      if (hadThemeMeta && themeMeta) {
        themeMeta.content = prevThemeContent;
      } else if (themeMeta && themeMeta.parentNode) {
        themeMeta.parentNode.removeChild(themeMeta);
      }
    };
  }, []);

  const handleCheckout = () => {
    const approvedUrl = getApprovedCheckoutUrl();
    if (approvedUrl) {
      window.location.assign(approvedUrl);
      return;
    }
    dialogRef.current?.showModal();
  };

  const handleCloseDialog = () => {
    dialogRef.current?.close();
  };

  const handleDialogBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const modal = dialogRef.current;
    if (modal && event.target === modal) {
      const box = modal.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      ) {
        modal.close();
      }
    }
  };

  const handleWordmarkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate('/');
  };

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div className="cs-sales-page">
      <SEOHead
        title="Make Your Work Impossible to Ignore | Naomi Osemedua"
        description="Recognise your contributions, document evidence and communicate your value. A practical PDF guide and workbook by Naomi Osemedua, with five bonus PDFs. Preorder ₦9,900. Access 5 December 2026."
        path="/toolkit"
        ogTitle="Make Your Work Impossible to Ignore"
        ogDescription="Turn overlooked contributions into language and evidence you can use. PDF guide, workbook and five bonuses by Naomi Osemedua."
      />

      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="announcement">
        <strong>Black Friday preorder</strong> · PDF guide and workbook + 5 bonus PDFs for{' '}
        <strong>₦9,900</strong> · Access from <strong>5 December 2026</strong>
      </div>

      <div className="site-header-shell">
        <header className="site-header">
          <a
            href="/"
            onClick={handleWordmarkClick}
            aria-label="The CentreStage Company home"
            className="brand-logo-link"
          >
            <img
              src={logoImg}
              alt="The CentreStage Company"
              className="brand-logo-img"
            />
          </a>

          <nav className="header-nav" aria-label="Sales page sections">
            <a className="header-link" href="#toolkit">
              Inside the guide
            </a>
            <a className="header-link" href="#package">
              Explore the toolkit
            </a>
            <a className="header-link" href="#guarantee">
              Guarantee
            </a>
            <a className="header-pill" href="#preorder" style={{ textDecoration: 'none' }}>
              <span>Preorder · ₦9,900</span>
            </a>
          </nav>
        </header>
      </div>

      <main id="main">
        {/* HERO SECTION */}
        <div className="hero-band">
          <section className="hero wrap" aria-labelledby="title">
            <motion.div
              className="hero-copy"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="audience">
                For professionals, job seekers, returners and founders who struggle to communicate the value of their experience.
              </p>
              <h1 id="title">
                Make Your Work <em>Impossible</em> to Ignore<span className="gold-stop">.</span>
              </h1>
              <p className="promise">
                Recognise your contribution.
                <br />
                Communicate your value.
                <br />
                Be ready for your next opportunity.
              </p>
              <p className="hero-sub">
                A practical communication toolkit to recognise your contribution, communicate your value and prepare to enter, return to or advance in the workplace.
              </p>
              <div className="purchase">
                <button type="button" className="cta" data-checkout="" onClick={handleCheckout}>
                  <span>Preorder the Guide + Workbook + 5 Bonuses for ₦9,900</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                </button>
                <p className="purchase-meta">
                  <span>
                    Access from <strong>5 December 2026</strong>
                  </span>
                  <span className="meta-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>Digital PDF package</span>
                  <span className="meta-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>30 day action guarantee</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              className="hero-art"
              aria-label="Digital guide cover mockup"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-art-top">
                <span className="edition-label">THE COMMUNICATION TOOLKIT</span>
                <span className="edition-badge">DIGITAL EDITION</span>
              </div>

              <div className="folio-stage">
                <div className="folio-shadow" aria-hidden="true" />

                <div className="folio-stack">
                  {/* Companion Bonus Folio — Left */}
                  <div className="companion-card companion-card-2" aria-hidden="true">
                    <span className="companion-kicker">BONUS 03 · PDF</span>
                    <div className="companion-title">Scripts for Career Conversations</div>
                    <span className="companion-kicker">NAOMI OSEMEDUA</span>
                  </div>

                  {/* Companion Bonus Folio — Right */}
                  <div className="companion-card companion-card-1" aria-hidden="true">
                    <span className="companion-kicker">BONUS 01 · PDF</span>
                    <div className="companion-title">The Overlooked Work Checklist</div>
                    <span className="companion-kicker">NAOMI OSEMEDUA</span>
                  </div>

                  {/* Main Clothbound Hardcover Folio */}
                  <div className="book-object">
                    <div className="book-spine" aria-hidden="true" />
                    <div className="book-cover">
                      <div className="book-texture" aria-hidden="true" />
                      <div className="book-cover-frame" aria-hidden="true" />

                      <div className="book-top-row">
                        <span className="book-label">PDF GUIDE AND WORKBOOK</span>
                        <svg
                          className="book-crest"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                            stroke="currentColor"
                            strokeWidth="1.1"
                          />
                          <circle cx="12" cy="12" r="2" fill="currentColor" />
                        </svg>
                      </div>

                      <div className="cover-title">
                        Make Your Work
                        <span>Impossible</span>
                        to Ignore
                      </div>

                      <div className="cover-rule" aria-hidden="true">
                        <span className="cover-rule-line" />
                        <span className="cover-rule-diamond" />
                        <span className="cover-rule-line" />
                      </div>

                      <p>
                        A practical communication toolkit to recognise your contribution, communicate your value and prepare to enter, return to or advance in the workplace.
                      </p>

                      <div className="book-footer">
                        <span className="book-author">NAOMI OSEMEDUA</span>
                        <span className="book-imprint">THE CENTRESTAGE COMPANY</span>
                      </div>
                    </div>
                    <div className="book-pages" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <p className="art-caption">ONE GUIDE AND WORKBOOK · FIVE BONUS PDFs</p>
            </motion.div>
          </section>
        </div>

        {/* BRIDGE SECTION */}
        <section className="bridge">
          <motion.div className="wrap bridge-inner" {...reveal}>
            <span className="eyebrow">WHEN THE WORK IS THERE, BUT THE WORDS AREN’T</span>
            <p>
              You remember what it took: the pressure, the sacrifices, the problems people trusted you to solve. Yet when you need to explain what you contributed, you struggle to find the words. After a while, being overlooked can make you question the very value you bring.
            </p>
          </motion.div>
        </section>

        {/* PAIN SECTION */}
        <section className="pain wrap">
          <motion.div className="section-head" {...reveal}>
            <p className="eyebrow">THE CONTRIBUTIONS YOU STOPPED COUNTING</p>
            <h2>
              Does any of this
              <br />
              <em>feel familiar?</em>
            </h2>
          </motion.div>

          <div className="pain-layout">
            <figure className="pain-portrait">
              <div className="photo-frame">
                <img
                  src="/toolkit/professional.webp"
                  alt="An African professional reflecting on her project notes at work"
                  loading="lazy"
                  width={1600}
                  height={914}
                />
              </div>
              <figcaption>Illustrative audience image</figcaption>
            </figure>

            <ul className="pain-list">
              {PAIN_POINTS.map((item) => (
                <motion.li key={item.index} {...reveal}>
                  <span className="pain-index" aria-hidden="true">
                    {item.index}
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    {item.body}
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.p className="reassurance" {...reveal}>
            None of this means your experience has no value. What may be missing is a practical strategy for recognising your contribution, supporting it with evidence and explaining its relevance.
          </motion.p>
        </section>

        {/* INTRODUCTION SECTION */}
        <section className="introduction" id="toolkit">
          <div className="wrap">
            <motion.div className="intro-heading" {...reveal}>
              <p className="eyebrow">INTRODUCING</p>
              <h2>
                Make Your Work
                <br />
                <span>Impossible to Ignore.</span>
              </h2>
              <p className="byline">BY NAOMI OSEMEDUA</p>
            </motion.div>

            <motion.div className="intro-copy" {...reveal}>
              <p>
                A downloadable PDF guide and workbook that helps you uncover contributions you have overlooked, document what you actually did and find language you can confidently use. Through guided questions, worked examples and practical exercises, you will move from “I don’t know what to say” to a clearer account of your experience and why it matters. The approach reflects <strong>The Irreplaceable Advantage™</strong>, helping you recognise how your knowledge, perspective and experience translate into useful contributions.
              </p>
            </motion.div>

            <div className="outcomes">
              <div className="outcome-photo">
                <div className="photo-frame">
                  <img
                    src="/toolkit/process.webp"
                    alt="Hands organising notes into a clearer record of contribution"
                    width={1400}
                    height={800}
                    loading="lazy"
                  />
                </div>
                <span className="outcome-caption">FROM EXPERIENCE TO EVIDENCE.</span>
              </div>

              <ul className="feature-list">
                {OUTCOMES.map((outcome) => (
                  <motion.li key={outcome.title} {...reveal}>
                    <span className="check-badge" aria-hidden="true">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <div>
                      <strong>{outcome.title}</strong>
                      {outcome.body}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div className="intro-end" {...reveal}>
              <p>
                You do not need a senior title, a dramatic success story or a perfectly documented career to begin. Start with one real situation and work through the questions.
              </p>
              <div className="purchase">
                <button type="button" className="cta" data-checkout="" onClick={handleCheckout}>
                  <span>Preorder the Guide + Workbook + 5 Bonuses for ₦9,900</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                </button>
                <p className="purchase-meta">
                  <span>
                    Access from <strong>5 December 2026</strong>
                  </span>
                  <span className="meta-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>Digital PDF package</span>
                  <span className="meta-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>30 day action guarantee</span>
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* COMPLETE COLLECTION SECTION */}
        <section className="package wrap" id="package">
          <motion.div className="package-heading" {...reveal}>
            <div>
              <p className="eyebrow">THE COMPLETE COLLECTION</p>
              <h2>
                Your complete
                <br />
                <em>PDF package.</em>
              </h2>
            </div>
            <p>
              One practical guide and workbook.
              <br />
              Five supporting resources.
              <br />
              Everything included in one payment.
            </p>
          </motion.div>

          {/* Flagship Guide + Workbook Card */}
          <motion.article className="flagship-card" {...reveal}>
            <div className="folio-thumb navy" aria-hidden="true">
              <div className="folio-thumb-head">
                <span>GUIDE + WORKBOOK</span>
                <span>00</span>
              </div>
              <div className="folio-thumb-title">
                Make Your Work <em>Impossible</em> to Ignore
              </div>
              <div className="folio-thumb-foot">NAOMI OSEMEDUA</div>
            </div>

            <div className="flagship-body">
              <div className="flagship-meta">
                <span className="item-kicker">Main guide and workbook</span>
                <span className="included-pill">Included</span>
              </div>
              <h3>Make Your Work Impossible to Ignore</h3>
              <p>
                Work through teaching, discovery exercises, contribution records, evidence prompts and communication practice.
              </p>
            </div>
          </motion.article>

          {/* 5 Bonus PDFs Collector's Grid */}
          <div className="bonus-grid">
            {BONUS_ITEMS.map((bonus) => (
              <motion.article
                key={bonus.number}
                className={`bonus-card${bonus.wide ? ' bonus-card-wide' : ''}`}
                {...reveal}
              >
                <div className={`folio-thumb ${bonus.theme}`} aria-hidden="true">
                  <div className="folio-thumb-head">
                    <span>BONUS PDF</span>
                    <span>{bonus.number}</span>
                  </div>
                  <div className="folio-thumb-title">{bonus.title}</div>
                  <div className="folio-thumb-foot">NAOMI OSEMEDUA</div>
                </div>

                <div>
                  <div className="bonus-card-top">
                    <span className="item-kicker">Bonus PDF · {bonus.number}</span>
                    <span className="included-pill">Included</span>
                  </div>
                  <h3>{bonus.title}</h3>
                  <p>{bonus.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div className="package-price" {...reveal}>
            <div className="package-price-label">
              <small>ONE COMPLETE PAYMENT · NO SUBSCRIPTION</small>
              <span>Your Black Friday preorder price</span>
            </div>
            <strong>₦9,900</strong>
          </motion.div>

          <motion.div className="package-notes" {...reveal}>
            <p>
              One payment for the complete PDF package. The guide provides the core teaching and exercises; the bonuses give you additional examples, prompts and ways to practise.
            </p>
            <p>
              An employee preparing to explain their contribution. A job seeker identifying relevant experience. A returner rebuilding their professional introduction. A business owner translating responsibilities into capabilities. A nonprofit founder explaining activities and supported outcomes.
            </p>
            <p>
              The common starting point is the same:{' '}
              <strong>what did you contribute, what supports it and why does it matter?</strong>
            </p>
          </motion.div>
        </section>

        {/* URGENCY CALLOUT */}
        <section className="urgency">
          <motion.div className="wrap urgency-inner" {...reveal}>
            <p>
              <strong>
                Before another opportunity asks you to explain your value, give yourself the words and evidence to do it.
              </strong>
            </p>
          </motion.div>
        </section>

        {/* FINAL OFFER SECTION */}
        <section className="final-offer" id="preorder">
          <div className="wrap final-inner">
            <motion.div {...reveal}>
              <p className="eyebrow">MAKE YOUR NEXT CONVERSATION COUNT</p>
              <h2>
                Your experience deserves
                <br />
                <em>a clearer account.</em>
              </h2>
              <p>
                You may have spent years doing the work without creating a record you can return to. Begin putting that experience into words you understand, can support and can use.
              </p>
              <div className="final-product">
                Make Your Work Impossible to Ignore
                <span>By Naomi Osemedua</span>
              </div>
            </motion.div>

            <motion.div className="order-panel" {...reveal}>
              <p className="eyebrow">BLACK FRIDAY PREORDER</p>
              <div className="price">₦9,900</div>
              <p>
                PDF guide and workbook
                <br />+ all 5 bonus PDFs
              </p>
              <button type="button" data-checkout="" className="cta light" onClick={handleCheckout}>
                <span>Preorder My Complete PDF Package</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              </button>
              <p className="delivery">
                Order confirmation after payment
                <br />
                <strong>Access from 5 December 2026</strong>
              </p>
              <p className="preorder-note">
                This is a preorder for a digital resource currently being completed. Videos and personal coaching are not included in this package.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 30-DAY ACTION GUARANTEE */}
        <div className="guarantee-band" id="guarantee">
          <section className="guarantee wrap">
            <div className="guarantee-heading">
              <div className="guarantee-seal" aria-hidden="true">
                <ShieldCheck className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h2>
                Your 30 day{' '}
                <br />
                action guarantee.
              </h2>
            </div>
            <div>
              <p>
                Use the guide for 30 days from delivery, complete the exercises, keep dated contribution entries and practise explaining your examples. If you still cannot document three contributions and explain one clearly, request a refund review with proof of purchase, completed worksheets, dated entries and brief practice notes showing where you remain stuck; we will refund your purchase when those conditions are met. Share redacted summaries rather than confidential files, and contact{' '}
                <strong>
                  <a href="mailto:hello@thecentrestagehq.com">hello@thecentrestagehq.com</a>
                </strong>
                ; this guarantee concerns documentation and communication outcomes rather than employment or promotion decisions, and your statutory consumer rights remain unaffected.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer wrap">
        <a
          className="brand-logo-link brand-logo-footer"
          href="/"
          onClick={handleWordmarkClick}
          aria-label="The CentreStage Company home"
        >
          <img
            src={logoImg}
            alt="The CentreStage Company"
            className="brand-logo-img"
          />
        </a>
        <span>A practical expression of The Irreplaceable Advantage™</span>
        <a href="mailto:hello@thecentrestagehq.com">Contact us</a>
      </footer>

      <aside
        className={`sticky-purchase${showStickyBar ? ' is-visible' : ''}`}
        aria-label="Preorder package"
        aria-hidden={!showStickyBar}
      >
        <div className="sticky-inner">
          <div>
            <b>Make Your Work Impossible to Ignore</b>
            <span>Access from 5 December 2026</span>
          </div>
          <strong>₦9,900</strong>
          <button
            type="button"
            className="cta"
            data-checkout=""
            tabIndex={showStickyBar ? 0 : -1}
            onClick={handleCheckout}
          >
            Preorder Now
          </button>
        </div>
      </aside>

      <dialog
        id="checkout-dialog"
        ref={dialogRef}
        aria-labelledby="checkout-title"
        onClick={handleDialogBackdropClick}
      >
        <button
          type="button"
          className="dialog-close"
          aria-label="Close checkout information"
          onClick={handleCloseDialog}
        >
          ×
        </button>
        <p className="eyebrow">PREORDER PREVIEW</p>
        <h2 id="checkout-title">The toolkit is taking shape.</h2>
        <p>
          This page is a design preview. Checkout has not been connected yet, so no payment will be taken here.
        </p>
        <p>The complete PDF package is ₦9,900, with access from 5 December 2026.</p>
        <a href="mailto:hello@thecentrestagehq.com">Contact CentreStage about the preorder</a>
        <button type="button" className="cta dialog-dismiss" onClick={handleCloseDialog}>
          Continue exploring
        </button>
      </dialog>
    </div>
  );
};
