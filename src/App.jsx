import { useMemo, useState } from 'react'
import {
  CalendarDays, ChevronRight, Heart, MapPin, Menu, Search, Star, Users,
  X, SlidersHorizontal, ShieldCheck, Navigation, Check, Phone, ArrowLeft,
  Sparkles, Building2, Clock3, CreditCard
} from 'lucide-react'

const cholets = [
  {
    id: 1,
    name: 'Cholet Crucero de los Andes',
    district: 'Distrito 1',
    zone: '12 de Octubre',
    price: 8500,
    capacity: 650,
    rating: 4.9,
    reviews: 48,
    image: '/cholet-crucero.svg',
    type: 'Matrimonios',
    verified: true,
    featured: true,
  },
  {
    id: 2,
    name: 'Cholet Bumblebee',
    district: 'Distrito 6',
    zone: '16 de Julio',
    price: 7800,
    capacity: 550,
    rating: 4.8,
    reviews: 39,
    image: '/cholet-bumblebee.svg',
    type: 'Quince años',
    verified: true,
    featured: true,
  },
  {
    id: 3,
    name: 'Cholet Iron Man',
    district: 'Distrito 4',
    zone: 'Río Seco',
    price: 8200,
    capacity: 600,
    rating: 4.9,
    reviews: 54,
    image: '/cholet-ironman.svg',
    type: 'Prestes',
    verified: true,
    featured: true,
  },
  {
    id: 4,
    name: 'Cholet París',
    district: 'Distrito 1',
    zone: 'Villa Dolores',
    price: 9000,
    capacity: 500,
    rating: 5,
    reviews: 62,
    image: '/cholet-paris.svg',
    type: 'Matrimonios',
    verified: true,
    featured: true,
  },
  {
    id: 5,
    name: 'Cholet Wiphala Imperial',
    district: 'Distrito 3',
    zone: 'Villa Adela',
    price: 6500,
    capacity: 450,
    rating: 4.7,
    reviews: 21,
    image: '/cholet-wiphala.svg',
    type: 'Prestes',
    verified: true,
    featured: false,
  },
  {
    id: 6,
    name: 'Cholet Cóndor de Plata',
    district: 'Distrito 8',
    zone: 'Senkata',
    price: 5200,
    capacity: 350,
    rating: 4.6,
    reviews: 15,
    image: '/cholet-condor.svg',
    type: 'Graduaciones',
    verified: true,
    featured: false,
  },
]

const categories = [
  ['Matrimonios', '/cholet-paris.svg'],
  ['Quince años', '/cholet-bumblebee.svg'],
  ['Prestes', '/cholet-crucero.svg'],
  ['Graduaciones', '/cholet-condor.svg'],
]

function Logo({ dark = false }) {
  return (
    <div className="logo">
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <polygon points="40,3 74,23 74,57 40,77 6,57 6,23" fill="#14243A" stroke="#D5A64A" strokeWidth="4"/>
        <rect x="20" y="43" width="40" height="23" rx="2" fill="#20B6AE"/>
        <polygon points="14,43 66,43 58,31 22,31" fill="#D5A64A"/>
        <rect x="26" y="20" width="28" height="12" fill="#fff"/>
        <polygon points="22,20 58,20 40,8" fill="#762F48"/>
        <rect x="26" y="49" width="8" height="14" fill="#14243A"/>
        <rect x="36" y="49" width="8" height="14" fill="#D5A64A"/>
        <rect x="46" y="49" width="8" height="14" fill="#14243A"/>
      </svg>
      <div>
        <strong className={dark ? 'dark' : ''}>TU <em>CHOLET</em> FEST</strong>
        <small>EL ALTO • BOLIVIA</small>
      </div>
    </div>
  )
}

function Card({ item, favorite, onFavorite, onOpen }) {
  return (
    <article className="card" onClick={() => onOpen(item)}>
      <div className="card-image">
        <img src={item.image} alt={item.name}/>
        <span className="verified"><ShieldCheck size={14}/> Verificado</span>
        <button className={`heart ${favorite ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); onFavorite(item.id) }} aria-label="Guardar">
          <Heart size={18} fill={favorite ? 'currentColor' : 'none'}/>
        </button>
      </div>
      <div className="card-body">
        <div className="card-title">
          <h3>{item.name}</h3>
          <span><Star size={14} fill="currentColor"/> {item.rating}</span>
        </div>
        <p className="location"><MapPin size={15}/> {item.zone} · {item.district}</p>
        <div className="specs">
          <span><Users size={16}/> Hasta {item.capacity}</span>
          <span><Building2 size={16}/> {item.type}</span>
        </div>
        <div className="card-footer">
          <div><small>Desde / jornada</small><strong>Bs. {item.price.toLocaleString()}</strong></div>
          <button onClick={(e) => { e.stopPropagation(); onOpen(item) }}>Ver detalles <ChevronRight size={16}/></button>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [page, setPage] = useState('inicio')
  const [selected, setSelected] = useState(cholets[0])
  const [menuOpen, setMenuOpen] = useState(false)
  const [favorites, setFavorites] = useState([1, 4])
  const [search, setSearch] = useState('')
  const [eventType, setEventType] = useState('Todos')
  const [district, setDistrict] = useState('Todos')

  const filtered = useMemo(() => cholets.filter(item =>
    (!search || `${item.name} ${item.zone}`.toLowerCase().includes(search.toLowerCase())) &&
    (eventType === 'Todos' || item.type === eventType) &&
    (district === 'Todos' || item.district === district)
  ), [search, eventType, district])

  const toggleFavorite = id => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  const openDetail = item => { setSelected(item); setPage('detalle'); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className="app">
      <header>
        <div className="nav-wrap">
          <button className="logo-button" onClick={() => setPage('inicio')}><Logo/></button>
          <nav className={menuOpen ? 'open' : ''}>
            {['inicio','explorar','reservar','favoritos','conocenos'].map(id => (
              <button key={id} className={page === id ? 'active' : ''} onClick={() => { setPage(id); setMenuOpen(false) }}>
                {id === 'inicio' ? 'Inicio' : id === 'explorar' ? 'Explorar' : id === 'reservar' ? 'Reservar' : id === 'favoritos' ? 'Favoritos' : 'Conócenos'}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-button" aria-label="Favoritos" onClick={() => setPage('favoritos')}><Heart size={19}/><span>{favorites.length}</span></button>
            <button className="profile">A</button>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>

      {page === 'inicio' && (
        <main>
          <section className="hero">
            <div className="hero-overlay"/>
            <div className="hero-content">
              <div className="eyebrow"><Sparkles size={15}/> Catálogo digital oficial de cholets</div>
              <h1>Encuentra el cholet perfecto para celebrar tus mejores momentos</h1>
              <p>Tu evento, tu estilo, tu lugar perfecto</p>
              <div className="search-panel">
                <label>Distrito
                  <select value={district} onChange={e => setDistrict(e.target.value)}>
                    <option>Todos</option><option>Distrito 1</option><option>Distrito 3</option><option>Distrito 4</option><option>Distrito 6</option><option>Distrito 8</option>
                  </select>
                </label>
                <label>Tipo de evento
                  <select value={eventType} onChange={e => setEventType(e.target.value)}>
                    <option>Todos</option>{categories.map(([name]) => <option key={name}>{name}</option>)}
                  </select>
                </label>
                <label>Fecha
                  <input type="date"/>
                </label>
                <button onClick={() => setPage('explorar')}><Search size={17}/> Buscar cholets</button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div><span className="kicker">Selección exclusiva</span><h2>Cholets destacados</h2></div>
              <button onClick={() => setPage('explorar')}>Ver catálogo completo <ChevronRight size={17}/></button>
            </div>
            <div className="card-grid">{cholets.filter(x => x.featured).map(item => <Card key={item.id} item={item} favorite={favorites.includes(item.id)} onFavorite={toggleFavorite} onOpen={openDetail}/>)}</div>
          </section>

          <section className="category-section">
            <div className="section">
              <div className="section-heading center"><div><span className="kicker">Organiza a tu medida</span><h2>Categorías de eventos</h2></div></div>
              <div className="category-grid">{categories.map(([name, image]) => (
                <button key={name} className="category-card" onClick={() => { setEventType(name); setPage('explorar') }}>
                  <img src={image} alt={name}/><div><strong>{name}</strong><span>Ver establecimientos</span></div>
                </button>
              ))}</div>
            </div>
          </section>

          <section className="steps section">
            <div className="section-heading center"><div><span className="kicker">Tecnología y confianza</span><h2>Reserva en cuatro pasos</h2></div></div>
            <div className="step-grid">
              {[
                [Search,'Explora','Filtra por zona, capacidad y presupuesto.'],
                [Navigation,'Ubica','Revisa la ubicación y calcula tu ruta.'],
                [CalendarDays,'Elige','Confirma disponibilidad en el calendario.'],
                [ShieldCheck,'Reserva','Paga el anticipo con respaldo seguro.'],
              ].map(([Icon,title,text], i) => <div className="step" key={title}><span>0{i+1}</span><Icon/><h3>{title}</h3><p>{text}</p></div>)}
            </div>
          </section>
        </main>
      )}

      {page === 'explorar' && (
        <main className="inner-section">
          <div className="inner-heading"><div><span className="kicker">Directorio inteligente</span><h1>Explorar cholets</h1></div></div>
          <div className="filters">
            <label><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o zona"/></label>
            <select value={district} onChange={e => setDistrict(e.target.value)}><option>Todos</option><option>Distrito 1</option><option>Distrito 3</option><option>Distrito 4</option><option>Distrito 6</option><option>Distrito 8</option></select>
            <select value={eventType} onChange={e => setEventType(e.target.value)}><option>Todos</option>{categories.map(([name]) => <option key={name}>{name}</option>)}</select>
            <button onClick={() => { setSearch(''); setDistrict('Todos'); setEventType('Todos') }}><SlidersHorizontal size={16}/> Limpiar</button>
          </div>
          <div className="card-grid">{filtered.map(item => <Card key={item.id} item={item} favorite={favorites.includes(item.id)} onFavorite={toggleFavorite} onOpen={openDetail}/>)}</div>
        </main>
      )}

      {page === 'detalle' && (
        <main className="detail">
          <button className="back" onClick={() => setPage('explorar')}><ArrowLeft size={16}/> Volver al catálogo</button>
          <div className="detail-hero">
            <img src={selected.image} alt={selected.name}/>
            <div className="detail-hero-overlay"/>
            <div className="detail-title">
              <span><ShieldCheck size={14}/> Establecimiento verificado</span>
              <h1>{selected.name}</h1>
              <p><MapPin size={16}/> {selected.zone}, El Alto, Bolivia</p>
            </div>
          </div>
          <div className="detail-grid">
            <div className="detail-info">
              <section><span className="kicker">Ficha del establecimiento</span><h2>Elegancia, tradición y capacidad</h2><p>Arquitectura neoandina de gran impacto, con espacios amplios, iluminación, escenario y servicios preparados para celebrar matrimonios, prestes, quince años y eventos empresariales.</p></section>
              <section className="amenities"><div><Users/><strong>Hasta {selected.capacity}</strong><span>Invitados</span></div><div><Building2/><strong>980 m²</strong><span>Superficie</span></div><div><Clock3/><strong>1 jornada</strong><span>Duración</span></div></section>
              <section className="included"><h3>Servicios incluidos</h3><div>{['Iluminación arquitectónica','Escenario principal','Mesas y sillas','Seguridad en puerta'].map(x => <p key={x}><Check size={15}/>{x}</p>)}</div></section>
            </div>
            <aside className="booking-card">
              <small>Desde / jornada</small><div className="price">Bs. {selected.price.toLocaleString()}</div>
              <div className="deposit"><span>Anticipo recomendado</span><strong>Bs. {Math.round(selected.price * 0.4).toLocaleString()}</strong></div>
              <button onClick={() => setPage('reservar')}><CalendarDays size={17}/> Consultar disponibilidad</button>
              <p><Phone size={15}/> Respuesta en menos de 30 minutos</p>
            </aside>
          </div>
        </main>
      )}

      {page === 'reservar' && (
        <main className="inner-section">
          <div className="inner-heading"><div><span className="kicker">Reserva segura</span><h1>Reserva tu cholet</h1></div></div>
          <div className="reservation">
            <section className="reservation-form">
              <h2>Datos de la reserva</h2>
              <label>Cholet<select value={selected.name} onChange={e => setSelected(cholets.find(x => x.name === e.target.value))}>{cholets.map(x => <option key={x.id}>{x.name}</option>)}</select></label>
              <div className="form-row"><label>Fecha del evento<input type="date"/></label><label>Invitados<input type="number" min="50" defaultValue="250"/></label></div>
              <label>Tipo de evento<select><option>Matrimonios</option><option>Quince años</option><option>Prestes</option><option>Graduaciones</option></select></label>
              <label className="terms"><input type="checkbox"/> He leído y acepto las condiciones de reserva.</label>
              <button className="reserve-button">Generar solicitud de reserva</button>
            </section>
            <aside className="summary">
              <h2>Resumen</h2><img src={selected.image} alt={selected.name}/>
              <h3>{selected.name}</h3>
              <div><span>Alquiler base</span><strong>Bs. {selected.price.toLocaleString()}</strong></div>
              <div><span>Comisión</span><strong>Bs. {Math.round(selected.price * 0.05).toLocaleString()}</strong></div>
              <div className="total"><span>Total estimado</span><strong>Bs. {(selected.price + Math.round(selected.price * 0.05)).toLocaleString()}</strong></div>
              <p><CreditCard size={16}/> QR Simple, débito o transferencia</p>
            </aside>
          </div>
        </main>
      )}

      {page === 'favoritos' && (
        <main className="inner-section">
          <div className="inner-heading"><div><span className="kicker">Tu selección personal</span><h1>Cholets favoritos</h1></div></div>
          {favorites.length ? <div className="card-grid">{cholets.filter(x => favorites.includes(x.id)).map(item => <Card key={item.id} item={item} favorite onFavorite={toggleFavorite} onOpen={openDetail}/>)}</div> : <div className="empty"><Heart/><h2>Aún no tienes favoritos</h2><button onClick={() => setPage('explorar')}>Explorar cholets</button></div>}
        </main>
      )}

      {page === 'conocenos' && (
        <main className="inner-section about"><div className="about-card"><span className="kicker">Identidad institucional</span><h1>La plataforma de cholets de El Alto</h1><p>Digitalizamos, transparentamos y conectamos la arquitectura de celebración neoandina con familias, fraternidades, empresas e instituciones.</p></div></main>
      )}

      <footer>
        <div className="footer-inner"><Logo/><p>Tu evento, tu estilo, tu lugar perfecto.</p><span>© 2026 TU CHOLET FEST · El Alto, Bolivia</span></div>
      </footer>
    </div>
  )
}
