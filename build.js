const fs = require('fs');

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Amedée Dzessou | Directeur Artistique & Identité de Marque</title>
    <meta name="description" content="Portfolio d'Amedée Dzessou (Medz), Directeur Artistique spécialisé en identité de marque basé à Lomé, Togo.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Syne:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --c-accent: #FFC100;
            --c-bg: #111111;
            --c-surface: #1A1A1A;
            --c-text-primary: #F0F0F0;
            --c-text-muted: #888888;
            --c-border: #2A2A2A;
            
            --f-display: 'Syne', sans-serif;
            --f-body: 'DM Sans', sans-serif;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; cursor: none; }

        body {
            background-color: var(--c-bg);
            color: var(--c-text-primary);
            font-family: var(--f-body);
            font-size: 16px;
            line-height: 1.6;
            overflow-x: hidden;
            scroll-behavior: smooth;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        
        body.modal-open { overflow: hidden; }

        ::selection { background-color: var(--c-accent); color: var(--c-bg); }

        .grain {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            pointer-events: none; z-index: 9999; opacity: 0.03;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .cursor-dot {
            position: fixed; top: 0; left: 0; width: 10px; height: 10px;
            background-color: var(--c-accent); border-radius: 50%;
            transform: translate(-50%, -50%); pointer-events: none; z-index: 10000;
            transition: width 0.3s ease, height 0.3s ease, background-color 0.3s ease, border 0.3s ease;
        }

        .cursor-dot.hover {
            width: 50px; height: 50px; background-color: transparent;
            border: 1px solid var(--c-accent); backdrop-filter: invert(10%);
        }

        h1, h2, h3, h4, h5, h6 { font-family: var(--f-display); font-weight: 700; line-height: 1.1; }
        a { color: inherit; text-decoration: none; }

        .container { max-width: 1400px; margin: 0 auto; padding: 0 5vw; }
        section { padding: 15vh 0; }

        /* Lang Switcher */
        .lang-switcher {
            position: fixed; top: 2rem; right: 5vw; z-index: 100;
            display: flex; gap: 1rem; font-family: var(--f-display); font-weight: 600;
        }
        .lang-btn {
            background: none; border: none; color: var(--c-text-muted);
            font-size: 1rem; text-transform: uppercase; transition: color 0.3s;
        }
        .lang-btn.active { color: var(--c-accent); }
        .lang-btn:hover { color: var(--c-text-primary); }

        /* Hero */
        .hero { min-height: 100vh; display: flex; align-items: center; position: relative; }
        .hero-content { max-width: 900px; }
        .location {
            font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em;
            color: var(--c-accent); margin-bottom: 2rem; display: inline-block;
            border: 1px solid var(--c-border); padding: 0.5rem 1rem; border-radius: 100px;
        }
        .title { font-size: clamp(4rem, 12vw, 9rem); letter-spacing: -0.03em; margin-bottom: 1rem; text-transform: uppercase; line-height: 0.9; }
        .subtitle { font-size: clamp(1.5rem, 3vw, 2.5rem); font-weight: 500; color: var(--c-text-muted); margin-bottom: 2rem; font-family: var(--f-display); }
        .punchline { font-size: 1.25rem; max-width: 500px; margin-bottom: 4rem; color: var(--c-text-primary); }
        .cta-btn {
            display: inline-block; padding: 1.25rem 2.5rem; background-color: transparent;
            color: var(--c-text-primary); border: 1px solid var(--c-border); font-weight: 500;
            text-transform: uppercase; letter-spacing: 0.05em; font-size: 0.9rem;
            transition: all 0.4s ease; position: relative; overflow: hidden; border-radius: 100px;
        }
        .cta-btn::before {
            content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background-color: var(--c-accent); transform: translateY(100%); transition: transform 0.4s ease; z-index: -1; border-radius: 100px;
        }
        .cta-btn:hover { color: var(--c-bg); border-color: var(--c-accent); }
        .cta-btn:hover::before { transform: translateY(0); }

        /* About */
        .about { background-color: var(--c-surface); border-top: 1px solid var(--c-border); border-bottom: 1px solid var(--c-border); }
        .about-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 6rem; align-items: start; }
        .about-text { font-size: clamp(1.5rem, 3vw, 2.5rem); line-height: 1.4; font-family: var(--f-display); color: var(--c-text-primary); font-weight: 500; }
        .about-text span { color: var(--c-text-muted); }
        .about-stats { display: flex; flex-direction: column; gap: 3rem; padding-top: 1rem; border-top: 1px solid var(--c-border); }
        .stat { display: flex; align-items: baseline; gap: 2rem; }
        .stat-num { font-family: var(--f-display); font-size: clamp(3rem, 5vw, 4.5rem); color: var(--c-accent); font-weight: 700; line-height: 1; min-width: 80px; }
        .stat-label { font-size: 1rem; color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.05em; line-height: 1.4; }

        /* Work */
        .section-title {
            font-size: 1rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--c-text-muted);
            margin-bottom: 6rem; border-bottom: 1px solid var(--c-border); padding-bottom: 1.5rem; display: flex; align-items: center;
        }
        .section-title::before { content: ''; display: inline-block; width: 8px; height: 8px; background-color: var(--c-accent); margin-right: 1rem; border-radius: 50%; }
        .work-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3rem; }
        .project-card { position: relative; display: block; transition: transform 0.6s ease; }
        .project-card:nth-child(1) { grid-column: 1 / 8; }
        .project-card:nth-child(2) { grid-column: 9 / 13; margin-top: 15vh; }
        .project-card:nth-child(3) { grid-column: 3 / 11; margin-top: 5vh; }
        .project-card:nth-child(4) { grid-column: 1 / 6; margin-top: 10vh; }
        .project-card:nth-child(5) { grid-column: 7 / 13; margin-top: -5vh; }
        .project-card:nth-child(6) { grid-column: 2 / 9; margin-top: 10vh; }
        .project-visual {
            background-color: var(--c-surface); aspect-ratio: 4/5; width: 100%; position: relative;
            overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--c-border); transition: border-color 0.6s ease;
        }
        .project-card:nth-child(3) .project-visual { aspect-ratio: 16/9; }
        .project-card:nth-child(6) .project-visual { aspect-ratio: 3/2; }
        .visual-placeholder { font-family: var(--f-display); font-size: clamp(6rem, 10vw, 12rem); color: var(--c-bg); opacity: 0.5; transition: color 0.6s ease, transform 0.6s ease; font-weight: 800; }
        .project-info { padding: 1.5rem 0; display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid transparent; transition: border-color 0.6s ease; }
        .project-name { font-size: 1.5rem; font-weight: 600; font-family: var(--f-display); }
        .project-meta { font-size: 0.85rem; color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .project-card:hover { transform: translateY(-15px); }
        .project-card:hover .project-visual { border-color: var(--c-accent); }
        .project-card:hover .visual-placeholder { color: var(--c-accent); transform: scale(1.05); opacity: 1; }
        .project-card:hover .project-info { border-color: var(--c-accent); }

        /* Expertise */
        .expertise { background-color: var(--c-bg); }
        .services-list { list-style: none; border-top: 1px solid var(--c-border); }
        .services-list li {
            font-family: var(--f-display); font-size: clamp(2rem, 5vw, 4.5rem); padding: 2.5rem 0;
            border-bottom: 1px solid var(--c-border); text-transform: uppercase; transition: color 0.4s ease, padding-left 0.4s ease;
            position: relative; font-weight: 600; letter-spacing: -0.02em;
        }
        .services-list li::before {
            content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
            width: 0; height: 4px; background-color: var(--c-accent); transition: width 0.4s ease;
        }
        .services-list li:hover { color: var(--c-accent); padding-left: 4rem; }
        .services-list li:hover::before { width: 2.5rem; }

        /* Contact */
        .contact { text-align: center; padding: 25vh 0 15vh; background-color: var(--c-surface); border-top: 1px solid var(--c-border); }
        .contact-title { font-size: clamp(3rem, 8vw, 7rem); margin-bottom: 5rem; letter-spacing: -0.03em; text-transform: uppercase; }
        .contact-links { display: flex; justify-content: center; gap: 4rem; flex-wrap: wrap; }
        .contact-link { font-size: 1.25rem; text-transform: uppercase; letter-spacing: 0.05em; position: relative; padding-bottom: 0.5rem; font-family: var(--f-display); font-weight: 600; }
        .contact-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 1px; background-color: var(--c-border); transition: background-color 0.3s ease, height 0.3s ease; }
        .contact-link:hover::after { background-color: var(--c-accent); height: 2px; }

        /* Footer */
        .footer { padding: 3rem 0; background-color: var(--c-surface); border-top: 1px solid var(--c-border); }
        .footer-content { display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.05em; }

        /* Animations */
        .fade-up { opacity: 0; transform: translateY(40px); transition: opacity 1s ease, transform 1s ease; }
        .fade-up.visible { opacity: 1; transform: translateY(0); }

        /* Case Study Modal */
        .case-study-modal {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background-color: var(--c-bg); z-index: 2000; overflow-y: auto; overflow-x: hidden;
            opacity: 0; pointer-events: none; transition: opacity 0.5s ease;
        }
        .case-study-modal.active { opacity: 1; pointer-events: auto; }
        
        .cs-nav {
            position: fixed; top: 0; left: 0; width: 100%; padding: 2rem 5vw;
            display: flex; justify-content: space-between; z-index: 2010; mix-blend-mode: difference;
        }
        .cs-back {
            font-family: var(--f-display); font-weight: 600; text-transform: uppercase;
            letter-spacing: 0.05em; color: var(--c-text-muted); transition: color 0.3s;
            background: none; border: none; font-size: 1rem;
        }
        .cs-back:hover { color: var(--c-accent); }
        .cs-counter { font-family: var(--f-display); font-weight: 600; color: var(--c-text-muted); }

        .cs-hero { min-height: 80vh; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 10vh; }
        .cs-title { font-size: clamp(4rem, 10vw, 8rem); text-transform: uppercase; line-height: 0.9; margin-bottom: 2rem; }
        .cs-meta { display: flex; gap: 2rem; color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.05em; font-size: 0.85rem; margin-bottom: 2rem; border-bottom: 1px solid var(--c-border); padding-bottom: 2rem; }
        .cs-tagline { font-size: clamp(1.5rem, 3vw, 2.5rem); font-family: var(--f-display); font-weight: 500; max-width: 900px; }
        .cs-role { margin-top: 2rem; color: var(--c-accent); text-transform: uppercase; letter-spacing: 0.05em; font-size: 0.85rem; }

        .cs-section { padding: 10vh 0; border-top: 1px solid var(--c-border); }
        .cs-label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--c-accent); margin-bottom: 3rem; }
        .cs-text { font-size: 1.25rem; max-width: 800px; line-height: 1.6; }
        .cs-text p { margin-bottom: 1.5rem; }

        .cs-visuals { display: flex; flex-direction: column; gap: 5vh; padding: 10vh 0; }
        .cs-v-block { width: 100%; background-color: var(--c-surface); display: flex; align-items: center; justify-content: center; position: relative; }
        .cs-v-full { aspect-ratio: 16/9; }
        .cs-v-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5vh; background: transparent; }
        .cs-v-grid .cs-v-block { aspect-ratio: 4/5; }
        .cs-v-single { aspect-ratio: 3/2; max-width: 1000px; margin: 0 auto; }
        .cs-v-label { font-family: var(--f-display); color: var(--c-text-muted); text-transform: uppercase; letter-spacing: 0.1em; }
        .cs-caption { margin-top: 1rem; font-size: 0.85rem; color: var(--c-text-muted); text-align: center; }

        .cs-next { padding: 20vh 0; text-align: center; background-color: var(--c-surface); border-top: 1px solid var(--c-border); }
        .cs-next-label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--c-text-muted); margin-bottom: 2rem; }
        .cs-next-title { font-size: clamp(3rem, 8vw, 6rem); font-family: var(--f-display); text-transform: uppercase; transition: color 0.3s; }
        .cs-next-link:hover .cs-next-title { color: var(--c-accent); }

        @media (max-width: 1024px) {
            .about-grid { grid-template-columns: 1fr; gap: 4rem; }
            .work-grid { display: flex; flex-direction: column; gap: 5rem; }
            .project-card:nth-child(n) { margin-top: 0; }
            .services-list li:hover { padding-left: 0; }
            .services-list li:hover::before { width: 0; }
            .cs-v-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
            .stat { flex-direction: column; gap: 0.5rem; }
            .contact-links { flex-direction: column; gap: 2rem; }
            .cursor-dot { display: none; }
            * { cursor: auto !important; }
            .project-info { flex-direction: column; gap: 0.5rem; }
            .cs-meta { flex-direction: column; gap: 0.5rem; }
        }
    </style>
</head>
<body>
    <div class="grain"></div>
    <div class="cursor-dot"></div>

    <div class="lang-switcher">
        <button class="lang-btn active" data-lang="fr">FR</button>
        <button class="lang-btn" data-lang="en">EN</button>
    </div>

    <!-- MAIN PORTFOLIO -->
    <main id="main-portfolio">
        <section id="hero" class="hero">
            <div class="container">
                <div class="hero-content">
                    <p class="location fade-up" data-fr="Lomé, Togo" data-en="Lomé, Togo">Lomé, Togo</p>
                    <h1 class="title fade-up">Amedée<br>Dzessou</h1>
                    <h2 class="subtitle fade-up" data-fr="Directeur Artistique — Identité de Marque" data-en="Art Director — Brand Identity">Directeur Artistique — Identité de Marque</h2>
                    <p class="punchline fade-up" data-fr="Je construis des marques qui ont du sens." data-en="I build brands that mean something.">Je construis des marques qui ont du sens.</p>
                    <div class="fade-up">
                        <a href="#work" class="cta-btn" data-hover data-fr="Voir mon travail" data-en="View my work">Voir mon travail</a>
                    </div>
                </div>
            </div>
        </section>

        <section id="about" class="about">
            <div class="container">
                <div class="about-grid">
                    <div class="about-text fade-up" data-fr="Je ne suis pas un designer générique. Je suis un Directeur Artistique spécialisé dans l'identité de marque — stratégique, visuelle et culturellement ancrée. Mon travail est fondé sur l'intentionnalité, mêlant raffinement éditorial et une touche créative africaine. Actuellement Directeur Artistique Associé chez Maono, et ouvert à des projets freelance sélectionnés." data-en="I am not a generic designer. I am an Art Director specializing in brand identity — strategic, visual, and culturally aware. My work is rooted in intentionality, blending editorial refinement with an African creative edge. Currently Associate Art Director at Maono agency, and open to select freelance projects.">
                        <p>Je ne suis pas un designer générique. Je suis un Directeur Artistique spécialisé dans l'identité de marque — stratégique, visuelle et culturellement ancrée. Mon travail est fondé sur l'intentionnalité, mêlant raffinement éditorial et une touche créative africaine. Actuellement Directeur Artistique Associé chez Maono, et ouvert à des projets freelance sélectionnés.</p>
                    </div>
                    <div class="about-stats fade-up">
                        <div class="stat">
                            <span class="stat-num">7</span>
                            <span class="stat-label" data-fr="Années d'expérience<br>(Autodidacte depuis 2017)" data-en="Years of experience<br>(Autodidact since 2017)">Années d'expérience<br>(Autodidacte depuis 2017)</span>
                        </div>
                        <div class="stat">
                            <span class="stat-num">2</span>
                            <span class="stat-label" data-fr="Pays d'intervention<br>(Togo + France via Malt)" data-en="Countries worked in<br>(Togo + France via Malt)">Pays d'intervention<br>(Togo + France via Malt)</span>
                        </div>
                        <div class="stat">
                            <span class="stat-num">10+</span>
                            <span class="stat-label" data-fr="Marques façonnées<br>& élevées" data-en="Brands shaped<br>& elevated">Marques façonnées<br>& élevées</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="work" class="work">
            <div class="container">
                <h2 class="section-title fade-up" data-fr="Projets Sélectionnés" data-en="Selected Work">Projets Sélectionnés</h2>
                <div class="work-grid">
                    <a href="#" class="project-card fade-up" data-hover data-project="0">
                        <div class="project-visual"><div class="visual-placeholder">K</div></div>
                        <div class="project-info">
                            <h3 class="project-name">Kùmi</h3>
                            <p class="project-meta" data-fr="Identité de Marque • 2023" data-en="Brand Identity • 2023">Identité de Marque • 2023</p>
                        </div>
                    </a>
                    <a href="#" class="project-card fade-up" data-hover data-project="1">
                        <div class="project-visual"><div class="visual-placeholder">S</div></div>
                        <div class="project-info">
                            <h3 class="project-name">Scobox</h3>
                            <p class="project-meta" data-fr="Système Visuel • 2022" data-en="Visual System • 2022">Système Visuel • 2022</p>
                        </div>
                    </a>
                    <a href="#" class="project-card fade-up" data-hover data-project="2">
                        <div class="project-visual"><div class="visual-placeholder">F</div></div>
                        <div class="project-info">
                            <h3 class="project-name">FlitCo Ventures</h3>
                            <p class="project-meta" data-fr="Identité de Marque • 2023" data-en="Brand Identity • 2023">Identité de Marque • 2023</p>
                        </div>
                    </a>
                    <a href="#" class="project-card fade-up" data-hover data-project="3">
                        <div class="project-visual"><div class="visual-placeholder">P</div></div>
                        <div class="project-info">
                            <h3 class="project-name">Proxy Emobility</h3>
                            <p class="project-meta" data-fr="Direction Artistique • 2024" data-en="Art Direction • 2024">Direction Artistique • 2024</p>
                        </div>
                    </a>
                    <a href="#" class="project-card fade-up" data-hover data-project="4">
                        <div class="project-visual"><div class="visual-placeholder">C</div></div>
                        <div class="project-info">
                            <h3 class="project-name">Camp IYF</h3>
                            <p class="project-meta" data-fr="Kit Visuel • 2021" data-en="Visual Kit • 2021">Kit Visuel • 2021</p>
                        </div>
                    </a>
                    <a href="#" class="project-card fade-up" data-hover data-project="5">
                        <div class="project-visual"><div class="visual-placeholder">L</div></div>
                        <div class="project-info">
                            <h3 class="project-name">LG</h3>
                            <p class="project-meta" data-fr="Direction Artistique Campagne • 2022" data-en="Campaign Art Direction • 2022">Direction Artistique Campagne • 2022</p>
                        </div>
                    </a>
                </div>
            </div>
        </section>

        <section id="expertise" class="expertise">
            <div class="container">
                <h2 class="section-title fade-up" data-fr="Expertise" data-en="Expertise">Expertise</h2>
                <ul class="services-list">
                    <li class="fade-up" data-hover data-fr="Identité de Marque" data-en="Brand Identity">Identité de Marque</li>
                    <li class="fade-up" data-hover data-fr="Systèmes Visuels" data-en="Visual Systems">Systèmes Visuels</li>
                    <li class="fade-up" data-hover data-fr="Direction Artistique" data-en="Art Direction">Direction Artistique</li>
                    <li class="fade-up" data-hover data-fr="Kits Visuels Réseaux Sociaux" data-en="Social Media Visual Kits">Kits Visuels Réseaux Sociaux</li>
                </ul>
            </div>
        </section>

        <section id="contact" class="contact">
            <div class="container">
                <div class="contact-content">
                    <h2 class="contact-title fade-up" data-fr="Construisons quelque chose." data-en="Let's build something.">Construisons quelque chose.</h2>
                    <div class="contact-links fade-up">
                        <a href="mailto:medz@email.com" class="contact-link" data-hover>medz@email.com</a>
                        <a href="#" class="contact-link" data-hover data-fr="Profil Malt" data-en="Malt Profile">Profil Malt</a>
                        <a href="#" class="contact-link" data-hover>LinkedIn</a>
                    </div>
                </div>
            </div>
        </section>

        <footer class="footer">
            <div class="container">
                <div class="footer-content">
                    <span>Amedée Dzessou &copy; 2024</span>
                    <span data-fr="Lomé, Togo" data-en="Lomé, Togo">Lomé, Togo</span>
                </div>
            </div>
        </footer>
    </main>

    <!-- CASE STUDY MODAL -->
    <div id="case-study" class="case-study-modal">
        <nav class="cs-nav">
            <button class="cs-back" data-hover data-fr="← Retour aux projets" data-en="← Back to work">← Retour aux projets</button>
            <div class="cs-counter">01 / 06</div>
        </nav>
        
        <div id="cs-content">
            <!-- Content injected via JS -->
        </div>
    </div>

    <script>
        const projects = [
            {
                id: "kumi",
                title: "Kùmi",
                client: "Kùmi",
                industry: { fr: "Culture & Création", en: "Culture & Creative" },
                year: "2023",
                tagline: { fr: "Identité ancrée dans la culture locale pour un rayonnement régional.", en: "Identity rooted in local culture for regional reach." },
                role: { fr: "Direction Artistique — Identité Visuelle", en: "Art Direction — Visual Identity" },
                brief: { fr: "Kùmi avait besoin d'une identité ancrée dans la culture locale, mais conçue pour rayonner à l'échelle régionale et au sein de la diaspora. Le défi était d'éviter les clichés tout en restant authentique.", en: "Kùmi needed an identity rooted in local culture, but designed to shine regionally and within the diaspora. The challenge was to avoid clichés while remaining authentic." },
                approach: { fr: "Nous avons opté pour une direction typographique forte, inspirée des lettrages peints à la main, associée à une palette de couleurs terreuses et vibrantes.", en: "We opted for a strong typographic direction, inspired by hand-painted lettering, paired with an earthy and vibrant color palette." },
                result: { fr: "Une marque qui résonne culturellement, adoptée rapidement par sa cible et qui se démarque dans un paysage créatif saturé.", en: "A brand that resonates culturally, quickly adopted by its target audience, standing out in a saturated creative landscape." }
            },
            {
                id: "scobox",
                title: "Scobox",
                client: "Scobox",
                industry: { fr: "Tech & Logistique", en: "Tech & Logistics" },
                year: "2022",
                tagline: { fr: "Système visuel propre et évolutif pour une startup en croissance.", en: "Clean, scalable visual system for a growing startup." },
                role: { fr: "Identité de Marque — Système Visuel", en: "Brand Identity — Visual System" },
                brief: { fr: "Une startup logistique en pleine croissance nécessitait un système visuel propre et évolutif, capable de s'adapter à de multiples points de contact, du digital aux emballages physiques.", en: "A fast-growing logistics startup needed a clean and scalable visual system capable of adapting to multiple touchpoints, from digital to physical packaging." },
                approach: { fr: "Création d'un système modulaire basé sur des grilles strictes et une typographie utilitaire, reflétant l'efficacité et la précision de leurs services.", en: "Creation of a modular system based on strict grids and utilitarian typography, reflecting the efficiency and precision of their services." },
                result: { fr: "Un déploiement fluide sur tous les supports, renforçant la crédibilité de Scobox auprès de ses partenaires B2B.", en: "A smooth deployment across all media, reinforcing Scobox's credibility with its B2B partners." }
            },
            {
                id: "flitco",
                title: "FlitCo Ventures",
                client: "FlitCo",
                industry: { fr: "Investissement", en: "Investment" },
                year: "2023",
                tagline: { fr: "Autorité et confiance sans la rigidité de la finance traditionnelle.", en: "Authority and trust without the stiffness of traditional finance." },
                role: { fr: "Identité de Marque", en: "Brand Identity" },
                brief: { fr: "FlitCo souhaitait projeter autorité et confiance pour attirer des investisseurs, sans pour autant adopter la rigidité des marques financières traditionnelles.", en: "FlitCo wanted to project authority and trust to attract investors, without adopting the stiffness of traditional financial brands." },
                approach: { fr: "Un équilibre subtil entre un design institutionnel (typographie à empattements moderne) et des accents de couleurs audacieux pour signaler leur approche innovante.", en: "A subtle balance between institutional design (modern serif typography) and bold color accents to signal their innovative approach." },
                result: { fr: "Une identité statutaire qui a aidé FlitCo à sécuriser son premier grand tour de table avec assurance.", en: "A statutory identity that helped FlitCo secure its first major funding round with confidence." }
            },
            {
                id: "proxy",
                title: "Proxy Emobility",
                client: "Proxy",
                industry: { fr: "Mobilité Verte", en: "Green Tech" },
                year: "2024",
                tagline: { fr: "Positionnement accessible et moderne sur le marché panafricain.", en: "Accessible and modern positioning in the Pan-African market." },
                role: { fr: "Identité de Marque — Applications", en: "Brand Identity — Applications" },
                brief: { fr: "Proxy s'introduisait sur un marché où la mobilité électrique était encore peu familière. La marque devait paraître accessible et moderne tout en conservant une forte crédibilité technologique.", en: "Proxy was entering a market where electric mobility was still unfamiliar. The brand needed to appear accessible and modern while maintaining strong technological credibility." },
                approach: { fr: "Un positionnement tourné vers l'avenir, avec une esthétique épurée, des formes fluides évoquant le mouvement, et un ton de voix éducatif et rassurant.", en: "A forward-looking positioning, with a clean aesthetic, fluid shapes evoking movement, and an educational and reassuring tone of voice." },
                result: { fr: "Une adoption facilitée par les utilisateurs locaux et une perception de marque leader sur le segment de la mobilité verte panafricaine.", en: "Facilitated adoption by local users and a perception as a leading brand in the Pan-African green mobility segment." }
            },
            {
                id: "camp",
                title: "Camp IYF",
                client: "IYF",
                industry: { fr: "ONG & Jeunesse", en: "NGO & Youth" },
                year: "2021",
                tagline: { fr: "Énergie et communauté, structurées pour un usage institutionnel.", en: "Energy and community, structured for institutional use." },
                role: { fr: "Identité Visuelle — Branding Événementiel", en: "Visual Identity — Event Branding" },
                brief: { fr: "Créer l'identité visuelle d'un événement jeunesse. Il fallait capturer l'énergie et l'esprit de communauté, tout en restant suffisamment structuré pour une utilisation institutionnelle.", en: "Create the visual identity for a youth event. It had to capture energy and community spirit, while remaining structured enough for institutional use." },
                approach: { fr: "Un système visuel dynamique utilisant des formes géométriques éclatées et une palette de couleurs vives, encadré par des règles de mise en page rigoureuses.", en: "A dynamic visual system using shattered geometric shapes and a bright color palette, framed by rigorous layout rules." },
                result: { fr: "Un kit visuel percutant qui a généré un fort engagement sur les réseaux sociaux et unifié l'expérience sur place.", en: "A striking visual kit that generated strong engagement on social media and unified the on-site experience." }
            },
            {
                id: "lg",
                title: "LG",
                client: "LG",
                industry: { fr: "Électronique Grand Public", en: "Consumer Electronics" },
                year: "2022",
                tagline: { fr: "Adaptation d'un langage de marque global à un contexte local.", en: "Adapting a global brand language to a local context." },
                role: { fr: "Direction Artistique (Collaboration)", en: "Art Direction (Collaboration)" },
                brief: { fr: "Adapter le langage de marque global de LG pour une campagne spécifique au marché local, en assurant la pertinence culturelle sans diluer l'identité mondiale.", en: "Adapt LG's global brand language for a specific local market campaign, ensuring cultural relevance without diluting the global identity." },
                approach: { fr: "Intégration de codes visuels locaux subtils à travers la direction photographique et le stylisme, tout en respectant scrupuleusement les guidelines de la marque mère.", en: "Integration of subtle local visual codes through photographic direction and styling, while strictly respecting the parent brand's guidelines." },
                result: { fr: "Une campagne qui a résonné authentiquement avec les consommateurs locaux, saluée pour son intégration harmonieuse des standards globaux et de la culture locale.", en: "A campaign that resonated authentically with local consumers, praised for its harmonious integration of global standards and local culture." }
            }
        ];

        let currentLang = 'fr';

        document.addEventListener('DOMContentLoaded', () => {
            // Cursor
            const cursor = document.querySelector('.cursor-dot');
            const updateHoverElements = () => {
                document.querySelectorAll('[data-hover], a, button').forEach(el => {
                    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
                    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
                });
            };

            if (window.matchMedia("(pointer: fine)").matches) {
                document.addEventListener('mousemove', (e) => {
                    cursor.style.left = e.clientX + 'px';
                    cursor.style.top = e.clientY + 'px';
                });
                updateHoverElements();
            }

            // Language Switcher
            const langBtns = document.querySelectorAll('.lang-btn');
            const translatableElements = document.querySelectorAll('[data-fr]');

            const setLanguage = (lang) => {
                currentLang = lang;
                langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
                translatableElements.forEach(el => {
                    if (el.dataset[lang]) {
                        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                            el.placeholder = el.dataset[lang];
                        } else {
                            el.innerHTML = el.dataset[lang];
                        }
                    }
                });
                // Update modal if open
                if (document.querySelector('.case-study-modal').classList.contains('active')) {
                    const currentProjIdx = parseInt(document.querySelector('.cs-counter').dataset.idx);
                    renderCaseStudy(currentProjIdx);
                }
            };

            langBtns.forEach(btn => {
                btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
            });

            // Intersection Observer
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.fade-up').forEach((el, i) => {
                if (el.closest('.hero-content')) el.style.transitionDelay = \`\${i * 0.15}s\`;
                observer.observe(el);
            });

            // Case Study Logic
            const modal = document.getElementById('case-study');
            const csContent = document.getElementById('cs-content');
            const backBtn = document.querySelector('.cs-back');
            const counter = document.querySelector('.cs-counter');

            const renderCaseStudy = (index) => {
                const p = projects[index];
                const nextIdx = (index + 1) % projects.length;
                const nextP = projects[nextIdx];
                
                counter.textContent = \`0\${index + 1} / 0\${projects.length}\`;
                counter.dataset.idx = index;

                const l = currentLang;

                csContent.innerHTML = \`
                    <div class="cs-hero">
                        <div class="container">
                            <div class="cs-meta">
                                <span>\${p.client}</span>
                                <span>\${p.industry[l]}</span>
                                <span>\${p.year}</span>
                            </div>
                            <h1 class="cs-title">\${p.title}</h1>
                            <p class="cs-tagline">\${p.tagline[l]}</p>
                            <p class="cs-role">\${p.role[l]}</p>
                        </div>
                    </div>

                    <div class="container">
                        <div class="cs-section">
                            <h3 class="cs-label">\${l === 'fr' ? 'LE BRIEF' : 'THE BRIEF'}</h3>
                            <div class="cs-text"><p>\${p.brief[l]}</p></div>
                        </div>

                        <div class="cs-section">
                            <h3 class="cs-label">\${l === 'fr' ? 'L\\'APPROCHE' : 'THE APPROACH'}</h3>
                            <div class="cs-text"><p>\${p.approach[l]}</p></div>
                        </div>
                    </div>

                    <div class="cs-visuals">
                        <div class="cs-v-block cs-v-full">
                            <span class="cs-v-label">\${l === 'fr' ? 'Système Logo' : 'Logo System'}</span>
                        </div>
                        <div class="container">
                            <div class="cs-v-grid">
                                <div>
                                    <div class="cs-v-block"><span class="cs-v-label">\${l === 'fr' ? 'Couleurs' : 'Colors'}</span></div>
                                    <p class="cs-caption">\${l === 'fr' ? 'Palette de marque' : 'Brand palette'}</p>
                                </div>
                                <div>
                                    <div class="cs-v-block"><span class="cs-v-label">\${l === 'fr' ? 'Typographie' : 'Typography'}</span></div>
                                    <p class="cs-caption">\${l === 'fr' ? 'Hiérarchie typographique' : 'Typographic hierarchy'}</p>
                                </div>
                            </div>
                        </div>
                        <div class="cs-v-block cs-v-single">
                            <span class="cs-v-label">\${l === 'fr' ? 'Applications' : 'Applications'}</span>
                        </div>
                    </div>

                    <div class="container">
                        <div class="cs-section">
                            <h3 class="cs-label">\${l === 'fr' ? 'LE RÉSULTAT' : 'THE RESULT'}</h3>
                            <div class="cs-text"><p>\${p.result[l]}</p></div>
                        </div>
                    </div>

                    <div class="cs-next">
                        <div class="container">
                            <p class="cs-next-label">\${l === 'fr' ? 'PROJET SUIVANT' : 'NEXT PROJECT'}</p>
                            <a href="#" class="cs-next-link" data-hover data-next="\${nextIdx}">
                                <h2 class="cs-next-title">\${nextP.title} →</h2>
                            </a>
                        </div>
                    </div>
                \`;

                updateHoverElements();

                document.querySelector('.cs-next-link').addEventListener('click', (e) => {
                    e.preventDefault();
                    modal.scrollTo({ top: 0, behavior: 'smooth' });
                    setTimeout(() => renderCaseStudy(nextIdx), 300);
                });
            };

            document.querySelectorAll('.project-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    const idx = parseInt(card.dataset.project);
                    renderCaseStudy(idx);
                    modal.classList.add('active');
                    document.body.classList.add('modal-open');
                });
            });

            backBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.classList.remove('modal-open');
            });
        });
    </script>
</body>
</html>`;

fs.writeFileSync('index.html', html);
console.log('index.html written');
