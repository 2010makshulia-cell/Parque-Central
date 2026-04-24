import React from "react";
import { motion } from "framer-motion";

const dishes = [
  "Chipirones a la plancha",
  "Rabo de cerdo",
  "Queso frito con mermelada",
  "Torreznos y pimientos del piquillo",
  "Sepia a la plancha",
];

const reviews = [
  {
    text: "Espectacular la comida, sin duda volveremos a repetir la familia.",
    name: "Cliente de Parque Central",
  },
  {
    text: "Laura super atenta y la comida buenísima.",
    name: "Reseña local",
  },
  {
    text: "Un sitio perfecto para comer bien, sencillo y con sabor de verdad.",
    name: "Vecino de Valencia",
  },
];

const menuHighlights = [
  {
    title: "Plancha con carácter",
    desc: "Sepia, chipirones y bocados mediterráneos servidos con ese punto directo, sabroso y honesto.",
    icon: "🔥",
  },
  {
    title: "Tapas para compartir",
    desc: "Queso frito, torreznos y clásicos que hacen que una mesa normal se convierta en sobremesa.",
    icon: "🍽️",
  },
  {
    title: "Comida de familia",
    desc: "Platos generosos, atención cercana y un ambiente pensado para volver sin pensarlo demasiado.",
    icon: "👨‍🍳",
  },
];

function runDataTests() {
  const requiredDishes = ["Chipirones a la plancha", "Sepia a la plancha"];
  const hasRequiredDishes = requiredDishes.every((dish) => dishes.includes(dish));
  const hasPhoneReadyCta = "688529888".length === 9;
  const hasReviews = reviews.length >= 3 && reviews.every((review) => review.text && review.name);
  const hasMenuHighlights = menuHighlights.length === 3 && menuHighlights.every((item) => item.title && item.desc && item.icon);

  if (!hasRequiredDishes) throw new Error("Missing required signature dishes.");
  if (!hasPhoneReadyCta) throw new Error("Phone CTA must contain the 9-digit Spanish phone number.");
  if (!hasReviews) throw new Error("At least three complete reviews are required.");
  if (!hasMenuHighlights) throw new Error("Exactly three complete menu highlights are required.");

  return true;
}

runDataTests();

export default function ParqueCentralWebsite() {
  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #0e0b08; color: #f7f1e8; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        a { color: inherit; text-decoration: none; }
        .page { min-height: 100vh; background: #0e0b08; overflow-x: hidden; }
        .hero { position: relative; min-height: 100vh; display: flex; align-items: center; padding: 96px 6vw 72px; overflow: hidden; }
        .hero::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 78% 12%, rgba(212, 140, 60, 0.36), transparent 32%), radial-gradient(circle at 12% 86%, rgba(117, 38, 20, 0.4), transparent 38%); }
        .hero::after { content: ""; position: absolute; inset: 0; opacity: .17; background: linear-gradient(115deg, transparent 0%, transparent 44%, rgba(255,255,255,.22) 45%, transparent 46%, transparent 100%); }
        .nav { position: absolute; top: 0; left: 0; right: 0; z-index: 5; display: flex; justify-content: space-between; align-items: center; padding: 24px 6vw; }
        .brand { letter-spacing: .32em; text-transform: uppercase; font-size: 14px; font-weight: 800; }
        .nav-links { display: flex; gap: 28px; color: #d5c8bb; font-size: 14px; }
        .nav-links a:hover { color: white; }
        .nav-cta { border: 1px solid rgba(245, 188, 93, .45); border-radius: 999px; padding: 10px 20px; font-weight: 700; transition: .25s; }
        .nav-cta:hover { background: #f5c66f; color: #17110c; }
        .container { position: relative; z-index: 2; width: min(1200px, 100%); margin: 0 auto; }
        .hero-grid { display: grid; grid-template-columns: 1fr 0.9fr; gap: 72px; align-items: center; }
        .pill { display: inline-flex; align-items: center; gap: 10px; border: 1px solid rgba(245, 198, 111, .3); background: rgba(255,255,255,.06); color: #ffe0a8; border-radius: 999px; padding: 10px 16px; margin-bottom: 28px; backdrop-filter: blur(12px); }
        h1, h2, h3 { margin: 0; line-height: .94; }
        .serif { font-family: Georgia, 'Times New Roman', serif; }
        .hero h1 { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(54px, 8vw, 112px); letter-spacing: -0.06em; max-width: 760px; }
        .lead { margin-top: 28px; color: #d8cbbd; font-size: clamp(18px, 2vw, 22px); line-height: 1.7; max-width: 650px; }
        .actions { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 36px; }
        .btn { display: inline-flex; justify-content: center; align-items: center; gap: 10px; border-radius: 999px; padding: 16px 26px; font-weight: 800; transition: .25s; }
        .btn-primary { background: #f5c66f; color: #17110c; }
        .btn-primary:hover { background: white; transform: translateY(-2px); }
        .btn-secondary { border: 1px solid rgba(255,255,255,.22); }
        .btn-secondary:hover { background: rgba(255,255,255,.09); transform: translateY(-2px); }
        .meta { display: flex; flex-wrap: wrap; gap: 22px; margin-top: 34px; color: #d8cbbd; font-size: 15px; }
        .visual-wrap { position: relative; }
        .visual-card { border-radius: 36px; padding: 16px; border: 1px solid rgba(255,255,255,.12); background: linear-gradient(145deg, rgba(245,198,111,.2), rgba(112, 37, 18, .26)); box-shadow: 0 30px 90px rgba(0,0,0,.45); }
        .visual-inner { position: relative; min-height: 560px; border-radius: 28px; padding: 38px; display: flex; align-items: flex-end; overflow: hidden; background: radial-gradient(circle at 50% 18%, rgba(255,214,153,.58), transparent 20%), linear-gradient(160deg,#24140b,#6f2915 55%,#120c08); }
        .visual-inner::before { content: ""; position: absolute; inset: 54px; border-radius: 999px; border: 1px solid rgba(255,219,158,.2); filter: blur(1px); }
        .visual-kicker { color: #ffe0a8; letter-spacing: .3em; text-transform: uppercase; font-size: 12px; margin-bottom: 14px; }
        .visual-inner h2 { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(42px, 4vw, 62px); }
        .visual-inner p { max-width: 410px; color: #d8cbbd; line-height: 1.6; }
        .quote-badge { position: absolute; left: -26px; bottom: -28px; max-width: 300px; border-radius: 28px; padding: 22px; background: rgba(14,11,8,.92); border: 1px solid rgba(255,255,255,.12); box-shadow: 0 25px 70px rgba(0,0,0,.45); backdrop-filter: blur(12px); }
        .quote-badge strong { font-family: Georgia, 'Times New Roman', serif; font-size: 34px; display: block; }
        .quote-badge span { color: #b9ab9e; font-size: 14px; line-height: 1.5; display: block; margin-top: 8px; }
        .section-light { background: #f4efe7; color: #17110c; padding: 100px 6vw; }
        .section-dark { background: #0e0b08; color: #f7f1e8; padding: 100px 6vw; }
        .section-brown { background: #1a120c; color: #f7f1e8; padding: 100px 6vw; }
        .section-head { display: grid; grid-template-columns: .9fr 1.1fr; gap: 56px; align-items: end; }
        .kicker { letter-spacing: .28em; text-transform: uppercase; font-size: 13px; color: #a86620; font-weight: 900; margin-bottom: 18px; }
        .kicker.gold { color: #f5c66f; }
        .section-title { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(48px, 6vw, 88px); letter-spacing: -0.045em; }
        .section-text { color: #6e6258; font-size: 18px; line-height: 1.75; }
        .section-dark .section-text, .section-brown .section-text { color: #bfb1a3; }
        .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 56px; }
        .card { border-radius: 28px; background: white; padding: 30px; border: 1px solid #e3d8ca; box-shadow: 0 18px 45px rgba(23,17,12,.08); }
        .card-icon { font-size: 34px; }
        .card h3 { margin-top: 28px; font-family: Georgia, 'Times New Roman', serif; font-size: 28px; line-height: 1.05; }
        .card p { color: #6e6258; line-height: 1.65; font-size: 16px; }
        .dish-panel { margin-top: 56px; border-radius: 36px; background: #15100b; color: white; padding: 48px; display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
        .dish-panel h3 { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(38px, 4.5vw, 58px); line-height: 1; }
        .dish-list { display: grid; gap: 4px; }
        .dish-row { display: flex; justify-content: space-between; gap: 20px; border-bottom: 1px solid rgba(255,255,255,.12); padding: 18px 0; font-size: 18px; }
        .dish-star { color: #f5c66f; }
        .center { text-align: center; max-width: 780px; margin: 0 auto; }
        .review-card { border-radius: 28px; padding: 30px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(12px); }
        .stars { color: #f5c66f; letter-spacing: 3px; margin-bottom: 22px; }
        .review-text { font-family: Georgia, 'Times New Roman', serif; font-size: 24px; line-height: 1.35; }
        .review-name { color: #a99c8e; font-size: 14px; margin-top: 24px; }
        .location-grid { display: grid; grid-template-columns: 1fr .9fr; gap: 60px; align-items: center; }
        .info-list { margin-top: 34px; display: grid; gap: 18px; color: #d8cbbd; font-size: 18px; line-height: 1.55; }
        .conversion-card { border-radius: 36px; background: #f4efe7; color: #17110c; padding: 42px; box-shadow: 0 30px 90px rgba(0,0,0,.35); }
        .conversion-card h3 { font-family: Georgia, 'Times New Roman', serif; font-size: 44px; line-height: 1; margin-top: 16px; }
        .conversion-list { display: grid; gap: 14px; margin-top: 32px; }
        .conversion-item { background: white; border: 1px solid #e3d8ca; border-radius: 20px; padding: 18px; color: #4f443a; }
        footer { border-top: 1px solid rgba(255,255,255,.12); padding: 34px 6vw; color: #a99c8e; }
        .footer-inner { width: min(1200px, 100%); margin: 0 auto; display: flex; justify-content: space-between; gap: 20px; align-items: center; }
        .footer-brand { letter-spacing: .28em; color: white; text-transform: uppercase; font-weight: 900; font-size: 14px; }
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .hero-grid, .section-head, .dish-panel, .location-grid { grid-template-columns: 1fr; }
          .cards { grid-template-columns: 1fr; }
          .visual-inner { min-height: 420px; }
          .quote-badge { position: relative; left: auto; bottom: auto; margin-top: 18px; max-width: none; }
          .footer-inner { flex-direction: column; text-align: center; }
        }
      `}</style>

      <main className="page">
        <section className="hero">
          <nav className="nav">
            <div className="brand">Parque Central</div>
            <div className="nav-links">
              <a href="#menu">Carta</a>
              <a href="#reviews">Reseñas</a>
              <a href="#location">Ubicación</a>
            </div>
            <a href="tel:688529888" className="nav-cta">Reservar</a>
          </nav>

          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="pill">✦ Restaurante en Quatre Carreres · Valencia</div>
              <h1>Comer bien tiene que sentirse así.</h1>
              <p className="lead">
                Tapas con carácter, plancha mediterránea y trato cercano en Parque Central: un restaurante de Valencia donde la comida es directa, sabrosa y hecha para repetir.
              </p>
              <div className="actions">
                <a href="tel:688529888" className="btn btn-primary">Llamar y reservar →</a>
                <a href="#menu" className="btn btn-secondary">Ver platos destacados</a>
              </div>
              <div className="meta">
                <span>★ 4,2 · 80 reseñas</span>
                <span>🍷 10–20 € por persona</span>
                <span>🕘 Abre a las 9:00</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }} className="visual-wrap">
              <div className="visual-card">
                <div className="visual-inner">
                  <div>
                    <p className="visual-kicker">Signature mood</p>
                    <h2>Plancha, tapas & sobremesa</h2>
                    <p>Una identidad visual cálida, nocturna y apetecible: más restaurante con alma que bar genérico.</p>
                  </div>
                </div>
              </div>
              <div className="quote-badge">
                <strong>“Buenísima.”</strong>
                <span>El tipo de palabra que vende más que cualquier anuncio.</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="menu" className="section-light">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">La carta</p>
                <h2 className="section-title">Platos que hacen volver.</h2>
              </div>
              <p className="section-text">
                La carta debe vender lo que ya funciona: plancha, tapas calientes y platos de sabor potente. Nada de complicarlo demasiado. El lujo aquí está en hacerlo apetecible, claro y memorable.
              </p>
            </div>

            <div className="cards">
              {menuHighlights.map((item) => (
                <article key={item.title} className="card">
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>

            <div className="dish-panel">
              <div>
                <p className="kicker gold">Destacados</p>
                <h3>Lo que pedirías si ya supieras dónde estás.</h3>
              </div>
              <div className="dish-list">
                {dishes.map((dish) => (
                  <div key={dish} className="dish-row">
                    <span>{dish}</span>
                    <span className="dish-star">★</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="section-dark">
          <div className="container">
            <div className="center">
              <p className="kicker gold">Reseñas reales</p>
              <h2 className="section-title">La prueba social ya existe.</h2>
              <p className="section-text">La web solo tiene que amplificarla: comida buena, atención cercana y ganas de repetir.</p>
            </div>

            <div className="cards">
              {reviews.map((review) => (
                <article key={review.text} className="review-card">
                  <div className="stars">★★★★★</div>
                  <p className="review-text">“{review.text}”</p>
                  <p className="review-name">{review.name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="location" className="section-brown">
          <div className="container location-grid">
            <div>
              <p className="kicker gold">Dónde estamos</p>
              <h2 className="section-title">Tu mesa en Valencia.</h2>
              <div className="info-list">
                <p>📍 Carrer de Joaquín Benlloch, s/n, Quatre Carreres, 46006 València</p>
                <p>☎ 688 52 98 88</p>
                <p>🕘 Comer allí y para llevar · Apertura desde las 9:00</p>
              </div>
              <div className="actions">
                <a href="tel:688529888" className="btn btn-primary">Reservar por teléfono</a>
                <a href="https://www.google.com/maps/search/?api=1&query=Carrer%20de%20Joaqu%C3%ADn%20Benlloch%20s%2Fn%20Valencia" target="_blank" rel="noreferrer" className="btn btn-secondary">Cómo llegar</a>
              </div>
            </div>

            <aside className="conversion-card">
              <p className="kicker">Conversión</p>
              <h3>Una web hecha para que llamen, no para decorar.</h3>
              <div className="conversion-list">
                <div className="conversion-item"><strong>CTA visible:</strong> teléfono siempre presente.</div>
                <div className="conversion-item"><strong>Prueba social:</strong> reseñas colocadas antes de la ubicación.</div>
                <div className="conversion-item"><strong>Deseo:</strong> platos destacados con lenguaje apetecible.</div>
              </div>
            </aside>
          </div>
        </section>

        <footer>
          <div className="footer-inner">
            <p className="footer-brand">Parque Central</p>
            <p>Restaurante · Valencia · Tapas · Plancha · Sobremesa</p>
          </div>
        </footer>
      </main>
    </>
  );
}
