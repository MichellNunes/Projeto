import {
  Bell,
  ChevronDown,
  Info,
  Play,
  Plus,
  Search,
  Star,
  TrendingUp,
} from 'lucide-react'
import type { CSSProperties } from 'react'
import { useMemo, useState } from 'react'
import './App.css'

type MediaType = 'Filme' | 'Serie'

type MediaItem = {
  id: number
  title: string
  type: MediaType
  year: number
  rating: string
  match: number
  duration: string
  genres: string[]
  description: string
  image: string
  accent: string
}

const featured: MediaItem = {
  id: 1,
  title: 'Horizonte Vermelho',
  type: 'Serie',
  year: 2026,
  rating: '16',
  match: 98,
  duration: '3 temporadas',
  genres: ['Suspense', 'Drama', 'Ficcao cientifica'],
  description:
    'Quando uma colonia em Marte perde contato com a Terra, uma comandante precisa desvendar uma conspiracao antes que o oxigenio acabe.',
  image:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80',
  accent: '#e50914',
}

const catalog: MediaItem[] = [
  featured,
  {
    id: 2,
    title: 'Ultima Chamada',
    type: 'Filme',
    year: 2025,
    rating: '14',
    match: 95,
    duration: '2h 04min',
    genres: ['Acao', 'Crime'],
    description:
      'Um piloto aposentado recebe uma missao impossivel: pousar um aviao sem comunicacao durante um apagao global.',
    image:
      'https://images.unsplash.com/photo-1517400508447-f8dd518b86db?auto=format&fit=crop&w=900&q=80',
    accent: '#ffb703',
  },
  {
    id: 3,
    title: 'Cafe da Meia-Noite',
    type: 'Serie',
    year: 2024,
    rating: '12',
    match: 91,
    duration: '2 temporadas',
    genres: ['Romance', 'Comedia'],
    description:
      'Historias cruzadas acontecem em uma cafeteria que so abre depois das 23h, onde cada pedido revela um segredo.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    accent: '#fb8500',
  },
  {
    id: 4,
    title: 'Arquivo Nebula',
    type: 'Filme',
    year: 2026,
    rating: '16',
    match: 89,
    duration: '1h 52min',
    genres: ['Misterio', 'Ficcao cientifica'],
    description:
      'Uma investigadora encontra evidencias de que as memorias de uma cidade inteira foram reescritas.',
    image:
      'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80',
    accent: '#8ecae6',
  },
  {
    id: 5,
    title: 'Reis do Asfalto',
    type: 'Serie',
    year: 2025,
    rating: '14',
    match: 93,
    duration: '1 temporada',
    genres: ['Documentario', 'Esportes'],
    description:
      'Equipes independentes disputam corridas urbanas enquanto constroem seus proprios carros de alta performance.',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80',
    accent: '#d90429',
  },
  {
    id: 6,
    title: 'Cidade Invisivel 2049',
    type: 'Serie',
    year: 2026,
    rating: '18',
    match: 96,
    duration: '8 episodios',
    genres: ['Cyberpunk', 'Drama'],
    description:
      'Em uma metropole controlada por algoritmos, uma hacker descobre uma rede subterranea de pessoas apagadas do sistema.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80',
    accent: '#8338ec',
  },
  {
    id: 7,
    title: 'Mar Aberto',
    type: 'Filme',
    year: 2023,
    rating: '10',
    match: 87,
    duration: '1h 40min',
    genres: ['Aventura', 'Familia'],
    description:
      'Dois irmaos seguem pistas deixadas pelo avo para encontrar uma ilha que nao aparece em nenhum mapa.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    accent: '#219ebc',
  },
  {
    id: 8,
    title: 'Noite de Estreia',
    type: 'Filme',
    year: 2024,
    rating: '14',
    match: 90,
    duration: '1h 48min',
    genres: ['Drama', 'Musical'],
    description:
      'Uma diretora tenta salvar seu teatro historico enquanto prepara a apresentacao mais importante de sua carreira.',
    image:
      'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80',
    accent: '#ff006e',
  },
  {
    id: 9,
    title: 'Sinal de Fuga',
    type: 'Serie',
    year: 2025,
    rating: '16',
    match: 92,
    duration: '10 episodios',
    genres: ['Thriller', 'Policial'],
    description:
      'Um perito em audio segue uma frequencia clandestina que antecipa crimes minutos antes de acontecerem.',
    image:
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80',
    accent: '#06d6a0',
  },
  {
    id: 10,
    title: 'Planeta Azul Profundo',
    type: 'Serie',
    year: 2024,
    rating: 'Livre',
    match: 94,
    duration: '6 episodios',
    genres: ['Natureza', 'Documentario'],
    description:
      'Cientistas e cinegrafistas exploram ecossistemas marinhos ainda pouco conhecidos pelo publico.',
    image:
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=900&q=80',
    accent: '#00b4d8',
  },
  {
    id: 11,
    title: 'Depois do Eclipse',
    type: 'Filme',
    year: 2026,
    rating: '16',
    match: 88,
    duration: '2h 12min',
    genres: ['Fantasia', 'Aventura'],
    description:
      'Uma aldeia precisa decidir em quem confiar quando criaturas antigas retornam no primeiro eclipse total em seculos.',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    accent: '#7209b7',
  },
]

const rows = [
  {
    title: 'Em alta agora',
    subtitle: 'Os titulos mais assistidos pelos assinantes nesta semana',
    items: catalog.slice(0, 7),
  },
  {
    title: 'Series para maratonar',
    subtitle: 'Temporadas completas, finais explosivos e historias envolventes',
    items: catalog.filter((item) => item.type === 'Serie'),
  },
  {
    title: 'Filmes imperdiveis',
    subtitle: 'Longas selecionados para todos os estilos de noite',
    items: catalog.filter((item) => item.type === 'Filme'),
  },
]

function App() {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()

  const visibleRows = useMemo(() => {
    if (!normalizedQuery) {
      return rows
    }

    return rows
      .map((row) => ({
        ...row,
        items: row.items.filter((item) =>
          [item.title, item.type, item.year.toString(), ...item.genres]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery),
        ),
      }))
      .filter((row) => row.items.length > 0)
  }, [normalizedQuery])

  return (
    <main className="app">
      <Navbar query={query} onQueryChange={setQuery} />
      <Hero item={featured} />
      <section className="quick-filters" aria-label="Atalhos do catalogo">
        {['Originais', 'Top 10', 'Lancamentos', 'Minha lista'].map((label) => (
          <button key={label} type="button">
            {label}
          </button>
        ))}
      </section>
      <section className="spotlight-panel" aria-label="Destaques da plataforma">
        <div>
          <span className="eyebrow">Streaming sem limites</span>
          <h2>Filmes, series e documentarios em uma experiencia premium.</h2>
          <p>
            Navegue por categorias, descubra recomendacoes por afinidade e continue
            assistindo de onde parou em qualquer tela.
          </p>
        </div>
        <div className="stats-grid">
          <Stat value="4K" label="Ultra HD" />
          <Stat value="98%" label="match no destaque" />
          <Stat value="+10" label="titulos mockados" />
        </div>
      </section>
      {visibleRows.length > 0 ? (
        visibleRows.map((row) => <MediaRow key={row.title} {...row} />)
      ) : (
        <section className="empty-state" aria-live="polite">
          <Search size={28} />
          <h2>Nenhum titulo encontrado</h2>
          <p>Tente buscar por genero, ano, filme ou serie.</p>
        </section>
      )}
      <footer className="footer">
        <strong>CineWave</strong>
        <span>Interface demonstrativa para catalogo de filmes e series.</span>
      </footer>
    </main>
  )
}

function Navbar({
  query,
  onQueryChange,
}: {
  query: string
  onQueryChange: (value: string) => void
}) {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="CineWave inicio">
        CineWave
      </a>
      <nav className="desktop-nav" aria-label="Navegacao principal">
        <a href="#series">Series</a>
        <a href="#filmes">Filmes</a>
        <a href="#recentes">Novidades</a>
        <a href="#lista">Minha lista</a>
      </nav>
      <div className="nav-actions">
        <label className="search-box">
          <Search aria-hidden="true" size={18} />
          <input
            type="search"
            placeholder="Buscar titulos"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>
        <Bell aria-label="Notificacoes" size={20} />
        <button className="profile-button" type="button" aria-label="Abrir perfil">
          CN
          <ChevronDown aria-hidden="true" size={16} />
        </button>
      </div>
    </header>
  )
}

function Hero({ item }: { item: MediaItem }) {
  return (
    <section
      id="top"
      className="hero"
      style={{ '--hero-image': `url(${item.image})` } as CSSProperties}
    >
      <div className="hero-content">
        <span className="badge">
          <TrendingUp size={16} />
          Top 1 no Brasil hoje
        </span>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <div className="meta-list">
          <strong>{item.match}% relevante</strong>
          <span>{item.year}</span>
          <span className="rating">{item.rating}</span>
          <span>{item.duration}</span>
        </div>
        <div className="genres">{item.genres.join(' • ')}</div>
        <div className="hero-actions">
          <button className="primary-action" type="button">
            <Play fill="currentColor" size={20} />
            Assistir
          </button>
          <button className="secondary-action" type="button">
            <Info size={20} />
            Mais informacoes
          </button>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  )
}

function MediaRow({
  title,
  subtitle,
  items,
}: {
  title: string
  subtitle: string
  items: MediaItem[]
}) {
  return (
    <section className="media-section" aria-labelledby={slugify(title)}>
      <div className="section-heading">
        <div>
          <h2 id={slugify(title)}>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button type="button">Ver tudo</button>
      </div>
      <div className="media-row">
        {items.map((item, index) => (
          <MediaCard key={item.id} item={item} rank={index + 1} />
        ))}
      </div>
    </section>
  )
}

function MediaCard({ item, rank }: { item: MediaItem; rank: number }) {
  return (
    <article className="media-card">
      <div className="poster-wrap">
        <img src={item.image} alt={`Poster de ${item.title}`} loading="lazy" />
        <span className="rank">#{rank}</span>
        <span className="type-pill">{item.type}</span>
      </div>
      <div className="card-body">
        <div className="card-title-row">
          <h3>{item.title}</h3>
          <button type="button" aria-label={`Adicionar ${item.title} a minha lista`}>
            <Plus size={16} />
          </button>
        </div>
        <div className="card-meta">
          <span className="match">{item.match}% match</span>
          <span>{item.year}</span>
          <span>{item.rating}</span>
        </div>
        <p>{item.description}</p>
        <div className="card-footer">
          <span>{item.genres.slice(0, 2).join(' / ')}</span>
          <span>
            <Star fill="currentColor" size={14} />
            {Math.round(item.match / 10) / 2 + 4}
          </span>
        </div>
      </div>
    </article>
  )
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default App
