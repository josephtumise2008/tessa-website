import { Link } from 'react-router-dom'

export default function Story() {
  return (
    <main className="article">
      <div className="eyebrow">Inspired by a true story</div>
      <h1>A princess, an angel, and a promise kept</h1>
      <p>The Angel Feather is a fairy tale, but its heart is real. It began with a woman Tessa Dunn was blessed to meet: Mother Alexandra, who was born Princess Ileana of Romania, a daughter of the country's last reigning royal family.</p>
      <figure>
        <img src="/img/ileana-mother-alexandra.jpg" alt="Princess Ileana of Romania, and later as Mother Alexandra" style={{ borderRadius: 16 }} />
        <figcaption>Princess Ileana of Romania, and later in life as Mother Alexandra.</figcaption>
      </figure>

      <h2>The angel who watched over a little princess</h2>
      <p>As a child, Princess Ileana spoke of an angel who came to protect her. She never forgot it. Years later, after leaving Romania and making a new life in America, she gave her life to God as a nun, took the name Mother Alexandra, and founded the first Orthodox women's convent in North America.</p>
      <p>When Tessa heard Mother Alexandra describe that childhood encounter, it stayed with her for the rest of her life. The Angel Feather is her way of passing that story on to a new generation of children.</p>

      <h2>From a true story to a fairy tale</h2>
      <p>In the book, Princess Elizabeth and her younger brother, Prince Brenner, live with their loving family in a castle full of old-world charm and hidden surprises. Through a game of hide and seek and a few frightening moments, they discover that they are never alone: God sends angels to watch over them.</p>
      <p>The story gently teaches children about love, courage, family and prayer, and is meant to be a family keepsake that helps children face life's challenges with faith.</p>

      <h2 id="angels">What the story teaches about guardian angels</h2>
      <ul>
        <li>Every child is given a guardian angel, from the very beginning of life.</li>
        <li>Our guardian angel stays with us and is never reassigned.</li>
        <li>Angels pray for us and help us, especially when we ask.</li>
        <li>Children often feel this comfort more readily than grown-ups do.</li>
      </ul>

      <div className="prayer"><p>“No matter what fears and trials life throws at them, children have angelic guardians watching over them.”</p></div>

      <p style={{ marginTop: 36 }}><Link to="/#books" className="btn btn-navy">Get The Angel Feather</Link></p>
    </main>
  )
}
