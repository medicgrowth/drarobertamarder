'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Menu, MessageCircle, X } from 'lucide-react'

const whatsappNumber = '' // Número de WhatsApp da RM Clinic ainda não informado: usar DDI + DDD + número.
const whatsappUrl = `https://wa.me/${whatsappNumber}`
const address = 'Rua Minas Gerais, 140, Sala 41 — Centro, Erechim - RS'
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Rua+Minas+Gerais+140+Sala+41+Centro+Erechim+RS'
const instagramUrl = 'https://instagram.com/drarobertamarder'

const assets = {
  logoBrown: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-marron-rm-clinic-horizontal-fundo-vazado-v4umRi49HPdWEtGTHpmI4gK14ldJay.png',
  logoWhite: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-white-rm-clinic-horizontal-fundo-vazado-l4TuK1xT7PzhV6zX1kRJVCBGCgdDr3.png',
  doctor: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto-hero-setion-dra-roberta-N7QOZiRpGF5utzHWxlrQoE9U8mmq3D.jpg',
}

const treatments = [
  {
    number: '01',
    title: 'Rejuvenescimento Facial & Bioestimuladores',
    tag: 'COLÁGENO • FIRMEZA',
    copy: 'Protocolos personalizados para estimular o colágeno, recuperar a firmeza e valorizar a harmonia facial com naturalidade.',
  },
  {
    number: '02',
    title: 'Protocolos Faciais & Linha Anna Pegova',
    tag: 'DERMOCOSMÉTICOS • PELE',
    copy: 'Tratamentos avançados de cabine e dermocosméticos franceses para revitalização, viço, textura e saúde da pele.',
  },
  {
    number: '03',
    title: 'Gerenciamento do Envelhecimento',
    tag: 'PREVENÇÃO • NATURALIDADE',
    copy: 'Planejamento preventivo contínuo com foco em resultados elegantes, sutis e duradouros em todas as fases da vida.',
  },
  {
    number: '04',
    title: 'Estética Corporal Avançada',
    tag: 'CONTORNO • CUIDADO',
    copy: 'Protocolos modernos para contorno corporal, flacidez e qualidade da pele, definidos após avaliação individual.',
  },
]

const focusAreas = [
  'Rejuvenescimento facial',
  'Bioestimuladores de colágeno',
  'Harmonização com naturalidade',
  'Protocolos Anna Pegova',
  'Estética corporal avançada',
]

const authorityItems = [
  {
    number: '01',
    title: 'Direção especializada',
    copy: 'Dra. Roberta Marder • Estética Avançada.',
  },
  {
    number: '02',
    title: '10 anos de trajetória',
    copy: 'Uma década promovendo autoestima e naturalidade em Erechim.',
  },
  {
    number: '03',
    title: 'Experiência RM & Acolhimento',
    copy: 'Atendimento exclusivo com o tradicional Café RM e cuidado individual.',
  },
]

export default function RmClinicLanding() {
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
    ['A DRA. ROBERTA', '#medica'],
    ['TRATAMENTOS', '#tratamentos'],
    ['A CLÍNICA', '#clinica'],
    ['CONTATO E LOCALIZAÇÃO', '#contato'],
  ]

  const year = new Date().getFullYear()

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <a href="#inicio" aria-label="RM Clinic — início" className="brand-link">
          <img src={assets.logoBrown} alt="RM Clinic - Estética Avançada" className="brand-logo" />
        </a>
        <div className="header-actions">
          <a className="header-booking" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar consulta <ArrowUpRight aria-hidden="true" /></a>
          <button className="menu-trigger" type="button" onClick={() => setDrawerOpen(true)} aria-label="Abrir menu">
            <Menu size={18} strokeWidth={1.5} /><span>MENU</span>
          </button>
        </div>
      </header>

      <section id="inicio" className="hero-section">
        <img className="hero-doctor" src={assets.doctor} alt="Dra. Roberta Marder sentada em um puff, vestindo conjunto branco" fetchPriority="high" />
        <div className="hero-topline">
          <p>RM CLINIC • ESTÉTICA AVANÇADA • 10 ANOS</p>
          <p>CENTRO • ERECHIM, RS</p>
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">ESTÉTICA AVANÇADA & BELEZA REAL</p>
          <h1 className="hero-title">Autoestima e embelezamento com naturalidade e <em className="hero-title-accent">elegância.</em></h1>
          <p className="hero-subtitle">Há 10 anos promovendo a sua melhor versão através de estética avançada, ciência e protocolos individualizados em Erechim, RS.</p>
          <div className="hero-cta">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button button-dark">Agendar consulta <ArrowUpRight aria-hidden="true" /></a>
            <a href="#tratamentos" className="button button-outline">Conhecer protocolos <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <span className="hero-side-note">ERECHIM • RIO GRANDE DO SUL</span>
        <span className="hero-caption">DRA. ROBERTA MARDER • RM CLINIC</span>
      </section>

      <div id="areas" className="marquee">
        <div className="marquee-track" aria-hidden="true">{[...focusAreas, ...focusAreas, ...focusAreas].map((item, index) => <span key={`${item}-${index}`}>{item}<i>•</i></span>)}</div>
      </div>

      <section id="medica" className="about-section section-pad">
        <div className="about-layout">
          <motion.div className="about-image-wrap" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8 }}>
            <div className="portrait-frame"><img src={assets.doctor} alt="Dra. Roberta Marder, diretora técnica da RM Clinic" loading="lazy" /></div>
            <span className="portrait-caption">DRA. ROBERTA MARDER <span>•</span> DIREÇÃO TÉCNICA <span>•</span> 10 ANOS DE EXPERIÊNCIA</span>
          </motion.div>
          <motion.div className="about-copy" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, delay: .12 }}>
            <p className="eyebrow">A ESSÊNCIA DA BELEZA REAL</p>
            <h2>Ciência, experiência e cuidado com a sua beleza.</h2>
            <p className="body-copy">A RM Clinic une estética avançada e acolhimento individualizado em Erechim. Sob direção da Dra. Roberta Marder, cada plano de tratamento começa com escuta atenta e avaliação personalizada, respeitando os traços e a identidade de cada paciente.</p>
            <div className="authority-list">
              {authorityItems.map((item) => <div className="authority-item" key={item.number}>
                <span className="authority-number" aria-hidden="true">{item.number}</span>
                <div><h3>{item.title}</h3><p>{item.copy}</p></div>
              </div>)}
            </div>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Fale com a RM Clinic <ArrowRight aria-hidden="true" /></a>
          </motion.div>
        </div>
        <p className="manifesto">“A essência da beleza é cuidar de <em>você.</em>”</p>
      </section>

      <section id="tratamentos" className="treatments-section section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">PROTOCOLOS PERSONALIZADOS</p><h2>Tratamentos com propósito.</h2></div>
          <p className="section-intro">Uma avaliação individual orienta a escolha dos protocolos mais adequados para a sua pele e para os seus objetivos.</p>
        </div>
        <div className="treatment-grid">
          {treatments.map((treatment, index) => <motion.article className="treatment-card" key={treatment.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: index * .06 }}>
            <div className="treatment-card-top"><span>{treatment.number} / 04</span><span>{treatment.tag}</span></div>
            <span className="treatment-rule" aria-hidden="true" />
            <h3>{treatment.title}</h3>
            <p>{treatment.copy}</p>
            <button className="card-link" type="button" onClick={() => setActiveTreatment(index)}>Conhecer o protocolo <span aria-hidden="true">+</span></button>
          </motion.article>)}
        </div>
        <div className="treatment-footnote"><span>Seu cuidado começa com uma conversa.</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar avaliação <ArrowUpRight aria-hidden="true" /></a></div>
      </section>

      <section id="clinica" className="clinic-section section-pad">
        <div className="clinic-story">
          <motion.div className="clinic-panel" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7 }}>
            <img src={assets.logoBrown} alt="RM Clinic - Estética Avançada" />
            <span>CENTRO • ERECHIM, RS</span>
          </motion.div>
          <div className="clinic-copy">
            <p className="eyebrow">A CLÍNICA</p>
            <h2>Acolhimento e tecnologia para a sua melhor versão.</h2>
            <p className="body-copy">Um ambiente intimista, pensado para o seu conforto, com biossegurança e atendimento individualizado. No Centro de Erechim, o tradicional Café RM faz parte da experiência de cuidado.</p>
            <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Ver localização no mapa <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section id="contato" className="contact-section section-pad">
        <div className="contact-heading">
          <p className="eyebrow">SEU PRÓXIMO PASSO</p>
          <h2>Vamos conversar sobre a sua melhor versão?</h2>
          <p>Entre em contato com a RM Clinic para agendar sua avaliação.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="detail-row"><span>CLÍNICA</span><strong>RM Clinic · Estética Avançada<small>Direção técnica: Dra. Roberta Marder</small></strong></div>
            <div className="detail-row"><span>ENDEREÇO</span><strong>{address}</strong></div>
            <div className="detail-row"><span>AGENDAMENTO</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Falar pelo WhatsApp <ArrowUpRight aria-hidden="true" /></a></div>
            <div className="detail-row"><span>INSTAGRAM</span><a href={instagramUrl} target="_blank" rel="noreferrer">@drarobertamarder <ArrowUpRight aria-hidden="true" /></a></div>
          </div>
          <aside className="map-card" aria-label="Localização da RM Clinic">
            <span className="map-card-label">LOCALIZAÇÃO</span>
            <MapPin aria-hidden="true" />
            <p>Rua Minas Gerais, 140, Sala 41<br />Centro, Erechim - RS</p>
            <a className="button button-gold" href={mapUrl} target="_blank" rel="noreferrer">Abrir no mapa <ArrowUpRight aria-hidden="true" /></a>
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={assets.logoWhite} alt="RM Clinic - Estética Avançada" />
            <p>Estética avançada em Erechim, RS</p>
          </div>
          <div className="footer-contact">
            <a href={mapUrl} target="_blank" rel="noreferrer">{address} <ArrowUpRight aria-hidden="true" /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="footer-social">
            <a href={instagramUrl} target="_blank" rel="noreferrer">@drarobertamarder <ArrowUpRight aria-hidden="true" /></a>
            <a href="#medica">Dra. Roberta Marder</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {year} RM Clinic - Estética Avançada</span><span>ERECHIM <i aria-hidden="true">•</i> RIO GRANDE DO SUL</span></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Agendar consulta na RM Clinic pelo WhatsApp"><MessageCircle aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>

      <AnimatePresence>{drawerOpen && <><motion.button className="drawer-backdrop" aria-label="Fechar menu" onClick={() => setDrawerOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="nav-drawer" role="dialog" aria-modal="true" aria-label="Navegação principal" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}><div className="drawer-top"><img src={assets.logoBrown} alt="RM Clinic - Estética Avançada" /><button type="button" onClick={() => setDrawerOpen(false)} aria-label="Fechar"><X /></button></div><p className="eyebrow">RM CLINIC • ERECHIM, RS</p><nav>{navigation.map(([label, href], index) => <a href={href} key={href} onClick={() => setDrawerOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" /></a>)}</nav><div className="drawer-bottom"><p><MapPin aria-hidden="true" /> Rua Minas Gerais, 140, Sala 41<br /><span>Centro · Erechim - RS</span></p><a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <ArrowUpRight aria-hidden="true" /></a></div></motion.aside></>}</AnimatePresence>

      <AnimatePresence>{activeTreatment !== null && <><motion.button className="modal-backdrop" aria-label="Fechar detalhes do protocolo" onClick={() => setActiveTreatment(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.div className="treatment-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }}><div className="modal-top"><span>PROTOCOLO • {treatments[activeTreatment].number}</span><button type="button" onClick={() => setActiveTreatment(null)} aria-label="Fechar"><X /></button></div><span className="modal-tag">{treatments[activeTreatment].tag}</span><h2 id="modal-title">{treatments[activeTreatment].title}</h2><p>{treatments[activeTreatment].copy}</p><p className="modal-caveat">A indicação e o plano de tratamento são definidos após avaliação individual.</p><a className="button button-dark" href={`${whatsappUrl}?text=${encodeURIComponent(`Olá! Gostaria de saber mais sobre ${treatments[activeTreatment].title}.`)}`} target="_blank" rel="noreferrer" onClick={() => setActiveTreatment(null)}>Falar sobre este protocolo <ArrowUpRight aria-hidden="true" /></a></motion.div></>}</AnimatePresence>
    </main>
  )
}
