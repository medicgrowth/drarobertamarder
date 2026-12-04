'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Menu, MessageCircle, ShieldCheck, Sparkles, X } from 'lucide-react'

const whatsappUrl = 'https://wa.me/5521999978163'
const address = 'Av. Érico Veríssimo, 700 — Jardim Oceânico, Barra da Tijuca, Rio de Janeiro - RJ'
const mapUrl = 'https://maps.google.com/?q=Av.+%C3%89rico+Ver%C3%ADssimo,+700,+Barra+da+Tijuca,+Rio+de+Janeiro'

const assets = {
  clinic: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto-a-clinica-tx7KdXtYGVcCvyiaW4upClq8By2pi9.jpg',
  logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_goa-UlwY8g1fWUWbJyGeDpejjVM4idPa9V.png',
  doctor: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/perfil-dra-daniela-fundo-vazado-BWgPqf5DQIfFNCuMNzbe2zhrACyXyc.png',
}

const treatments = [
  {
    number: '01',
    title: 'Rejuvenescimento Facial & Bioestimuladores',
    tag: 'COLÁGENO · FIRMEZA',
    copy: 'Protocolos personalizados para estimular o colágeno, recuperar a firmeza e valorizar a harmonia facial com naturalidade.',
  },
  {
    number: '02',
    title: 'Tecnologias & Lasers Dermatológicos',
    tag: 'PELE · TECNOLOGIA',
    copy: 'Tratamentos avançados para melasma, manchas, textura, poros e qualidade da pele, definidos após avaliação individual.',
  },
  {
    number: '03',
    title: 'Dermatologia Clínica & Preventiva',
    tag: 'SAÚDE DA PELE',
    copy: 'Acompanhamento médico individualizado com foco na saúde integral e na beleza da pele em todas as fases da vida.',
  },
  {
    number: '04',
    title: 'Protocolos Corporais & Capilares',
    tag: 'CORPO · CABELOS',
    copy: 'Protocolos médicos modernos para contorno corporal, flacidez e cuidado da saúde capilar.',
  },
]

const focusAreas = [
  'Rejuvenescimento facial',
  'Bioestimuladores de colágeno',
  'Lasers dermatológicos',
  'Melasma e manchas',
  'Saúde e qualidade da pele',
  'Dermatologia preventiva',
  'Protocolos corporais',
  'Saúde capilar',
]

export default function ClinicGoaLanding() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeTreatment, setActiveTreatment] = useState<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen || activeTreatment !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen, activeTreatment])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        setActiveTreatment(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const navigation = [
    ['INÍCIO', '#inicio'],
    ['A DRA. GABRIELLA', '#medica'],
    ['TRATAMENTOS', '#tratamentos'],
    ['A CLÍNICA', '#clinica'],
    ['LOCALIZAÇÃO E CONTATO', '#contato'],
  ]

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <a href="#inicio" aria-label="Clínica GOA — início" className="brand-link">
          <img src={assets.logo} alt="GOA Dermatologia" className="brand-logo" />
        </a>
        <div className="header-actions">
          <a className="header-booking" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar consulta <ArrowUpRight aria-hidden="true" /></a>
          <button className="menu-trigger" type="button" onClick={() => setDrawerOpen(true)} aria-label="Abrir menu">
            <Menu size={18} strokeWidth={1.5} /><span>MENU</span>
          </button>
        </div>
      </header>

      <section id="inicio" className="hero-section goa-hero">
        <div className="hero-grain" aria-hidden="true" />
        <img className="hero-doctor" src={assets.doctor} alt="Dra. Gabriella Vasconcellos, médica dermatologista da Clínica GOA" fetchPriority="high" />
        <div className="hero-topline">
          <p>CLÍNICA GOA | DERMATOLOGIA NA PENÍNSULA · 13 ANOS</p>
          <p>BARRA DA TIJUCA · RIO DE JANEIRO</p>
        </div>
        <div className="hero-copy goa-hero-copy">
          <p className="hero-kicker">DERMATOLOGIA & ESTÉTICA AVANÇADA</p>
          <h1 className="hero-title goa-hero-title" aria-label="Tratamentos com foco na beleza e saúde da pele do paciente!"><span>Tratamentos com foco</span><span>na beleza e saúde da pele</span><span className="hero-title-italic">do paciente!</span></h1>
          <p className="hero-subtitle goa-hero-subtitle">Tratamentos com foco na beleza e saúde da pele do paciente. Sob direção médica da Dra. Gabriella Vasconcellos (CRM-RJ 52.78467-2), referência em rejuvenescimento há mais de 20 anos na Barra da Tijuca.</p>
          <div className="hero-cta">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-sage">Agendar consulta <ArrowUpRight aria-hidden="true" /></a>
            <a href="#tratamentos" className="button button-glass">Conhecer tratamentos <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <span className="hero-side-note">JARDIM OCEÂNICO <span>·</span> RIO DE JANEIRO</span>
        <a className="hero-index" href="#medica" aria-label="Saiba mais sobre a direção médica">CRM-RJ 52.78467-2</a>
      </section>

      <div id="enfoque" className="marquee" aria-label="Áreas de cuidado dermatológico">
        <div className="marquee-track">{[...focusAreas, ...focusAreas, ...focusAreas].map((item, index) => <span key={`${item}-${index}`}>{item}<i aria-hidden="true">✦</i></span>)}</div>
      </div>

      <section id="medica" className="about-section section-pad">
        <div className="about-layout goa-about-layout">
          <motion.div className="about-image-wrap" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
            <div className="portrait-frame goa-portrait-frame"><img src={assets.doctor} alt="Dra. Gabriella Vasconcellos, diretora médica da Clínica GOA" /></div>
            <span className="portrait-caption">DRA. GABRIELLA VASCONCELLOS <span>·</span> DIREÇÃO MÉDICA</span>
            <span className="portrait-number">CRM-RJ 52.78467-2</span>
          </motion.div>
          <motion.div className="about-copy" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, delay: .12 }}>
            <p className="eyebrow">DIREÇÃO MÉDICA · DERMATOLOGIA</p>
            <h2>Ciência, experiência e cuidado com a sua pele.</h2>
            <p className="body-copy">A Clínica GOA une dermatologia e estética avançada em um cuidado atento à saúde e à beleza da pele. Sob direção médica da Dra. Gabriella Vasconcellos, cada plano começa com escuta e avaliação individual, respeitando as necessidades de cada paciente.</p>
            <div className="authority-list">
              <div className="authority-item"><span className="authority-icon"><ShieldCheck /></span><div><h3>Direção médica especializada</h3><p>Dra. Gabriella Vasconcellos · CRM-RJ 52.78467-2.</p></div><span className="authority-count">01</span></div>
              <div className="authority-item"><span className="authority-icon"><Sparkles /></span><div><h3>Mais de 20 anos de referência em rejuvenescimento</h3><p>Experiência médica na Barra da Tijuca.</p></div><span className="authority-count">02</span></div>
              <div className="authority-item"><span className="authority-icon"><MessageCircle /></span><div><h3>Cuidado individualizado</h3><p>Condutas personalizadas para a saúde e a beleza da pele.</p></div><span className="authority-count">03</span></div>
            </div>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Fale com a equipe GOA <ArrowRight aria-hidden="true" /></a>
          </motion.div>
        </div>
        <p className="manifesto">“Cuidar da pele é cuidar de <em>você.</em>”</p>
      </section>

      <section id="tratamentos" className="treatments-section section-pad">
        <div className="section-heading"><div><p className="eyebrow">CUIDADO DERMATOLÓGICO COMPLETO</p><h2>Tratamentos com propósito.</h2></div><p className="section-intro">Uma avaliação médica individual orienta a escolha dos cuidados mais adequados para a sua pele.</p></div>
        <div className="treatment-grid goa-treatment-grid">
          {treatments.map((treatment, index) => <motion.article className="treatment-card" key={treatment.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: index * .06 }}>
            <div className="treatment-card-top"><span>{treatment.number} / 04</span><span>{treatment.tag}</span></div>
            <div className="treatment-symbol" aria-hidden="true">{index === 0 ? '◌' : index === 1 ? '✳' : index === 2 ? '⌁' : '⊹'}</div>
            <h3>{treatment.title}</h3><p>{treatment.copy}</p>
            <button className="card-link" type="button" onClick={() => setActiveTreatment(index)}>Conhecer o tratamento <span aria-hidden="true">+</span></button>
          </motion.article>)}
        </div>
        <div className="treatment-footnote"><span>Seu cuidado começa com uma conversa.</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar avaliação <ArrowUpRight aria-hidden="true" /></a></div>
      </section>

      <section id="clinica" className="clinic-section section-pad">
        <div className="clinic-story">
          <motion.div className="clinic-image-wrap" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7 }}>
            <img src={assets.clinic} alt="Fachada da Clínica GOA com arquitetura contemporânea, jardim e acesso acolhedor" loading="lazy" />
            <span>CLÍNICA GOA · BARRA DA TIJUCA</span>
          </motion.div>
          <div className="clinic-copy">
            <p className="eyebrow">UM ESPAÇO PARA CUIDAR DE VOCÊ</p>
            <h2>Tecnologia e cuidado para a saúde da sua pele.</h2>
            <p className="body-copy">Um ambiente acolhedor para cuidar da saúde da pele, com dermatologia e estética avançada em um só lugar. Estamos na Av. Érico Veríssimo, no Jardim Oceânico, Barra da Tijuca.</p>
            <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Ver localização no mapa <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section id="contato" className="contact-section section-pad">
        <div className="contact-heading"><p className="eyebrow">SEU PRÓXIMO PASSO</p><h2>Vamos conversar sobre a sua pele?</h2><p>Entre em contato com a equipe da Clínica GOA para solicitar uma avaliação.</p></div>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="detail-row"><span>CLÍNICA</span><strong>GOA · Dermatologia & Estética Avançada<br /><small>Direção médica: Dra. Gabriella Vasconcellos</small></strong></div>
            <div className="detail-row"><span>ENDEREÇO</span><strong>{address}<small>Jardim Oceânico · Barra da Tijuca</small></strong></div>
            <div className="detail-row"><span>AGENDAMENTO</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Falar pelo WhatsApp <ArrowUpRight aria-hidden="true" /></a></div>
            <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" />Abrir endereço no mapa<ArrowUpRight aria-hidden="true" /></a>
          </div>
          <aside className="whatsapp-cta-card" aria-label="Agendamento pelo WhatsApp">
            <div className="whatsapp-cta-topline"><span>CONTATO DIRETO</span><span className="whatsapp-cta-status"><span className="whatsapp-status-dot" aria-hidden="true" />CLÍNICA GOA</span></div>
            <p>Fale com a equipe GOA pelo WhatsApp para encontrar o cuidado mais adequado para a sua pele.</p>
            <a className="button button-sage whatsapp-cta-button" href={whatsappUrl} target="_blank" rel="noreferrer">Conversar pelo WhatsApp <ArrowUpRight aria-hidden="true" /></a>
            <span className="whatsapp-cta-phone">(21) 99997-8163</span>
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand"><img src={assets.logo} alt="GOA Dermatologia" /><p>Clínica GOA | Dermatologia na Península · 13 anos</p></div><div className="footer-contact"><a href={mapUrl} target="_blank" rel="noreferrer">Av. Érico Veríssimo, 700 <ArrowUpRight aria-hidden="true" /></a><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp · (21) 99997-8163</a><a href="#contato">Jardim Oceânico · Barra da Tijuca</a></div><div className="footer-social"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Fale com a Clínica GOA <ArrowUpRight aria-hidden="true" /></a><a href="#medica">Dra. Gabriella Vasconcellos · CRM-RJ 52.78467-2</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Clínica GOA · Dermatologia & Estética Avançada</span><span>RIO DE JANEIRO <i aria-hidden="true">✦</i> CUIDADO COM A PELE</span></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Agendar consulta com a Clínica GOA pelo WhatsApp"><MessageCircle aria-hidden="true" /><span>Fale no WhatsApp</span></a>

      <AnimatePresence>{drawerOpen && <><motion.button className="drawer-backdrop" aria-label="Fechar menu" onClick={() => setDrawerOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="nav-drawer" role="dialog" aria-modal="true" aria-label="Navegação principal" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}><div className="drawer-top"><img src={assets.logo} alt="GOA Dermatologia" /><button type="button" onClick={() => setDrawerOpen(false)} aria-label="Fechar"><X /></button></div><p className="eyebrow">CLÍNICA GOA · BARRA DA TIJUCA</p><nav>{navigation.map(([label, href], index) => <a href={href} key={href} onClick={() => setDrawerOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" /></a>)}</nav><div className="drawer-bottom"><p><MapPin aria-hidden="true" /> Av. Érico Veríssimo, 700<br /><span>Jardim Oceânico · Rio de Janeiro</span></p><a className="button button-sage" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <ArrowUpRight aria-hidden="true" /></a></div></motion.aside></>}</AnimatePresence>

      <AnimatePresence>{activeTreatment !== null && <><motion.button className="modal-backdrop" aria-label="Fechar detalhes do tratamento" onClick={() => setActiveTreatment(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.div className="treatment-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }}><div className="modal-top"><span>TRATAMENTO · {treatments[activeTreatment].number}</span><button type="button" onClick={() => setActiveTreatment(null)} aria-label="Fechar"><X /></button></div><span className="modal-tag">{treatments[activeTreatment].tag}</span><h2 id="modal-title">{treatments[activeTreatment].title}</h2><p>{treatments[activeTreatment].copy}</p><p className="modal-caveat">A indicação e o plano de tratamento são definidos após avaliação médica individual.</p><a className="button button-sage" href={`${whatsappUrl}?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre ${treatments[activeTreatment].title}.`)}`} target="_blank" rel="noreferrer" onClick={() => setActiveTreatment(null)}>Falar sobre este tratamento <ArrowUpRight aria-hidden="true" /></a></motion.div></>}</AnimatePresence>
    </main>
  )
}
