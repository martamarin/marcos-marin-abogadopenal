import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ArrowRight, ShieldCheck, Menu, X, Scale, Landmark, BriefcaseBusiness, Languages, GraduationCap, Mail, ChevronDown } from 'lucide-react'
import './styles.css'

const education = [
  { school: "ESADE", title: "Doble Máster de Acceso a la Abogacía y Especialización en Corporate Compliance & Derecho Penal Económico", period: "2021 — 2022" },
  { school: "University of California, Berkeley", title: "Intercambio universitario · Derecho", period: "2021" },
  { school: "University of Zurich", title: "Programa Erasmus · Derecho", period: "2021" },
  { school: "Universitat Internacional de Catalunya", title: "Grado en Derecho", period: "2017 — 2021" },
  { school: "Il·lustre Col·legi de l’Advocacia de Barcelona (ICAB)", title: "Colegiación profesional", period: "Barcelona" },
]
const specialties = [
  { n: '01', icon: Scale, title: 'Derecho penal', desc: 'Asistencia y defensa jurídica en procedimientos penales, con una estrategia adaptada a las circunstancias de cada caso.' },
  { n: '02', icon: BriefcaseBusiness, title: 'Derecho penal económico', desc: 'Asesoramiento y defensa en asuntos de naturaleza económica y empresarial.' },
  { n: '03', icon: Landmark, title: 'Corporate compliance', desc: 'Asesoramiento en prevención de riesgos penales y programas de cumplimiento normativo.' },
]
function Logo(){ return <a className="brand" href="#inicio" aria-label="Marcos Marín, inicio"><img src="/assets/logo-marcos-marin.svg"/><span><b>MARCOS MARÍN</b><small>ABOGADO PENALISTA</small></span></a> }
function App(){
  const [open,setOpen]=useState(false)
  const [sent,setSent]=useState(false)
  const [form,setForm]=useState({name:'',email:'',message:''})
  const submit=(e:React.FormEvent)=>{e.preventDefault(); const subject=encodeURIComponent('Solicitud de consulta — '+form.name); const body=encodeURIComponent(`Nombre: ${form.name}\nEmail: ${form.email}\n\n${form.message}`); window.location.href=`mailto:CONTACTO@TUDOMINIO.COM?subject=${subject}&body=${body}`; setSent(true) }
  const close=()=>setOpen(false)
  return <>
    <header className="header"><Logo/><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Abrir menú">{open?<X/>:<Menu/>}</button><nav className={open?'nav nav-open':'nav'}><a href="#especialidades" onClick={close}>Especialidades</a><a href="#sobre-marcos" onClick={close}>Sobre Marcos</a><a href="#formacion" onClick={close}>Formación</a><a className="nav-cta" href="#contacto" onClick={close}>Hablemos <ArrowUpRight size={17}/></a></nav></header>
    <main>
      <section className="hero section" id="inicio"><div className="hero-copy"><div className="eyebrow"><i/> DERECHO PENAL · ESPAÑA</div><h1>Tu defensa.<br/>Mi compromiso.</h1><p className="hero-lead">Cuando lo que está en juego importa,<br className="desktop"/> necesitas una defensa que esté a tu altura.</p><p className="intro">Soy Marcos Marín Hernández de Lorenzo.<br/>Abogado penalista. Rigor jurídico y trato cercano<br className="desktop"/> para acompañarte en cada paso.</p><a className="button" href="#contacto">Solicitar una consulta <ArrowUpRight size={21}/></a><div className="reassurance"><ShieldCheck size={19}/> Tu caso, con la atención que merece.</div></div>
        <div className="hero-visual"><div className="portrait-frame"><img src="/assets/marcos-marin-portrait.jpg" alt="Retrato profesional de Marcos Marín"/></div><div className="gold-outline"/><div className="experience"><strong>5<span>+</span></strong><small>AÑOS DE<br/>EXPERIENCIA</small></div><div className="photo-caption"><b>MARCOS MARÍN</b><span>Una defensa con nombre propio.</span></div></div>
      </section>
      <section className="intro-band"><span>DEFENSA PENAL</span><p>Compromiso, estrategia y confianza.<br/>Cada caso merece una defensa a su altura.</p><span>BARCELONA · ESPAÑA</span></section>
      <section className="section specialties" id="especialidades"><div className="section-kicker">01 / ÁREAS DE PRÁCTICA</div><div className="section-heading"><h2>Una defensa<br/><em>con estrategia.</em></h2><p>Asesoramiento jurídico penal desde el análisis riguroso, la preparación y el compromiso personal con cada asunto.</p></div><div className="specialty-grid">{specialties.map(s=><article className="specialty" key={s.n}><div className="specialty-top"><span>{s.n}</span><s.icon size={25} strokeWidth={1.4}/></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contacto" aria-label={`Consultar sobre ${s.title}`}><ArrowUpRight/></a></article>)}</div></section>
      <section className="about" id="sobre-marcos"><div className="about-image"><img src="/assets/marcos-marin-portrait.jpg" alt="Marcos Marín, abogado penalista"/><div className="image-note">RIGOR JURÍDICO<br/>Y TRATO CERCANO</div></div><div className="about-copy"><div className="section-kicker">02 / SOBRE MARCOS</div><h2>La confianza<br/>empieza por<br/><em>escucharte.</em></h2><p className="about-lead">Soy Marcos Marín Hernández de Lorenzo, abogado penalista con cinco años de experiencia.</p><p>Entiendo que afrontar un procedimiento penal puede ser una de las situaciones más difíciles. Mi compromiso es ofrecerte un asesoramiento claro, una defensa rigurosa y un acompañamiento cercano durante todo el proceso.</p><div className="languages"><Languages size={20}/><div><b>Atención en cuatro idiomas</b><span>Catalán · Español · Inglés · Alemán</span></div></div><a className="text-link" href="#contacto">Hablemos de tu caso <ArrowUpRight size={18}/></a></div></section>
      <section className="section education" id="formacion"><div className="section-kicker">03 / FORMACIÓN</div><div className="education-head"><h2>Una base sólida.<br/><em>Una visión amplia.</em></h2><p>Formación jurídica con experiencia académica internacional y especialización en cumplimiento normativo y derecho penal económico.</p></div><div className="education-list">{education.map((e,i)=><div className="education-row" key={e.school}><span className="edu-index">0{i+1}</span><div><h3>{e.school}</h3><p>{e.title}</p></div><time>{e.period}</time><ArrowUpRight className="edu-arrow" size={19}/></div>)}</div><div className="languages-strip"><span>IDIOMAS</span><b>Catalán</b><b>Español</b><b>Inglés</b><b>Alemán</b></div></section>
      <section className="contact" id="contacto"><div className="contact-inner"><div className="section-kicker">04 / HABLEMOS</div><h2>Tu caso merece<br/><em>ser escuchado.</em></h2><p>Cuéntame brevemente tu situación. El primer paso es entender qué necesitas.</p><form onSubmit={submit}><div className="form-row"><label>Nombre<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Tu nombre"/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="tu@email.com"/></label></div><label>¿En qué puedo ayudarte?<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Cuéntame brevemente tu situación…"/></label><button className="button" type="submit">Enviar consulta <ArrowUpRight size={20}/></button>{sent&&<small className="form-note">Se abrirá tu aplicación de correo. Antes de publicar, configura el email de contacto en src/main.tsx.</small>}</form></div><div className="contact-side"><img src="/assets/logo-marcos-marin.svg"/><span>MARCOS MARÍN</span><small>ABOGADO PENALISTA</small><div className="contact-rule"/><p>Rigor jurídico.<br/>Compromiso personal.</p></div></section>
    </main>
    <footer><Logo/><span>© {new Date().getFullYear()} Marcos Marín. Todos los derechos reservados.</span><a href="#inicio">Volver arriba ↑</a></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
