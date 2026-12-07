import { Reveal } from '../components/ui'
import { useTranslation } from '../context/TranslationContext'
import { WA, waLink } from '../lib/whatsapp'
import { XMAS, Hat, Tree, Gift, Deco } from '../components/xmas'

const MAPS_SEARCH = 'https://www.google.com/maps/search/?api=1&query=Arturo+M.+Bas+1227,+R%C3%ADo+Cuarto,+C%C3%B3rdoba'
const MAPS_DIR = 'https://www.google.com/maps/dir/?api=1&destination=Arturo+M.+Bas+1227,+R%C3%ADo+Cuarto,+C%C3%B3rdoba'

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  name: 'CicloIT',
  description: 'Soporte tecnológico, desarrollo de software, instalación Starlink y redes LoRaWAN en Río Cuarto, Córdoba, Argentina.',
  url: 'https://cicloit.com',
  telephone: '+5493584314857',
  email: 'info@cicloit.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Río Cuarto',
    addressRegion: 'Córdoba',
    addressCountry: 'AR',
  },
  areaServed: { '@type': 'State', name: 'Córdoba, Argentina' },
  foundingDate: '2018',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 12 },
  serviceType: [
    'Soporte tecnológico',
    'Desarrollo de software',
    'Instalación Starlink',
    'Redes LoRaWAN',
    'Ciberseguridad',
    'Capacitación TI',
  ],
  sameAs: [
    'https://www.linkedin.com/company/ciclo-it',
    'https://www.instagram.com/ciclo_it/',
  ],
}

const Svg = ({ size = 18, sw = 2, children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="square" aria-hidden="true" {...rest}>{children}</svg>
)
const ArrowRight = ({ size }) => <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
const ArrowUpRight = ({ size }) => <Svg size={size}><path d="M7 17L17 7M8 7h9v9" /></Svg>
const Check = () => <Svg size={16} sw={2.5} stroke="var(--primary)" style={{ flex: 'none' }}><path d="M20 6 9 17l-5-5" /></Svg>

const ICON_WRENCH = <Svg size={28} sw={1.75}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></Svg>
const ICON_MONITOR = <Svg size={28} sw={1.75}><rect x="2" y="3" width="20" height="14" /><path d="M8 21h8M12 17v4" /></Svg>
const ICON_GAMEPAD = <Svg size={28} sw={1.75}><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01" /><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59L2 15a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 15h4.34a2 2 0 0 1 1.42.59L17 17c.5.5 1 1 2 1a3 3 0 0 0 3-3l-.7-6.41A4 4 0 0 0 17.32 5z" /></Svg>

export default function Home({ onGo }) {
  const { t } = useTranslation()
  const heroBefore = t('home.hero.title.before')

  const services = [
    { n: '01', icon: ICON_WRENCH, title: t('home.svc.01.title'), desc: t('home.svc.01.desc'), tags: [t('home.svc.01.t1'), t('home.svc.01.t2'), t('home.svc.01.t3')] },
    { n: '02', icon: ICON_MONITOR, title: t('home.svc.02.title'), desc: t('home.svc.02.desc'), tags: ['Next.js', 'Astro', 'WordPress'] },
    { n: '03', icon: ICON_GAMEPAD, title: t('home.svc.03.title'), desc: t('home.svc.03.desc'), tags: [t('home.svc.03.t1'), t('home.svc.03.t2'), t('home.svc.03.t3')] },
  ]

  const plans = ['start', 'pro', 'max'].map(id => ({
    id,
    name: `CICLO ${id[0].toUpperCase()}${id.slice(1)}`,
    tier: t(`home.plan.${id}.tier`),
    tag: t(`home.plan.${id}.tag`),
    desc: t(`home.plan.${id}.desc`),
    for: t(`home.plan.${id}.for`),
    features: [1, 2, 3].map(i => t(`home.plan.${id}.f${i}`)),
    featured: id === 'pro',
  }))

  const loraItems = ['01', '02', '03'].map(k => ({
    k: `/${k}`, title: t(`home.lora.${k}.title`), desc: t(`home.lora.${k}.desc`),
  }))

  const testimonials = [
    { q: 'CICLO IT nos brinda un servicio integral de mantenimiento tecnológico, con monitoreo continuo, soporte técnico, mantenimiento preventivo y asistencia ante cualquier eventualidad. Su acompañamiento nos ayuda a mantener nuestros sistemas operativos y seguros día a día.', a: '', r: 'Indelma', plan: 'CICLO Max' },
    { q: 'Nos instalaron Starlink y quedó todo funcionando excelente, sin caídas.', a: 'Horacio Pinasco', r: 'Country San Esteban', plan: 'Starlink' },
    { q: 'Espectacular todo, la pantalla y el juego. Ningún problema y salió todo muy lindo, muchas gracias por todo.', a: 'Soledad Viale', r: 'Agronomy Tech', plan: t('home.test.tag.game') },
  ]

  return (
    <main className="page">
      <title>CicloIT — Soporte IT, Software y Conectividad en Río Cuarto</title>
      <meta name="description" content="Soporte tecnológico, desarrollo de software, instalación Starlink y redes LoRaWAN en Río Cuarto, Argentina. 8 años, 80+ clientes, respuesta en menos de 2 horas." />
      <meta property="og:title" content="CicloIT — Soporte IT, Software y Conectividad en Río Cuarto" />
      <meta property="og:description" content="Soporte tecnológico, desarrollo de software, instalación Starlink y redes LoRaWAN en Río Cuarto, Argentina." />
      <meta property="og:url" content="https://cicloit.com/" />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://cicloit.com/" />
      <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>

      {/* HERO */}
      <section className="section hero" style={{ paddingTop: 'calc(var(--pad-section) * .7)', overflow: 'hidden' }}>
        <div className="hero-glow" aria-hidden="true" />
        {XMAS && (
          <div className="xm-deco xm-scene" aria-hidden="true">
            <Tree />
            <Gift className="xm-gift-a" />
            <Gift className="xm-gift-b" />
            <Gift className="xm-gift-c" />
            <Gift className="xm-gift-d" />
            <Gift className="xm-gift-e" />
          </div>
        )}
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div className="badge"><span className="dot" />{t(XMAS ? 'home.badge.xmas' : 'home.badge')}</div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="h-display" style={{ marginTop: 24, maxWidth: '14ch' }}>
              {XMAS ? <><span className="xm-hat-host">{heroBefore[0]}<Hat /></span>{heroBefore.slice(1)}</> : heroBefore}<span style={{ color: 'var(--primary)' }}>{t('home.hero.title.highlight')}</span><br/>{t('home.hero.title.after')}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="lede" style={{ marginTop: 28 }}>
              {t('home.hero.lede')}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div style={{ display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-arrow" onClick={() => onGo('servicios')}>{t('home.hero.cta2')}</button>
            </div>
          </Reveal>
        </div>
        <style>{`
          .hero-glow{ position: absolute; top: -180px; left: -80px; width: 700px; height: 700px; border-radius: 50%; pointer-events: none; z-index: 0; }
          .dir-sharp .hero-glow{ background: radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent) 0%, transparent 62%); filter: blur(90px); }
          .dir-soft .hero-glow{ background: radial-gradient(circle, color-mix(in srgb, var(--primary) 7%, transparent) 0%, transparent 65%); filter: blur(80px); }        `}</style>
      </section>

      <div className="hm">
        <div className="hm-frame">

          {/* SERVICIOS */}
          <section id="servicios" className="hm-sec">
            <div className="hm-head xm-host">
              {XMAS && <Gift className="xm-deco xm-deco-mid" />}
              <Deco kind="star" className="xm-deco xm-deco-mid2" />
              <div className="hm-head-txt">
                <div className="hm-eyebrow">{t('home.svc.eyebrow')}</div>
                <h2 className="hm-h2" style={{ maxWidth: '18ch' }}>{t('home.svc.title')}</h2>
              </div>
              <button className="hm-link" onClick={() => onGo('servicios')}>{t('home.svc.cta')} <ArrowRight size={16} /></button>
            </div>
            <div className="hm-grid hm-grid-280">
              {services.map(s => (
                <button key={s.n} className="hm-svc" onClick={() => onGo('servicios')}>
                  <div className="hm-svc-top">
                    {s.icon}
                    <span className="hm-mono">/{s.n}</span>
                  </div>
                  <div className="hm-svc-title">{s.title}</div>
                  <p className="hm-muted">{s.desc}</p>
                  <div className="hm-tags">
                    {s.tags.map(tg => <span key={tg} className="hm-tag">{tg}</span>)}
                  </div>
                </button>
              ))}
            </div>
            <div className="hm-bar">
              <span className="hm-mono hm-upper">{t('home.svc.also')}</span>
              {[1, 2, 3, 4, 5].map(i => <span key={i} className="hm-tx">{t(`home.svc.also.${i}`)}</span>)}
            </div>
          </section>

          {/* PLANES */}
          <section id="planes" className="hm-sec">
            <div className="hm-head xm-host">
              {XMAS && <Gift className="xm-deco xm-deco-head" />}
              <Deco kind="bell" className="xm-deco xm-deco-head2" />
              <div className="hm-head-txt">
                <div className="hm-eyebrow">{t('home.planes.eyebrow')}</div>
                <h2 className="hm-h2" style={{ maxWidth: '16ch' }}>{t('home.planes.title')}</h2>
              </div>
              <p className="hm-muted" style={{ maxWidth: '40ch' }}>{t('home.planes.lede')}</p>
            </div>
            <div className="hm-grid hm-grid-280">
              {plans.map(p => (
                <div key={p.id} className={`hm-plan ${p.featured ? 'is-featured' : ''}`}>
                  <div className="hm-plan-meta hm-mono hm-upper">
                    <span>{p.tier}</span>
                    {p.featured ? <span className="hm-badge">{p.tag}</span> : <span>{p.tag}</span>}
                  </div>
                  <div className="hm-plan-name">{p.name}</div>
                  <p className="hm-muted">{p.desc}</p>
                  <div className="hm-plan-for hm-mono hm-upper">{p.for}</div>
                  <ul className="hm-feats">
                    {p.features.map(f => <li key={f}><Check />{f}</li>)}
                  </ul>
                  <a
                    className={`hm-btn ${p.featured ? 'hm-btn-primary' : 'hm-btn-ghost'}`}
                    style={{ marginTop: 'auto' }}
                    href={waLink(t('home.wa.plan') + p.name)}
                    target="_blank" rel="noopener"
                  >
                    <span>{t('home.planes.btn')}</span><ArrowRight />
                  </a>
                </div>
              ))}
            </div>
            <div className="hm-bar" style={{ justifyContent: 'space-between' }}>
              <span>{t('home.planes.note')}</span>
              <button className="hm-link hm-link-sm" onClick={() => onGo('planes')}>{t('home.planes.cta')}</button>
            </div>
          </section>

          {/* STARLINK */}
          <section id="starlink" className="hm-sec hm-sl">
            <div className="hm-sl-hero">
              <div className="hm-eyebrow" style={{ color: 'var(--primary)' }}>{t('home.starlink.eyebrow')}</div>
              <h2 className="hm-sl-title">{t('home.starlink.title')}</h2>
              <div className="hm-sl-row">
                <p className="hm-lede" style={{ maxWidth: '54ch', color: '#ecf2f0' }}>{t('home.starlink.lede')}</p>
                <div className="hm-actions">
                  <a className="hm-btn hm-btn-sl" style={{ minWidth: 240 }} href={waLink(t('home.wa.starlink'))} target="_blank" rel="noopener">
                    <span>{t('home.starlink.cta1')}</span><ArrowRight />
                  </a>
                  <button className="hm-btn hm-btn-sl-ghost" style={{ minWidth: 200 }} onClick={() => onGo('instalacion-starlink')}>
                    <span>{t('home.starlink.cta2')}</span><ArrowUpRight />
                  </button>
                </div>
              </div>
            </div>
            <div className="hm-sl-grid hm-sl-grid-300">
              {[['A', 'a'], ['B', 'b']].map(([l, k]) => (
                <div key={k} className="hm-sl-cell" style={{ padding: '28px 32px', gap: 10 }}>
                  <div className="hm-sl-opt">
                    <span className="hm-sl-letter hm-mono">{l}</span>
                    <span className="hm-sl-name">{t(`home.starlink.${k}.label`)}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55 }}>{t(`home.starlink.${k}.desc`)}</p>
                </div>
              ))}
            </div>
            <div className="hm-sl-grid hm-sl-grid-200">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="hm-sl-cell">
                  <span className="hm-mono" style={{ fontSize: 12, letterSpacing: '.08em' }}>{t('home.starlink.step')} {i}</span>
                  <span className="hm-cell-title">{t(`home.starlink.s${i}.title`)}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.5 }}>{t(`home.starlink.s${i}.desc`)}</span>
                </div>
              ))}
            </div>
          </section>

          {/* LORAWAN */}
          <section id="lorawan" className="hm-sec hm-boxed hm-split">
            <div className="hm-lr-main">
              <div className="hm-pad hm-stack xm-host">
                <Deco kind="ball" className="xm-deco xm-deco-head" />
                <Deco kind="bow" className="xm-deco xm-deco-head2" />
                <div className="hm-eyebrow">{t('home.lora.eyebrow')}</div>
                <h2 className="hm-h2" style={{ maxWidth: '18ch' }}>{t('home.lora.title')}</h2>
                <p className="hm-muted" style={{ fontSize: 17, maxWidth: '54ch' }}>{t('home.lora.lede')}</p>
                <div className="hm-actions" style={{ gap: 20, alignItems: 'center', marginTop: 8 }}>
                  <button className="hm-btn hm-btn-ghost" style={{ minWidth: 220 }} onClick={() => onGo('lorawan')}>
                    <span>{t('home.lora.cta')}</span><ArrowRight />
                  </button>
                  <button className="hm-link hm-link-hl" onClick={() => onGo('jabali')}>{t('home.lora.case')}</button>
                </div>
              </div>
              <div className="hm-grid hm-grid-180" style={{ marginTop: 'auto' }}>
                {loraItems.map(item => (
                  <div key={item.k} className="hm-cell">
                    <span className="hm-mono hm-hl" style={{ fontSize: 12, letterSpacing: '.08em' }}>{item.k}</span>
                    <span className="hm-cell-title">{item.title}</span>
                    <span className="hm-muted" style={{ fontSize: 14, lineHeight: 1.5 }}>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hm-lr-media">
              <img src="/Sensor4.jpeg" alt={t('home.lora.photoAlt')} loading="lazy" />
              <div className="hm-caption hm-mono hm-upper">{t('home.lora.photo')}</div>
            </div>
          </section>

          {/* TESTIMONIOS */}
          <section className="hm-sec">
            <div className="hm-pad hm-stack xm-host" style={{ gap: 16 }}>
              {XMAS && <Gift className="xm-deco xm-deco-sec" />}
              <Deco kind="bow" className="xm-deco xm-deco-sec2" />
              <div className="hm-eyebrow">{t('home.test.eyebrow')}</div>
              <h2 className="hm-h2" style={{ maxWidth: '20ch' }}>{t('home.test.title')}</h2>
            </div>
            <div className="hm-grid hm-grid-280">
              {testimonials.map((item, i) => (
                <figure key={i} className="hm-quote">
                  <div className="hm-quote-mark">“</div>
                  <blockquote>{item.q}</blockquote>
                  <figcaption>
                    {item.a
                      ? <span className="hm-stack" style={{ gap: 2 }}><span className="hm-q-name">{item.a}</span><span className="hm-muted" style={{ fontSize: 13 }}>{item.r}</span></span>
                      : <span className="hm-q-name">{item.r}</span>}
                    <span className="hm-tag">{item.plan}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* CONTACTO / UBICACIÓN */}
          <section id="contacto" className="hm-sec hm-boxed hm-split">
            <div className="hm-ct-main">
              <div className="hm-pad hm-stack xm-host">
                {XMAS && <Gift className="xm-deco xm-deco-head" />}
                <Deco kind="bell" className="xm-deco xm-deco-head2" />
                <div className="hm-eyebrow">{t('home.cta.eyebrow')}</div>
                <h2 className="hm-h2" style={{ maxWidth: '14ch' }}>{t('home.cta.title')}</h2>
                <p className="hm-muted" style={{ fontSize: 17, maxWidth: '44ch' }}>{t('home.cta.lede')}</p>
              </div>
              <dl className="hm-dl">
                <div><dt>{t('home.cta.address')}</dt><dd><a href={MAPS_SEARCH} target="_blank" rel="noopener">Arturo M. Bas 1227, Río Cuarto, Córdoba</a></dd></div>
                <div><dt>{t('home.cta.hours')}</dt><dd>{t('home.cta.hoursVal')}</dd></div>
                <div><dt>WhatsApp</dt><dd><a href={WA} target="_blank" rel="noopener">+54 9 358 431 4857</a></dd></div>
                <div><dt>Email</dt><dd><a href="mailto:info@cicloit.com">info@cicloit.com</a></dd></div>
              </dl>
              <div className="hm-actions hm-ct-actions">
                <a className="hm-btn hm-btn-primary" style={{ minWidth: 240 }} href={waLink(t('home.wa.consulta'))} target="_blank" rel="noopener">
                  <span>{t('home.cta.btn1')}</span><ArrowRight />
                </a>
                <a className="hm-btn hm-btn-ghost" style={{ minWidth: 200 }} href={MAPS_DIR} target="_blank" rel="noopener">
                  <span>{t('home.cta.btn2')}</span><ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="hm-ct-map">
              <iframe
                title={t('home.cta.mapTitle')}
                src="https://www.google.com/maps?q=Arturo+M.+Bas+1227,+R%C3%ADo+Cuarto,+C%C3%B3rdoba,+Argentina&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

        </div>

        <style>{`
          .hm{
            --hm-rule: rgba(15,22,20,.22); --hm-hl: var(--primary-deep); --hm-onpr: #ffffff;
            --hm-photo: none;
            font-family: 'Archivo', system-ui, sans-serif; color: var(--text);
          }
          .dir-sharp .hm{ --hm-rule: rgba(236,242,240,.18); --hm-hl: var(--primary); --hm-onpr: #0a0d0d; }
          .hm-frame{ max-width: 1360px; margin: 0 auto; padding: 0 32px 96px; display: flex; flex-direction: column; gap: 72px; }
          .hm-sec{ scroll-margin-top: 96px; }
          .hm-boxed{ border: 2px solid var(--hm-rule); }
          .hm-pad{ padding: 80px 32px 56px; }
          .hm-stack{ display: flex; flex-direction: column; gap: 20px; }
          .hm-head{ display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; padding: 80px 32px 56px; }
          .hm-head-txt{ display: flex; flex-direction: column; gap: 16px; }
          .hm-mono{ font-family: 'Geist Mono', ui-monospace, monospace; }
          .hm-upper{ font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; }
          .hm-hl{ color: var(--hm-hl); }
          .hm-tx{ color: var(--text); }
          .hm-eyebrow{ font-family: 'Geist Mono', ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--hm-hl); }
          .hm-h2{ margin: 0; font-family: 'Archivo', system-ui, sans-serif; font-weight: 800; font-size: clamp(34px, 4vw, 56px); line-height: 1; letter-spacing: -.035em; text-wrap: balance; }
          .hm-muted{ margin: 0; font-size: 15px; line-height: 1.55; color: var(--text-muted); text-wrap: pretty; }
          .hm-lede{ margin: 0; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.55; text-wrap: pretty; }
          .hm button{ appearance: none; font: inherit; cursor: pointer; text-align: left; }

          .hm-link{ display: inline-flex; align-items: center; gap: 10px; padding: 0 0 4px; background: none; border: 0; border-bottom: 2px solid currentColor; color: var(--text); font-size: 15px; font-weight: 600; transition: color .15s ease; }
          .hm-link:hover{ color: var(--hm-hl); }
          .hm-link-sm{ font-size: 14px; padding-bottom: 0; }
          .hm-link-hl{ color: var(--hm-hl); }
          .hm-link-hl:hover{ color: var(--primary-deep); }

          .hm-actions{ display: flex; flex-wrap: wrap; gap: 12px; }
          .hm-btn{ display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 14px 18px; border: 2px solid transparent; border-radius: 0; font-size: 15px; font-weight: 600; text-decoration: none; transition: background-color .15s ease, color .15s ease; }
          .hm-btn-primary{ background: var(--primary); border-color: var(--primary); color: var(--hm-onpr); }
          .hm-btn-primary:hover{ background: var(--primary-deep); border-color: var(--primary-deep); color: var(--hm-onpr); }
          .hm-btn-ghost{ background: transparent; border-color: var(--text); color: var(--text); }
          .hm-btn-ghost:hover{ background: var(--bg-tint); color: var(--text); }

          .hm-grid{ display: grid; gap: 2px; background: var(--hm-rule); border-top: 2px solid var(--hm-rule); }
          .hm-grid-280{ grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
          .hm-grid-180{ grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
          .hm-bar{ display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; padding: 18px 32px; border-top: 2px solid var(--hm-rule); font-size: 14px; color: var(--text-muted); }

          .hm-svc{ background: var(--bg); border: 0; padding: 32px; display: flex; flex-direction: column; gap: 16px; min-height: 300px; color: var(--text); transition: background-color .15s ease; }
          .hm-svc:hover{ background: var(--bg-tint); }
          .hm-svc-top{ display: flex; justify-content: space-between; align-items: center; color: var(--hm-hl); }
          .hm-svc-top .hm-mono{ font-size: 12px; letter-spacing: .08em; }
          .hm-svc-title{ font-size: 26px; font-weight: 600; letter-spacing: -.02em; line-height: 1.1; margin-top: 20px; }
          .hm-tags{ display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 8px; }
          .hm-tag{ font-family: 'Geist Mono', ui-monospace, monospace; font-size: 11.5px; padding: 4px 8px; border: 1px solid var(--hm-rule); color: var(--text-muted); white-space: nowrap; }

          .hm-plan{ background: var(--bg); padding: 32px; display: flex; flex-direction: column; gap: 20px; border-top: 6px solid transparent; }
          .hm-plan.is-featured{ background: var(--bg-tint); border-top-color: var(--primary); }
          .hm-plan-meta{ display: flex; justify-content: space-between; align-items: center; color: var(--text-muted); }
          .hm-badge{ padding: 4px 8px; background: var(--primary); color: var(--hm-onpr); font-weight: 500; }
          .hm-plan-name{ font-size: 34px; font-weight: 800; letter-spacing: -.03em; line-height: 1; }
          .hm-plan-for{ letter-spacing: .06em; color: var(--text-muted); padding-top: 16px; border-top: 2px solid var(--hm-rule); }
          .hm-feats{ list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; font-size: 15px; }
          .hm-feats li{ display: flex; gap: 12px; align-items: center; }

          .hm-sl{ background: var(--primary); color: #0a0d0d; }
          .hm-sl-hero{ padding: 96px 32px 64px; display: flex; flex-direction: column; gap: 28px; color: #ecf2f0; background-color: #0a0d0d; background-image: linear-gradient(90deg, rgba(10,13,13,.92) 0%, rgba(10,13,13,.78) 45%, rgba(10,13,13,.35) 100%), url('/InicioStarlink.webp'); background-size: cover; background-position: 70% 92%; }
          .hm-sl-title{ margin: 0; font-family: 'Archivo', system-ui, sans-serif; font-weight: 800; font-size: clamp(44px, 6.4vw, 100px); line-height: .92; letter-spacing: -.045em; max-width: 14ch; text-wrap: balance; color: #ecf2f0; }
          .hm-sl-row{ display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: flex-end; justify-content: space-between; }
          .hm-btn-sl{ padding: 16px 20px; background: var(--primary); border-color: var(--primary); color: #0a0d0d; }
          .hm-btn-sl:hover{ background: #2dd8c7; border-color: #2dd8c7; color: #0a0d0d; }
          .hm-btn-sl-ghost{ background: transparent; border-color: #ecf2f0; color: #ecf2f0; }
          .hm-btn-sl-ghost:hover{ background: rgba(236,242,240,.12); color: #ecf2f0; }
          .hm-sl-grid{ display: grid; gap: 2px; background: #0a0d0d; border-top: 2px solid #0a0d0d; }
          .hm-sl-grid-300{ grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
          .hm-sl-grid-200{ grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
          .hm-sl-cell{ background: var(--primary); padding: 24px 32px 28px; display: flex; flex-direction: column; gap: 8px; }
          .hm-sl-opt{ display: flex; align-items: center; gap: 12px; }
          .hm-sl-letter{ width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; background: #0a0d0d; color: var(--primary); font-size: 12px; flex: none; }
          .hm-sl-name{ font-size: 24px; font-weight: 800; letter-spacing: -.02em; }
          .hm-cell-title{ font-size: 19px; font-weight: 600; }

          .hm-split{ display: flex; flex-wrap: wrap; }
          .hm-lr-main{ flex: 7 1 560px; min-width: 0; display: flex; flex-direction: column; }
          .hm-cell{ background: var(--bg); padding: 24px 32px 28px; display: flex; flex-direction: column; gap: 8px; }
          .hm-lr-media{ flex: 5 1 360px; min-width: 0; min-height: 380px; position: relative; overflow: hidden; border-left: 2px solid var(--hm-rule); background: var(--bg-tint); }
          .hm-lr-media img{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: var(--hm-photo); }
          .hm-caption{ position: absolute; left: 0; bottom: 0; padding: 8px 12px; background: var(--bg); font-size: 11px; color: var(--text-muted); }

          .hm-quote{ margin: 0; background: var(--bg); padding: 32px; display: flex; flex-direction: column; gap: 20px; }
          .hm-quote-mark{ font-size: 64px; font-weight: 800; line-height: .6; color: var(--hm-hl); height: 28px; }
          .hm-quote blockquote{ margin: 0; font-size: 17px; line-height: 1.5; text-wrap: pretty; }
          .hm-quote figcaption{ margin-top: auto; padding-top: 20px; border-top: 2px solid var(--hm-rule); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
          .hm-q-name{ font-weight: 600; font-size: 15px; }

          .hm-ct-main{ flex: 5 1 400px; min-width: 0; display: flex; flex-direction: column; }
          .hm-dl{ margin: 0; border-top: 2px solid var(--hm-rule); }
          .hm-dl > div{ display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 16px; padding: 18px 32px; border-bottom: 2px solid var(--hm-rule); }
          .hm-dl > div:last-child{ border-bottom: 0; }
          .hm-dl dt{ font-family: 'Geist Mono', ui-monospace, monospace; font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--text-muted); padding-top: 3px; }
          .hm-dl dd{ margin: 0; font-size: 16px; }
          .hm-dl a{ color: var(--text); }
          .hm-dl a:hover{ color: var(--hm-hl); }
          .hm-ct-actions{ padding: 24px 32px 40px; border-top: 2px solid var(--hm-rule); margin-top: auto; }
          .hm-ct-actions .hm-btn-primary{ padding: 16px 20px; }
          .hm-ct-map{ flex: 7 1 480px; min-width: 0; min-height: 520px; position: relative; border-left: 2px solid var(--hm-rule); background: var(--bg-tint); }
          .hm-ct-map iframe{ position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }

          @media (max-width: 900px){
            .hm-lr-media, .hm-ct-map{ border-left: 0; border-top: 2px solid var(--hm-rule); }
          }
          @media (max-width: 640px){
            .hm-frame{ padding: 0 16px 64px; gap: 48px; }
            .hm-head, .hm-pad{ padding: 56px 16px 40px; }
            .hm-sl-hero{ padding: 64px 16px 48px; }
            .hm-bar, .hm-dl > div{ padding-left: 16px; padding-right: 16px; }
            .hm-ct-actions{ padding: 24px 16px 32px; }
            .hm-svc, .hm-plan, .hm-quote{ padding: 24px 16px; }
            .hm-cell, .hm-sl-cell{ padding: 20px 16px 24px !important; }
            .hm-dl > div{ grid-template-columns: 96px minmax(0, 1fr); }
            .hm-btn{ min-width: 0 !important; width: 100%; }
            .hm-grid-280, .hm-sl-grid-300{ grid-template-columns: 1fr; }
            .hm-lr-main, .hm-ct-main, .hm-lr-media, .hm-ct-map{ flex-basis: 100%; }
            .hm-ct-map{ min-height: 360px; }
          }
        `}</style>
      </div>
    </main>
  )
}
