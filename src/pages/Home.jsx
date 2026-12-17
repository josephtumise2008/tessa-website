import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AMAZON, EMAIL, SQUARE, books, media, reviews } from '../data.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function BookCard({ b }) {
  return (
    <article className={'card' + (b.featured ? ' dark' : '')}>
      {b.featured && <div className="badge">BEST GIFT</div>}
      <img src={b.img} alt={b.alt} />
      <h3>{b.title}</h3>
      <div className="meta">{b.meta}</div>
      <p>{b.text}</p>
      <div className="price">{b.price}{b.was && <s>{b.was}</s>}</div>
      <div className="btns">
        {b.featured ? (
          <a href={b.buy} className="b-gold" {...ext}>Buy the bundle from Tessa</a>
        ) : (
          <>
            <a href={b.buy} className="b-navy" {...ext}>Buy from Tessa</a>
            <a href={b.amazon} className="b-line" {...ext}>Amazon</a>
          </>
        )}
      </div>
    </article>
  )
}

function Signup() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Please add me to your mailing list')
    const body = encodeURIComponent(`Hi Tessa, please add ${email} to your mailing list and send me the free coloring page. Thank you!`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }
  return (
    <form onSubmit={submit}>
      <label htmlFor="em" className="sr">Email address</label>
      <input id="em" type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Send my free page</button>
      {sent && <p className="sent">Thank you! Your email app should open so you can send your request to Tessa.</p>}
    </form>
  )
}

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <div className="eyebrow">A faith-inspired fairy tale · Based on a true story</div>
          <h1 className="serif">Every child has an angel watching over them.</h1>
          <p>The Angel Feather by Tessa Dunn follows Princess Elizabeth and Prince Brenner as they discover the guardian angels sent to protect them. A family keepsake for ages 3–7, with a companion coloring book.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <a href={SQUARE.bundle} className="btn btn-gold" style={{ padding: '16px 30px', fontSize: 17 }} {...ext}>Get the storybook + coloring book</a>
            <Link to="/story" className="btn btn-ghost">The true story behind it</Link>
          </div>
          <div className="rating"><span className="s" aria-hidden="true">★★★★★</span><span><strong style={{ color: '#f6efe2' }}>Five-star reviews</strong> from parents and grandparents</span></div>
        </div>
        <div className="hero-art">
          <div className="glow" />
          <img src="/img/angel-feather-cover.jpg" alt="The Angel Feather book cover: a girl and a boy in front of a castle under a blue sky" width="644" height="867" />
        </div>
      </section>
    </>
  )
}

export function HomeBody() {
  return (
    <main>
      <section id="books" className="wrap section">
        <div className="center-head">
          <div className="eyebrow">The books</div>
          <h2>A story to read, and a book to color</h2>
          <p>Order direct from Tessa, or through Amazon in paperback and Kindle.</p>
        </div>
        <div className="grid3">{books.map((b) => <BookCard key={b.id} b={b} />)}</div>
        <div className="trust"><span>Secure checkout by Square</span><span>Paperback &amp; Kindle on Amazon</span><span>A lovely gift for grandchildren</span></div>
        <div className="kindle">Reading on a tablet? <a href={AMAZON.kindle} {...ext}>Get the Kindle edition</a></div>
      </section>

      <section id="story" style={{ background: '#f2eadb' }}>
        <div className="wrap section split">
          <figure className="photo-ileana" style={{ margin: 0 }}>
            <img src="/img/ileana-mother-alexandra.jpg" alt="Princess Ileana of Romania, and later as Mother Alexandra" />
            <figcaption>Princess Ileana of Romania, who became Mother Alexandra</figcaption>
          </figure>
          <div className="txt">
            <div className="eyebrow">Inspired by a true story</div>
            <h2>A princess, an angel, and a promise kept</h2>
            <p>As a girl, Princess Ileana of Romania told of an angel who protected her. She later became Mother Alexandra, who founded the first Orthodox women's monastery in North America.</p>
            <p style={{ marginBottom: 28 }}>Tessa met Mother Alexandra, and that childhood encounter became the heart of The Angel Feather.</p>
            <Link to="/story" className="more">Read the full story →</Link>
          </div>
        </div>
      </section>

      <section id="author" className="wrap section split" style={{ flexWrap: 'wrap-reverse' }}>
        <div className="txt">
          <div className="eyebrow">Meet the author</div>
          <h2>Tessa Dunn</h2>
          <p>A cradle Greek Orthodox Christian from Towson, Maryland, Tessa has called the Charlotte area home since 1985 and now lives in Weddington, North Carolina. She is a mother of three and a proud grandmother.</p>
          <p style={{ marginBottom: 28 }}>After retiring in 2022 from two decades as Vice President of Hiring at Dunn Enterprises, she wrote the story that had been on her heart all her life, hoping to inspire and empower children.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Reading or book signing invitation')}`} className="btn btn-navy">Invite Tessa to read</a>
            <a href="#media" className="btn btn-line">Interviews &amp; podcasts</a>
          </div>
        </div>
        <div className="photo-tessa"><img src="/img/tessa-dunn.jpg" alt="Author Tessa Dunn smiling outdoors" /></div>
      </section>

      <section id="reviews" className="stars reviews">
        <div className="wrap section">
          <div style={{ color: '#f2c46d', fontSize: 30, letterSpacing: 4 }} aria-hidden="true">★★★★★</div>
          <h2>Loved by parents and grandparents</h2>
          <p style={{ fontSize: 18, color: '#d9d2c4', margin: '0 0 44px' }}>What readers are saying on Amazon</p>
          <div className="grid-rev">
            {reviews.map((r) => (
              <figure key={r.name}><blockquote>“{r.quote}”</blockquote><figcaption>{r.name} · Amazon</figcaption></figure>
            ))}
          </div>
          <p style={{ margin: '36px 0 0' }}><a href={AMAZON.reviews} {...ext} style={{ fontWeight: 800 }}>Read all the reviews on Amazon →</a></p>
        </div>
      </section>

      <section id="media" className="wrap section">
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div className="eyebrow">As featured in</div>
          <h2 style={{ fontSize: 46, margin: '12px 0 0' }}>Tessa in the news</h2>
        </div>
        <div className="grid4">
          {media.map((m) => {
            const inner = (<><div className="k">{m.kind}</div><div className="t">{m.title}</div><div className="d">{m.text}</div></>)
            return m.url
              ? <a key={m.title} className="media-card" href={m.url} {...ext}>{inner}</a>
              : <div key={m.title} className="media-card">{inner}</div>
          })}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24, marginTop: 28, fontWeight: 800 }}>
          <a href="https://www.youtube.com/watch?v=pE2FePRzR3U" {...ext} style={{ color: '#0b1a3a' }}>Watch a video interview →</a>
          <a href="https://open.spotify.com/episode/3vkgLKdMRAbnLWLJFD1XlB" {...ext} style={{ color: '#0b1a3a' }}>Listen on Spotify →</a>
        </div>
      </section>

      <section style={{ background: '#f2eadb' }}>
        <div className="wrap" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="signup">
            <div style={{ flex: '1 1 420px', minWidth: 0 }}>
              <h2>A free coloring page for your little one</h2>
              <p>Join Tessa's mailing list and get a printable page from the coloring book, plus news of new books and readings near you.</p>
            </div>
            <Signup />
          </div>
        </div>
      </section>
    </main>
  )
}
