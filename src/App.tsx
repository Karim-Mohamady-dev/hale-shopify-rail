import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, MagnifyingGlass, Minus, Plus, ShoppingBag, Trash, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type Cat = 'leather' | 'bomber' | 'parka' | 'denim'
type ColorOpt = { en: string; ar: string; hex: string }
type SizeOpt = { label: string; out: boolean; delta: number }
type Product = { id: string; nameKey: string; descKey: string; cat: Cat; price: number; colors: ColorOpt[]; sizes: SizeOpt[] }
type CartItem = { id: string; size: string; colorHex: string; colorName: string; qty: number; price: number }

const SIZES = (outXs: boolean, outXl: boolean): SizeOpt[] => [
  { label: 'XS', out: outXs, delta: -10 },
  { label: 'S', out: false, delta: 0 },
  { label: 'M', out: false, delta: 0 },
  { label: 'L', out: false, delta: 10 },
  { label: 'XL', out: outXl, delta: 20 },
]

const PRODUCTS: Product[] = [
  { id: 'vanta', nameKey: 'p1Name', descKey: 'p1Desc', cat: 'leather', price: 420, colors: [{ en: 'Black', ar: 'أسود', hex: '#1a1a1c' }, { en: 'Oxblood', ar: 'خمري', hex: '#5b1f24' }, { en: 'Tan', ar: 'بني فاتح', hex: '#8a5a2b' }], sizes: SIZES(false, true) },
  { id: 'orbit', nameKey: 'p2Name', descKey: 'p2Desc', cat: 'bomber', price: 240, colors: [{ en: 'Olive', ar: 'زيتوني', hex: '#4b5320' }, { en: 'Black', ar: 'أسود', hex: '#1a1a1c' }, { en: 'Violet', ar: 'بنفسجي', hex: '#6d5bd0' }], sizes: SIZES(true, false) },
  { id: 'north', nameKey: 'p3Name', descKey: 'p3Desc', cat: 'parka', price: 380, colors: [{ en: 'Forest', ar: 'أخضر غابي', hex: '#24382a' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }, { en: 'Sand', ar: 'رملي', hex: '#c9b896' }], sizes: SIZES(false, false) },
  { id: 'indigo', nameKey: 'p4Name', descKey: 'p4Desc', cat: 'denim', price: 180, colors: [{ en: 'Indigo', ar: 'نيلي', hex: '#2f4a7a' }, { en: 'Light wash', ar: 'مغسول فاتح', hex: '#7a9cc6' }, { en: 'Black', ar: 'أسود', hex: '#1a1a1c' }], sizes: SIZES(false, true) },
  { id: 'eclipse', nameKey: 'p5Name', descKey: 'p5Desc', cat: 'leather', price: 360, colors: [{ en: 'Black', ar: 'أسود', hex: '#17171a' }, { en: 'Espresso', ar: 'بني داكن', hex: '#3d2b1f' }, { en: 'Burgundy', ar: 'عنابي', hex: '#6b1f2e' }], sizes: SIZES(false, false) },
  { id: 'stratus', nameKey: 'p6Name', descKey: 'p6Desc', cat: 'bomber', price: 210, colors: [{ en: 'Sage', ar: 'مريمي', hex: '#8a9a7b' }, { en: 'Navy', ar: 'كحلي', hex: '#1e3a5f' }, { en: 'Cream', ar: 'كريمي', hex: '#e8e0cf' }], sizes: SIZES(true, false) },
  { id: 'aurora', nameKey: 'p7Name', descKey: 'p7Desc', cat: 'parka', price: 340, colors: [{ en: 'Midnight', ar: 'منتصف الليل', hex: '#14141f' }, { en: 'Teal', ar: 'تركوازي', hex: '#155e63' }, { en: 'Plum', ar: 'برقوقي', hex: '#4c2a4d' }], sizes: SIZES(false, true) },
  { id: 'raw', nameKey: 'p8Name', descKey: 'p8Desc', cat: 'denim', price: 120, colors: [{ en: 'Raw indigo', ar: 'نيلي خام', hex: '#2b3a5e' }, { en: 'Black', ar: 'أسود', hex: '#1a1a1c' }, { en: 'Stone', ar: 'حجري', hex: '#9a938a' }], sizes: SIZES(false, false) },
  { id: 'midnight', nameKey: 'p9Name', descKey: 'p9Desc', cat: 'leather', price: 290, colors: [{ en: 'Black', ar: 'أسود', hex: '#121214' }, { en: 'Espresso', ar: 'بني داكن', hex: '#3d2b1f' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }], sizes: SIZES(false, false) },
]

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amt))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amt))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amt))
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

function GarmentArt({ color, kind, large }: { color: string; kind: Cat; large?: boolean }) {
  const dark = shade(color, -30)
  const light = shade(color, 34)
  const w = large ? 250 : 165
  const h = large ? 290 : 195
  const body = (extra: React.ReactNode) => (
    <svg viewBox="0 0 170 200" width={w} height={h} role="img" aria-label="jacket illustration">
      <path d="M55 26 L85 12 L115 26 L128 34 L150 82 L132 92 L122 64 L122 188 L48 188 L48 64 L38 92 L20 82 L42 34 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      {extra}
    </svg>
  )
  if (kind === 'leather') {
    return body(<>
      <path d="M62 18 L85 40 L108 18 L108 32 L85 54 L62 32 Z" fill={dark} />
      <path d="M85 54 L62 96 L85 188" fill="none" stroke={light} strokeWidth="4" strokeLinejoin="round" />
      <line x1="85" y1="54" x2="85" y2="188" stroke={dark} strokeWidth="3" />
      <rect x="56" y="118" width="20" height="16" rx="2" fill={light} stroke={dark} strokeWidth="2" />
      <rect x="94" y="118" width="20" height="16" rx="2" fill={light} stroke={dark} strokeWidth="2" />
      <circle cx="85" cy="76" r="3" fill={light} /><circle cx="85" cy="96" r="3" fill={light} />
    </>)
  }
  if (kind === 'bomber') {
    return body(<>
      <path d="M62 20 L85 36 L108 20 L108 32 L85 46 L62 32 Z" fill={dark} />
      <rect x="48" y="168" width="74" height="20" fill={dark} />
      <rect x="38" y="76" width="14" height="16" fill={dark} /><rect x="118" y="76" width="14" height="16" fill={dark} />
      <line x1="85" y1="46" x2="85" y2="168" stroke={dark} strokeWidth="4" />
      <rect x="56" y="104" width="18" height="14" rx="2" fill={light} stroke={dark} strokeWidth="2" />
      <rect x="96" y="104" width="18" height="14" rx="2" fill={light} stroke={dark} strokeWidth="2" />
    </>)
  }
  if (kind === 'parka') {
    return (
      <svg viewBox="0 0 170 200" width={w} height={h} role="img" aria-label="parka illustration">
        <path d="M58 30 C58 6 112 6 112 30 C112 44 104 52 96 56 L74 56 C66 52 58 44 58 30 Z" fill={dark} />
        <path d="M64 30 C64 16 106 16 106 30 C106 40 98 46 85 46 C72 46 64 40 64 30 Z" fill={light} />
        <path d="M50 54 L40 86 L22 78 L44 32 L62 26 L70 52 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
        <path d="M120 54 L130 86 L148 78 L126 32 L108 26 L100 52 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
        <path d="M50 54 L120 54 L120 192 L50 192 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
        <line x1="85" y1="54" x2="85" y2="192" stroke={dark} strokeWidth="4" />
        <rect x="58" y="96" width="20" height="26" rx="3" fill={light} stroke={dark} strokeWidth="2" />
        <rect x="92" y="96" width="20" height="26" rx="3" fill={light} stroke={dark} strokeWidth="2" />
        <rect x="58" y="138" width="20" height="26" rx="3" fill={light} stroke={dark} strokeWidth="2" />
        <rect x="92" y="138" width="20" height="26" rx="3" fill={light} stroke={dark} strokeWidth="2" />
      </svg>
    )
  }
  // denim trucker
  return body(<>
    <path d="M62 20 L85 38 L108 20 L108 32 L85 48 L62 32 Z" fill={dark} />
    <path d="M48 78 L122 78" stroke={dark} strokeWidth="3" />
    <path d="M48 100 L122 100" stroke={dark} strokeWidth="2" />
    <line x1="85" y1="48" x2="85" y2="188" stroke={dark} strokeWidth="3" />
    <rect x="56" y="108" width="20" height="18" rx="2" fill={light} stroke={dark} strokeWidth="2" />
    <rect x="94" y="108" width="20" height="18" rx="2" fill={light} stroke={dark} strokeWidth="2" />
    <circle cx="85" cy="66" r="3" fill={light} /><circle cx="85" cy="88" r="3" fill={light} /><circle cx="85" cy="140" r="3" fill={light} /><circle cx="85" cy="162" r="3" fill={light} />
  </>)
}

function Hanger() {
  return (
    <svg viewBox="0 0 60 26" width="58" height="26" aria-hidden="true">
      <path d="M30 2 a5 5 0 1 1 5 5" fill="none" stroke="#a1a1aa" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 7 L30 14 L4 24 Q30 30 56 24 Z" fill="none" stroke="#71717a" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

function loadCart(): CartItem[] {
  try { const raw = localStorage.getItem('hale-shopify-cart'); return raw ? (JSON.parse(raw) as CartItem[]) : [] } catch { return [] }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [filter, setFilter] = useState<'all' | Cat>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured')
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [selSize, setSelSize] = useState('')
  const [selColor, setSelColor] = useState(0)
  const [selQty, setSelQty] = useState(1)
  const [badgePop, setBadgePop] = useState(0)
  const [toast, setToast] = useState('')
  const [step, setStep] = useState<'cart' | 'form' | 'success'>('cart')
  const [orderNo, setOrderNo] = useState('')
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '' })
  const [formErr, setFormErr] = useState('')
  const [news, setNews] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const cartBtnRef = useRef<HTMLButtonElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ down: boolean; startX: number; scrollLeft: number }>({ down: false, startX: 0, scrollLeft: 0 })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('hale-shopify-lang', lang) } catch { /* ignore */ }
  }, [lang])
  useEffect(() => { try { localStorage.setItem('hale-shopify-cart', JSON.stringify(cart)) } catch { /* ignore */ } }, [cart])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2200); return () => clearTimeout(id) }, [toast])

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)
  const shipping = subtotal === 0 || subtotal >= 200 ? 0 : 12

  const visible = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (filter !== 'all' && p.cat !== filter) return false
      if (query.trim()) {
        const q = query.trim().toLowerCase()
        const name = t(p.nameKey).toLowerCase()
        if (!name.includes(q) && !p.id.includes(q)) return false
      }
      return true
    })
    if (sort === 'asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [filter, query, sort, t])

  const catLabel = (c: Cat) => c === 'leather' ? t('catLeather') : c === 'bomber' ? t('catBomber') : c === 'parka' ? t('catParka') : t('catDenim')
  const unitPrice = (p: Product, sizeLabel: string) => p.price + (p.sizes.find((s) => s.label === sizeLabel)?.delta ?? 0)

  function openProduct(p: Product) {
    setSelected(p); setSelColor(0); setSelQty(1)
    const first = p.sizes.find((s) => !s.out)
    setSelSize(first ? first.label : '')
  }

  function addToCart(p: Product, size: string, colorIdx: number, qty: number) {
    const color = p.colors[colorIdx] ?? p.colors[0]
    const price = unitPrice(p, size)
    const item: CartItem = { id: p.id, size, colorHex: color.hex, colorName: lang === 'ar' ? color.ar : color.en, qty, price }
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === item.id && i.size === item.size && i.colorHex === item.colorHex && i.price === item.price)
      if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + qty }; return next }
      return [...prev, item]
    })
    setBadgePop((n) => n + 1)
    setToast(t('added'))
  }

  function quickAdd(p: Product) {
    const first = p.sizes.find((s) => !s.out)
    if (!first) return
    addToCart(p, first.label, 0, 1)
  }

  function placeOrder() {
    if (!form.name.trim()) { setFormErr(t('errName')); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { setFormErr(t('errEmail')); return }
    if (!form.address.trim()) { setFormErr(t('errAddress')); return }
    if (!form.city.trim()) { setFormErr(t('errCity')); return }
    setFormErr('')
    setOrderNo('HALE-' + String(Math.floor(1000 + Math.random() * 9000)))
    setStep('success')
    setCart([])
  }

  function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(news.trim())) { setNewsMsg(t('newsInvalid')); return }
    setNewsMsg(t('newsSuccess')); setNews('')
  }

  const scrollRail = (dir: number) => railRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  const modalPrice = selected && selSize ? unitPrice(selected, selSize) : selected?.price ?? 0

  return (
    <div className="min-h-screen bg-[#0f0f10] text-zinc-100">
      <div className="bg-[#d4ff3f] px-4 py-2 text-center text-xs font-extrabold uppercase tracking-widest text-black sm:text-sm">{t('announcement')}</div>

      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#0f0f10]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center bg-[#d4ff3f] font-display text-xl font-bold text-black">H</span>
            <span className="font-display text-2xl font-bold tracking-[0.3em]">HALE</span>
            <span className="hidden text-[11px] uppercase tracking-widest text-zinc-500 md:block">{t('brandTag')}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#rail" className="hover:text-[#d4ff3f]">{t('navRail')}</a>
            <a href="#shop" className="hover:text-[#d4ff3f]">{t('navShop')}</a>
            <a href="#about" className="hover:text-[#d4ff3f]">{t('navAbout')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="rounded-full border border-zinc-700 px-3 py-1.5 text-sm font-bold hover:border-[#d4ff3f] hover:text-[#d4ff3f]">{t('langToggle')}</button>
            <button ref={cartBtnRef} onClick={() => { setCartOpen(true); setStep('cart') }} className="relative flex items-center gap-2 rounded-full bg-[#d4ff3f] px-4 py-2 text-sm font-bold text-black hover:bg-[#e2ff70]" aria-label={t('navCart')}>
              <ShoppingBag size={20} weight="bold" />
              <span className="hidden sm:inline">{t('navCart')}</span>
              <span key={badgePop} className={`absolute -top-2 -end-2 grid h-6 w-6 place-items-center rounded-full bg-[#8b7cff] text-xs font-extrabold text-white ring-2 ring-[#0f0f10] ${badgePop ? 'badge-pop' : ''}`}>{count}</span>
            </button>
          </div>
        </div>
      </header>

      <section id="top" className="mx-auto max-w-7xl px-4 pb-6 pt-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#d4ff3f]">{t('heroKicker')}</p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-none sm:text-7xl">{t('heroTitle')}<br /><span className="text-[#8b7cff]">{t('heroTitle2')}</span></h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">{t('heroSub')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rail" className="rounded-full bg-[#d4ff3f] px-6 py-3 font-bold text-black hover:bg-[#e2ff70]">{t('heroCtaBrowse')}</a>
          <a href="#how" className="rounded-full border-2 border-zinc-600 px-6 py-3 font-bold hover:border-[#d4ff3f] hover:text-[#d4ff3f]">{t('heroCtaHow')}</a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[[t('heroStat1'), t('heroStat1Sub')], [t('heroStat2'), t('heroStat2Sub')], [t('heroStat3'), t('heroStat3Sub')]].map(([a, b]) => (
            <div key={a} className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
              <p className="font-display text-lg font-bold sm:text-xl">{a}</p>
              <p className="text-xs text-zinc-400 sm:text-sm">{b}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-bold text-[#d4ff3f]">{t('demoNote')}</p>
      </section>

      <section id="rail" className="border-y border-zinc-800 bg-[#141415] py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">{t('railTitle')}</h2>
              <p className="mt-1 text-zinc-400">{t('railSub')}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => scrollRail(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-zinc-700 hover:border-[#d4ff3f] hover:text-[#d4ff3f]" aria-label="Scroll left"><ArrowLeft size={20} /></button>
              <button onClick={() => scrollRail(1)} className="grid h-10 w-10 place-items-center rounded-full border border-zinc-700 hover:border-[#d4ff3f] hover:text-[#d4ff3f]" aria-label="Scroll right"><ArrowRight size={20} /></button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {([['all', t('filterAll')], ['leather', t('filterLeather')], ['bomber', t('filterBomber')], ['parka', t('filterParka')], ['denim', t('filterDenim')]] as const).map(([v, label]) => (
              <button key={v} onClick={() => setFilter(v)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter === v ? 'bg-[#d4ff3f] text-black' : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'}`}>{label}</button>
            ))}
            <div className="relative w-full sm:w-64">
              <MagnifyingGlass size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} className="w-full rounded-full bg-zinc-800 py-2 ps-10 pe-4 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#d4ff3f]" />
            </div>
            <label className="flex items-center gap-2 text-sm font-bold text-zinc-300">
              {t('sortLabel')}
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full bg-zinc-800 px-3 py-2 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#d4ff3f]">
                <option value="featured">{t('sortFeatured')}</option>
                <option value="asc">{t('sortPriceAsc')}</option>
                <option value="desc">{t('sortPriceDesc')}</option>
              </select>
            </label>
            <span className="text-sm text-zinc-400">{visible.length} {t('showing')}</span>
          </div>

          <div className="mt-8">
            <div className="h-2 rounded-full bg-zinc-700" />
            <div className="rail-glow mx-auto mt-1 h-8 w-3/4 rounded-full bg-gradient-to-r from-[#d4ff3f]/40 via-[#8b7cff]/40 to-[#d4ff3f]/40 blur-xl" />
            <div
              ref={railRef}
              className="rail-scroll -mt-4 flex gap-2 overflow-x-auto pb-2 pt-1"
              onPointerDown={(e) => { dragRef.current = { down: true, startX: e.clientX, scrollLeft: railRef.current?.scrollLeft ?? 0 } }}
              onPointerMove={(e) => { if (dragRef.current.down && railRef.current) railRef.current.scrollLeft = dragRef.current.scrollLeft - (e.clientX - dragRef.current.startX) }}
              onPointerUp={() => { dragRef.current.down = false }}
              onPointerLeave={() => { dragRef.current.down = false }}
            >
              {visible.map((p) => (
                <button key={p.id} onClick={() => openProduct(p)} className="group w-[190px] shrink-0 text-start focus:outline-none" aria-label={t('viewDetails') + ' — ' + t(p.nameKey)}>
                  <div className="garment-sway flex flex-col items-center">
                    <Hanger />
                    <div className="transition-transform group-hover:-translate-y-1"><GarmentArt color={p.colors[0].hex} kind={p.cat} /></div>
                  </div>
                  <div className="mt-1 rounded-xl border border-zinc-800 bg-zinc-900 p-3 text-center group-hover:border-[#d4ff3f]/60">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#d4ff3f]">{catLabel(p.cat)}</p>
                    <p className="font-bold text-white">{t(p.nameKey)}</p>
                    <p className="font-display text-lg font-bold text-white">${p.price}</p>
                    <p className="mt-1 text-xs font-bold text-zinc-400 underline">{t('viewDetails')}</p>
                  </div>
                </button>
              ))}
              {visible.length === 0 && <p className="py-10 text-zinc-300">{t('noResults')}</p>}
            </div>
            <p className="mt-2 text-center text-sm text-zinc-400">{t('railHint')}</p>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="font-display text-3xl font-bold">{t('howTitle')}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[[t('how1Title'), t('how1Text')], [t('how2Title'), t('how2Text')], [t('how3Title'), t('how3Text')]].map(([a, b]) => (
            <div key={a} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"><p className="font-display text-xl font-bold">{a}</p><p className="mt-2 text-zinc-400">{b}</p></div>
          ))}
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-7xl px-4 pb-12">
        <h2 className="font-display text-3xl font-bold">{t('gridTitle')}</h2>
        <p className="mt-1 text-zinc-400">{t('gridSub')}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-sm">
              <button onClick={() => openProduct(p)} className="flex w-full flex-col items-center bg-[#1e1e20] pt-4">
                <Hanger />
                <GarmentArt color={p.colors[0].hex} kind={p.cat} />
              </button>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#d4ff3f]">{catLabel(p.cat)}</p>
                    <h3 className="font-bold">{t(p.nameKey)}</h3>
                    <p className="text-sm text-zinc-400">{t(p.descKey)}</p>
                  </div>
                  <p className="font-display text-xl font-bold">${p.price}</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => quickAdd(p)} className="flex-1 rounded-full bg-[#d4ff3f] py-2.5 text-sm font-bold text-black hover:bg-[#e2ff70]">{t('quickAdd')}</button>
                  <button onClick={() => openProduct(p)} className="rounded-full border-2 border-zinc-600 px-4 py-2.5 text-sm font-bold hover:border-[#d4ff3f]">{t('viewDetails')}</button>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {p.colors.map((c) => <span key={c.hex} className="h-5 w-5 rounded-full border border-zinc-600" style={{ background: c.hex }} title={lang === 'ar' ? c.ar : c.en} />)}
                  <span className="ms-1 text-xs text-zinc-400">{p.sizes.filter((s) => !s.out).map((s) => s.label).join(' · ')}</span>
                </div>
              </div>
            </article>
          ))}
          {visible.length === 0 && <p className="text-zinc-300">{t('noResults')}</p>}
        </div>
      </section>

      <section id="about" className="border-t border-zinc-800 bg-[#141415] py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">{t('aboutTitle')}</h2>
            <p className="mt-3 text-zinc-400">{t('aboutText')}</p>
            <p className="mt-3 text-sm text-zinc-500">{t('shippingNote')}</p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="font-display text-2xl font-bold">{t('newsTitle')}</h3>
            <p className="mt-1 text-sm text-zinc-400">{t('newsSub')}</p>
            <div className="mt-4 flex gap-2">
              <input value={news} onChange={(e) => { setNews(e.target.value); setNewsMsg('') }} placeholder={t('newsPlaceholder')} type="email" className="min-w-0 flex-1 rounded-full bg-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#d4ff3f]" />
              <button onClick={subscribe} className="rounded-full bg-[#8b7cff] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#9d92ff]">{t('newsButton')}</button>
            </div>
            {newsMsg && <p className="mt-2 text-sm font-bold text-[#d4ff3f]">{newsMsg}</p>}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-black py-8 text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-sm">
          <p className="font-display text-xl font-bold tracking-[0.3em] text-white">HALE</p>
          <p>{t('footerShop')} · {t('footerShipping')} · {t('footerHelp')} · {t('footerContact')}</p>
          <p>© 2026 HALE — {t('footerRights')}</p>
        </div>
        <p className="mx-auto mt-4 max-w-7xl px-4 text-xs text-zinc-500">{t('footerNote')}</p>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4" onClick={() => setSelected(null)}>
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-zinc-700 bg-[#171718] p-6 text-zinc-100 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#d4ff3f]">{catLabel(selected.cat)}</p>
                <h3 className="font-display text-3xl font-bold">{t(selected.nameKey)}</h3>
                <p className="font-display text-2xl font-bold text-[#d4ff3f]">${modalPrice}{selSize && selected.sizes.find((s) => s.label === selSize)?.delta ? ` (${selected.sizes.find((s) => s.label === selSize)?.delta! > 0 ? '+' : ''}${selected.sizes.find((s) => s.label === selSize)?.delta} ${selSize})` : ''}</p>
              </div>
              <button onClick={() => setSelected(null)} className="grid h-10 w-10 place-items-center rounded-full bg-zinc-800 hover:bg-zinc-700" aria-label={t('close')}><X size={20} /></button>
            </div>
            <div className="mt-4 flex justify-center rounded-2xl bg-[#1e1e20] py-4">
              <div className="flex flex-col items-center"><Hanger /><GarmentArt color={selected.colors[selColor].hex} kind={selected.cat} large /></div>
            </div>
            <p className="mt-4 text-zinc-400">{t(selected.descKey)}</p>
            <div className="mt-5">
              <p className="font-bold">{t('sizeLabel')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.sizes.map((s) => (
                  <button key={s.label} disabled={s.out} onClick={() => setSelSize(s.label)} className={`h-11 min-w-11 rounded-xl border-2 px-2 font-bold ${s.out ? 'cursor-not-allowed border-zinc-800 text-zinc-600 line-through' : selSize === s.label ? 'border-[#d4ff3f] bg-[#d4ff3f] text-black' : 'border-zinc-600 hover:border-[#d4ff3f]'}`}>{s.label}{s.out ? ` (${t('soldOut')})` : s.delta !== 0 ? ` (${s.delta > 0 ? '+' : ''}$${s.delta})` : ''}</button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="font-bold">{t('colorLabel')}: {lang === 'ar' ? selected.colors[selColor].ar : selected.colors[selColor].en}</p>
              <div className="mt-2 flex gap-2">
                {selected.colors.map((c, i) => (
                  <button key={c.hex} onClick={() => setSelColor(i)} aria-label={lang === 'ar' ? c.ar : c.en} className={`h-10 w-10 rounded-full border-4 ${i === selColor ? 'border-[#d4ff3f]' : 'border-transparent'} ring-1 ring-zinc-600`} style={{ background: c.hex }} />
                ))}
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <p className="font-bold">{t('quantityLabel')}</p>
              <button onClick={() => setSelQty(Math.max(1, selQty - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-zinc-800 ring-1 ring-zinc-600" aria-label="Decrease"><Minus size={16} /></button>
              <span className="font-bold">{selQty}</span>
              <button onClick={() => setSelQty(Math.min(9, selQty + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-zinc-800 ring-1 ring-zinc-600" aria-label="Increase"><Plus size={16} /></button>
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-2 text-sm">
              <div className="rounded-xl bg-zinc-800 p-3"><dt className="font-bold">{t('fabricLabel')}</dt><dd className="text-zinc-400">{t('fabricValue')}</dd></div>
              <div className="rounded-xl bg-zinc-800 p-3"><dt className="font-bold">{t('fitLabel')}</dt><dd className="text-zinc-400">{t('fitValue')}</dd></div>
              <div className="rounded-xl bg-zinc-800 p-3"><dt className="font-bold">{t('careLabel')}</dt><dd className="text-zinc-400">{t('careValue')}</dd></div>
            </dl>
            {!selSize && <p className="mt-3 text-sm font-bold text-red-400">{t('selectSizeFirst')}</p>}
            <button
              disabled={!selSize}
              onClick={() => { if (selected && selSize) { addToCart(selected, selSize, selColor, selQty); setSelected(null) } }}
              className="mt-5 w-full rounded-full bg-[#d4ff3f] py-3.5 font-bold text-black hover:bg-[#e2ff70] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
            >{t('addToCart')} — ${modalPrice * selQty}</button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/70" onClick={() => setCartOpen(false)}>
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col border-s border-zinc-800 bg-[#171718] text-zinc-100 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-zinc-800 p-4">
              <h3 className="font-display text-2xl font-bold">{step === 'success' ? t('orderSuccessTitle') : step === 'form' ? t('checkoutTitle') : t('cartTitle')}</h3>
              <button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-zinc-800" aria-label={t('close')}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {step === 'success' ? (
                <div className="text-center">
                  <p className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#d4ff3f]/20 text-[#d4ff3f]"><Check size={32} weight="bold" /></p>
                  <p className="mt-4 font-bold">{t('orderNumber')}: {orderNo}</p>
                  <p className="mt-2 text-zinc-400">{t('orderSuccessText')}</p>
                  <button onClick={() => { setCartOpen(false); setStep('cart') }} className="mt-6 w-full rounded-full bg-[#d4ff3f] py-3 font-bold text-black">{t('backToShop')}</button>
                </div>
              ) : step === 'form' ? (
                <div className="space-y-3">
                  {([['name', t('checkoutName'), 'text'], ['email', t('checkoutEmail'), 'email'], ['address', t('checkoutAddress'), 'text'], ['city', t('checkoutCity'), 'text']] as const).map(([k, label, type]) => (
                    <label key={k} className="block">
                      <span className="text-sm font-bold">{label}</span>
                      <input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#d4ff3f]" />
                    </label>
                  ))}
                  {formErr && <p className="text-sm font-bold text-red-400">{formErr}</p>}
                  <button onClick={placeOrder} className="w-full rounded-full bg-[#d4ff3f] py-3 font-bold text-black hover:bg-[#e2ff70]">{t('placeOrder')} — ${subtotal + shipping}</button>
                  <button onClick={() => setStep('cart')} className="w-full rounded-full border-2 border-zinc-600 py-2.5 font-bold">{t('continueShopping')}</button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag size={48} className="mx-auto text-zinc-600" />
                  <p className="mt-4 font-bold">{t('cartEmpty')}</p>
                  <p className="text-zinc-400">{t('cartEmptyHint')}</p>
                  <button onClick={() => setCartOpen(false)} className="mt-6 rounded-full bg-[#d4ff3f] px-6 py-3 font-bold text-black">{t('cartBrowse')}</button>
                </div>
              ) : (
                <>
                  <div className="mb-4 rounded-xl bg-zinc-800 p-3 text-sm">
                    <p className="font-bold">{subtotal >= 200 ? t('freeShipReached') : `${t('freeShipProgress')} $${200 - subtotal}`}</p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-700"><div className="h-full bg-[#d4ff3f]" style={{ width: Math.min(100, (subtotal / 200) * 100) + '%' }} /></div>
                  </div>
                  <ul className="space-y-3">
                    {cart.map((item, idx) => {
                      const p = PRODUCTS.find((x) => x.id === item.id)!
                      return (
                        <li key={idx} className="flex gap-3 rounded-2xl bg-zinc-800 p-3">
                          <div className="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#1e1e20]"><div style={{ transform: 'scale(0.42)' }}><GarmentArt color={item.colorHex} kind={p.cat} /></div></div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold">{t(p.nameKey)}</p>
                            <p className="text-xs text-zinc-400">{item.size} · {item.colorName}</p>
                            <p className="font-bold">${item.price}</p>
                            <div className="mt-1 flex items-center gap-2">
                              <button onClick={() => setCart(cart.map((c, i) => i === idx ? { ...c, qty: Math.max(1, c.qty - 1) } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-zinc-900 ring-1 ring-zinc-600" aria-label="Decrease"><Minus size={14} /></button>
                              <span className="font-bold">{item.qty}</span>
                              <button onClick={() => setCart(cart.map((c, i) => i === idx ? { ...c, qty: c.qty + 1 } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-zinc-900 ring-1 ring-zinc-600" aria-label="Increase"><Plus size={14} /></button>
                              <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="ms-auto flex items-center gap-1 text-xs font-bold text-red-400"><Trash size={14} />{t('remove')}</button>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  <button onClick={() => setCart([])} className="mt-3 text-sm font-bold text-zinc-400 underline">{t('clearCart')}</button>
                  <dl className="mt-4 space-y-1 border-t border-zinc-700 pt-4 text-sm">
                    <div className="flex justify-between"><dt>{t('subtotal')}</dt><dd className="font-bold">${subtotal}</dd></div>
                    <div className="flex justify-between"><dt>{t('shipping')}</dt><dd className="font-bold">{shipping === 0 ? t('shippingFree') : '$' + shipping}</dd></div>
                    <div className="flex justify-between text-base"><dt className="font-bold">{t('total')}</dt><dd className="font-bold">${subtotal + shipping}</dd></div>
                  </dl>
                  <button onClick={() => setStep('form')} className="mt-4 w-full rounded-full bg-[#d4ff3f] py-3 font-bold text-black hover:bg-[#e2ff70]">{t('checkout')} — ${subtotal + shipping}</button>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {toast && <p className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#d4ff3f] px-5 py-2.5 font-bold text-black shadow-xl">{toast}</p>}
    </div>
  )
}
