import { CicloMark } from './ui'
import { NAV_ITEMS } from './Nav'
import { useTranslation } from '../context/TranslationContext'
import { XMAS, Deco } from './xmas'

export default function Footer({ onGo }) {
  const { t } = useTranslation()

  return (
    <footer className="footer-root">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <CicloMark size={28} />
              <span style={{ fontSize: 18, fontWeight: 600 }}>Ciclo<span style={{ color: 'var(--primary)' }}>IT</span></span>
            </div>
            <p className="muted" style={{ maxWidth: '32ch', fontSize: 14 }}>
              {t('footer.tagline')}
            </p>
            {XMAS && <p className="mono xm-greet"><Deco kind="bell" className="xm-ico" sw={3.5} />{t('footer.xmas')}</p>}
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              <a className="footer-social" href="https://www.linkedin.com/company/ciclo-it" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a className="footer-social" href="https://www.instagram.com/ciclo_it/" target="_blank" rel="noopener" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a className="footer-social" href="https://wa.me/5493584314857" target="_blank" rel="noopener" aria-label="WhatsApp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <div className="footer-h">{t('footer.nav')}</div>
            <ul className="footer-list">
              {NAV_ITEMS.map(it => (
                <li key={it.id}><button onClick={() => onGo(it.id)}>{t(it.label)}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-h">{t('footer.services')}</div>
            <ul className="footer-list">
              <li><button onClick={() => onGo('planes')}>{t('footer.svc.planes')}</button></li>
              <li><button onClick={() => onGo('servicios')}>{t('footer.svc.desarrollo')}</button></li>
              <li><button onClick={() => onGo('servicios')}>{t('footer.svc.ciber')}</button></li>
              <li><button onClick={() => onGo('instalacion-starlink')}>{t('footer.svc.starlink')}</button></li>
              <li><button onClick={() => onGo('lorawan')}>{t('footer.svc.lorawan')}</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-h">{t('footer.contact')}</div>
            <ul className="footer-list">
              <li><a href="mailto:info@cicloit.com">info@cicloit.com</a></li>
              <li><a href="https://wa.me/5493584314857" target="_blank" rel="noopener">+54 9 358 431 4857</a></li>
              <li className="muted" style={{ fontSize: 13, paddingTop: 8 }}>Río Cuarto, Córdoba, Argentina</li>
              <li className="muted" style={{ fontSize: 13 }}>{t('footer.hours')}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="mono" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{t('footer.copyright')}</div>
          <div style={{ display: 'flex', gap: 20 }}>
            <button className="mono footer-legal-link" onClick={() => onGo('privacidad')}>{t('footer.legal.privacidad')}</button>
            <button className="mono footer-legal-link" onClick={() => onGo('terminos')}>{t('footer.legal.terminos')}</button>
          </div>
          <div className="mono" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{t('footer.credit')}</div>
        </div>
      </div>

      <style>{`
        .footer-root{ border-top: 1px solid var(--border); margin-top: 80px; padding: 64px 0 28px; background: var(--bg); }
        .footer-grid{ display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 48px; }
        .footer-h{ font-family: 'Geist Mono', monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 18px; }
        .footer-list{ list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; font-size: 14px; }
        .footer-list button, .footer-list a{ appearance: none; background: transparent; border: 0; padding: 0; color: var(--text); font: inherit; text-align: left; }
        .footer-list button:hover, .footer-list a:hover{ color: var(--primary); }
        .footer-social{
          width: 36px; height: 36px; border-radius: var(--radius-md);
          border: 1px solid var(--border-strong); display: inline-flex; align-items: center; justify-content: center;
          font-family: 'Geist Mono', monospace; font-size: 11px; color: var(--text-muted); text-transform: lowercase;
          transition: border-color .15s ease, color .15s ease, background-color .15s ease;
        }
        .footer-social:hover{ border-color: var(--primary); color: var(--primary); background: var(--primary-soft); }
        .footer-bottom{ margin-top: 56px; padding-top: 24px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
        .footer-legal-link{ appearance: none; background: transparent; border: 0; padding: 0; font-size: 12px; color: var(--text-faint); }
        .footer-legal-link:hover{ color: var(--primary); }
        @media (max-width: 900px){ .footer-grid{ grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px){ .footer-grid{ grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  )
}
