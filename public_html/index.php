<?php
declare(strict_types=1);

$config = require __DIR__ . '/config/config.php';
$site   = $config['site'];
$social = $config['social'];

$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$host   = $_SERVER['HTTP_HOST'] ?? 'adhisuit.com';
$base   = $scheme . '://' . $host . '/';
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
<meta name="theme-color" content="#0b0d12" />
<title><?= htmlspecialchars($site['name']) ?> — <?= htmlspecialchars($site['tagline']) ?></title>

<meta name="description" content="<?= htmlspecialchars($site['description']) ?>" />
<meta name="author" content="<?= htmlspecialchars($site['author']) ?>" />
<link rel="canonical" href="<?= htmlspecialchars($base) ?>" />

<meta property="og:type" content="website" />
<meta property="og:title" content="<?= htmlspecialchars($site['name']) ?> — <?= htmlspecialchars($site['tagline']) ?>" />
<meta property="og:description" content="<?= htmlspecialchars($site['description']) ?>" />
<meta property="og:url" content="<?= htmlspecialchars($base) ?>" />
<meta property="og:site_name" content="Darshan Ingalagi" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="<?= htmlspecialchars($site['name']) ?> — <?= htmlspecialchars($site['tagline']) ?>" />
<meta name="twitter:description" content="<?= htmlspecialchars($site['description']) ?>" />

<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230b0d12'/><circle cx='16' cy='16' r='6' fill='none' stroke='%23ffb74d' stroke-width='1.4'/><circle cx='16' cy='16' r='2' fill='%23ffb74d'/></svg>" />

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "<?= htmlspecialchars($site['author']) ?>",
  "url": "<?= htmlspecialchars($base) ?>",
  "jobTitle": "Full-Stack Developer · AI/ML",
  "knowsAbout": ["Full-Stack Development", "Artificial Intelligence", "Machine Learning", "DevOps", "Cloud Infrastructure", "Automation"],
  "sameAs": ["https://github.com/<?= htmlspecialchars($social['github']) ?>"]
}
</script>

<link rel="stylesheet" href="css/main.css?v=6" />
<link rel="stylesheet" href="css/animations.css?v=6" />
<link rel="stylesheet" href="css/responsive.css?v=6" />

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" />

<script defer src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
</head>
<body>
<a class="skip-link" href="#system">Skip to content</a>

<canvas id="world" aria-hidden="true"></canvas>

<div id="cursorDot" class="cursor-dot" aria-hidden="true"></div>
<div id="cursorRing" class="cursor-ring" aria-hidden="true"><span class="cursor-label" id="cursorLabel"></span></div>

<nav class="masthead" aria-label="Sections">
  <div class="masthead-mark">Darshan Ingalagi</div>
  <ol class="masthead-menu" id="hudMenu">
    <li data-zone="identity"><span class="m-num">01</span>Identity</li>
    <li data-zone="skills"><span class="m-num">02</span>What I work with</li>
    <li data-zone="work"><span class="m-num">03</span>Selected work</li>
    <li data-zone="lab"><span class="m-num">04</span>AI lab</li>
    <li data-zone="process"><span class="m-num">05</span>How I ship</li>
    <li data-zone="contact"><span class="m-num">06</span>Contact</li>
  </ol>
  <div class="masthead-meta" id="hudClock"><span class="masthead-dot"></span>Open to work · <?= date('Y') ?></div>
</nav>

<main id="system" class="system">

  <!-- HERO -->
  <section class="zone zone-hero" data-zone="hero" data-title="Darshan Ingalagi">
    <div class="hero">
      <div>
        <div class="hero-eyebrow"><span>AI SYSTEM&nbsp;&nbsp;//&nbsp;&nbsp;<?= date('Y') ?></span></div>
        <h1 class="hero-name">
          <span class="hero-line" data-line="first">Darshan</span>
          <span class="hero-line" data-line="last">Ingalagi</span>
        </h1>
        <p class="hero-statement">
          Implementation Engineer (BCA 2026). I ship software that ships, deploy it where it has to live, and stay until it is stable.
        </p>
        <div class="hero-foot">
          <div class="hero-cta">
            <button class="btn btn-primary" data-jump="work"><span class="btn-glyph">▸</span><span class="btn-text">READ THE WORK</span></button>
            <button class="btn btn-ghost"   data-jump="contact"><span class="btn-text">GET IN TOUCH</span></button>
          </div>
          <ul class="hero-meta" aria-label="At a glance">
            <li><span>Role</span><b>Implementation Engineer</b></li>
            <li><span>Discipline</span><b>Full-Stack · AI/ML · DevOps</b></li>
            <li><span>Stack</span><b>Python · React · FastAPI · Docker · K8s</b></li>
            <li><span>Education</span><b>BCA 2026 · CGPA 8.01</b></li>
            <li><span>Based in</span><b>Bengaluru, IN</b></li>
            <li><span>Available</span><b>For full-time roles</b></li>
          </ul>
        </div>
      </div>
      <aside class="hero-side" aria-hidden="true">
        <span class="hero-side-corner tl"></span>
        <span class="hero-side-corner br"></span>
        <img class="hero-side-photo" src="assets/images/mypic.png" alt="" />
        <div class="hero-side-lbl">
          <span>FIG. 01&nbsp;·&nbsp;OPERATOR</span>
          <span>BENGALURU, IN</span>
        </div>
      </aside>
    </div>
    <div class="hero-scroll" aria-hidden="true">SCROLL</div>
  </section>

  <!-- 01 IDENTITY -->
  <section class="zone zone-identity" data-zone="identity" data-title="Identity">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">01&nbsp;&nbsp;//&nbsp;&nbsp;Identity</span>
        <h2 class="zone-title">A <em>short</em> introduction.</h2>
        <p class="zone-sub">An IT student working on the seam between application code and intelligent systems. I treat the data, the model, the API, and the container as one problem.</p>
      </header>
      <div class="identity">
        <div data-reveal data-reveal-delay="1">
          <h3 class="identity-name">Darshan<br/>Ingalagi</h3>
          <ul class="identity-roles">
            <li>Implementation Engineer</li>
            <li>Full-Stack Developer</li>
            <li>AI / ML Developer</li>
            <li>DevOps &amp; Cloud</li>
          </ul>
          <p class="identity-statement">"I don't pick a layer and stay in it. I pick the system and move through every layer it needs — and stay until it runs in production."</p>
          <dl class="identity-meta">
            <div><dt>Based in</dt><dd>Bengaluru, Karnataka, India</dd></div>
            <div><dt>Phone</dt><dd>+91-6362329134</dd></div>
            <div><dt>Currently</dt><dd class="id-online">Open to opportunities</dd></div>
            <div><dt>Looking for</dt><dd>Implementation · Full-time · Internship</dd></div>
            <div><dt>Primary stack</dt><dd>Python · JS · React · FastAPI · Flask · Docker · Kubernetes · Jenkins · AWS</dd></div>
            <div><dt>Education</dt><dd>BCA 2026 · CGPA 8.01</dd></div>
          </dl>

          <div class="experience" data-reveal data-reveal-delay="2">
            <span class="exp-eyebrow">EXPERIENCE</span>
            <ol class="experience-list">
              <li>
                <div class="exp-head"><b>Full Stack Developer Intern</b><span>MMT Softech</span><span>Feb 2026 – Jul 2026</span></div>
                <ul>
                  <li>Built full-stack applications with Python (Flask/FastAPI), authentication, and CRUD workflows.</li>
                  <li>Optimised MongoDB queries and implemented role-based access control for multi-user apps.</li>
                  <li>Tested, debugged, and refined application functionality across backend services and database operations.</li>
                </ul>
              </li>
              <li>
                <div class="exp-head"><b>Full Stack Web Development Intern</b><span>Unified Mentors</span><span>Jul 2025 – Oct 2025</span></div>
                <ul>
                  <li>Built responsive React.js + Tailwind interfaces, improving page performance by 30%.</li>
                  <li>Developed and integrated RESTful APIs using Node.js, Express.js, and MySQL.</li>
                  <li>Debugged application issues across frontend and backend layers, strengthening systematic troubleshooting.</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>
        <aside class="identity-portrait" data-reveal data-reveal-delay="2" aria-label="Portrait of Darshan Ingalagi">
          <span class="identity-portrait-corner tl"></span>
          <span class="identity-portrait-corner br"></span>
          <img class="identity-portrait-photo" src="assets/images/mypic.png" alt="Darshan Ingalagi" />
          <div class="identity-portrait-lbl">
            <span>FIG. 02&nbsp;·&nbsp;OPERATOR</span>
            <span>BENGALURU, IN</span>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <!-- 02 WHAT I WORK WITH -->
  <section class="zone zone-skills" data-zone="skills" data-title="What I work with">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">02&nbsp;&nbsp;//&nbsp;&nbsp;What I work with</span>
        <h2 class="zone-title">Tools, by <em>discipline</em>.</h2>
        <p class="zone-sub">Not a checklist — a working vocabulary. Each tool below has shipped in at least one real project.</p>
      </header>
      <div class="skills-index" data-reveal data-reveal-delay="1">
        <ol class="skills-list" id="skillsList"></ol>
        <aside class="skills-aside">
          "A small set of tools, used well, is worth more than a long list of tools, used once."
        </aside>
      </div>
    </div>
  </section>

  <!-- 03 SELECTED WORK -->
  <section class="zone zone-work" data-zone="work" data-title="Selected work">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">03&nbsp;&nbsp;//&nbsp;&nbsp;Selected work</span>
        <h2 class="zone-title">Four pieces of <em>working</em> software.</h2>
        <p class="zone-sub">Each entry below is a real product, with a real user, running in the real world. Click any to read the case.</p>
      </header>
      <ol class="work-list" id="workList"></ol>
    </div>
  </section>

  <!-- 04 AI LAB -->
  <section class="zone zone-lab" data-zone="lab" data-title="AI lab">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">04&nbsp;&nbsp;//&nbsp;&nbsp;AI lab</span>
        <h2 class="zone-title">A small <em>neural</em> theatre.</h2>
        <p class="zone-sub">Live in your browser. A core, a set of nodes, and signals moving between them — the shape every real model takes, rendered as a quiet object.</p>
      </header>
      <div class="ai-lab" data-reveal data-reveal-delay="1">
        <div class="modal-canvas-wrap" style="position:relative;"><canvas id="aiCanvas" aria-label="Live neural network animation"></canvas></div>
        <aside class="ai-readout" aria-label="AI lab readout">
          <div class="ai-stat"><span>Core</span><strong>Dense · 128 → 64 → 32</strong></div>
          <div class="ai-stat"><span>Active signals</span><strong><span id="aiSignals">8</span></strong></div>
          <div class="ai-stat"><span>Training corpus</span><strong>Project-specific</strong></div>
          <div class="ai-stat"><span>Inference latency</span><strong>≤ 80 ms</strong></div>
          <div class="ai-domain-list">
            <span>· NLP · classification · extraction</span>
            <span>· Recommendation · ranking</span>
            <span>· Anomaly detection · forecasting</span>
            <span>· Computer vision · OCR</span>
          </div>
          <div class="ai-pulse"><span class="masthead-dot"></span>&nbsp; LIVE</div>
        </aside>
      </div>
    </div>
  </section>

  <!-- 05 HOW I SHIP -->
  <section class="zone zone-process" data-zone="process" data-title="How I ship">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">05&nbsp;&nbsp;//&nbsp;&nbsp;How I ship</span>
        <h2 class="zone-title">From <em>commit</em> to production.</h2>
        <p class="zone-sub">A working habit, not a doctrine. The steps repeat because they earn their place every time.</p>
      </header>
      <div class="process" data-reveal data-reveal-delay="1">
        <aside class="process-side">A pipeline is a promise that yesterday's working state survives tomorrow's change.</aside>
        <div class="process-main">
          <div class="pipeline" id="pipeline" aria-hidden="true">
            <svg class="pipeline-svg" viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true">
              <line class="pipeline-rail" x1="40" y1="48" x2="960" y2="48" />
              <g class="pipeline-nodes">
                <g class="pipeline-node" data-step="1">
                  <circle cx="100" cy="48" r="14" />
                  <text x="100" y="52" text-anchor="middle">01</text>
                  <text x="100" y="86" class="pipeline-node-label">WRITE</text>
                </g>
                <g class="pipeline-node" data-step="2">
                  <circle cx="280" cy="48" r="14" />
                  <text x="280" y="52" text-anchor="middle">02</text>
                  <text x="280" y="86" class="pipeline-node-label">TEST</text>
                </g>
                <g class="pipeline-node" data-step="3">
                  <circle cx="460" cy="48" r="14" />
                  <text x="460" y="52" text-anchor="middle">03</text>
                  <text x="460" y="86" class="pipeline-node-label">CTR</text>
                </g>
                <g class="pipeline-node" data-step="4">
                  <circle cx="640" cy="48" r="14" />
                  <text x="640" y="52" text-anchor="middle">04</text>
                  <text x="640" y="86" class="pipeline-node-label">AUTO</text>
                </g>
                <g class="pipeline-node" data-step="5">
                  <circle cx="820" cy="48" r="14" />
                  <text x="820" y="52" text-anchor="middle">05</text>
                  <text x="820" y="86" class="pipeline-node-label">WATCH</text>
                </g>
              </g>
              <g class="pipeline-pulses">
                <circle class="pipeline-pulse" r="5" cy="48" cx="40" />
                <circle class="pipeline-pulse pipeline-pulse--lag" r="3" cy="48" cx="40" />
                <circle class="pipeline-pulse pipeline-pulse--lag2" r="2" cy="48" cx="40" />
              </g>
            </svg>
          </div>
          <ol id="pipelineSteps">
            <li data-step="1"><h4>Write the smallest thing that works</h4><p>A clear interface before an optimised one. Working code I can demo before code I can defend.</p></li>
            <li data-step="2"><h4>Test what the user feels</h4><p>Unit tests catch my mistakes; integration tests catch the system's. I write both, and the second kind more often.</p></li>
            <li data-step="3"><h4>Containerise the unit of work</h4><p>If a service can run on my laptop the same way it runs in production, half of every future bug is gone.</p></li>
            <li data-step="4"><h4>Automate the path to the server</h4><p>Commits trigger builds. Builds pass tests. Tests trigger deploys. The fewer hands that touch it, the fewer hands that break it.</p></li>
            <li data-step="5"><h4>Watch it run</h4><p>Logs, metrics, alerts — the things that tell me, on Monday morning, what the system did while I was asleep.</p></li>
          </ol>
        </div>
      </div>
    </div>
  </section>

  <!-- 06 CONTACT -->
  <section class="zone zone-contact" data-zone="contact" data-title="Contact">
    <div class="zone-wrap">
      <header class="zone-head" data-reveal>
        <span class="zone-eyebrow">06&nbsp;&nbsp;//&nbsp;&nbsp;Contact</span>
        <h2 class="zone-title">A direct <em>line</em>.</h2>
        <p class="zone-sub">I read everything that arrives here. Replies within a working day.</p>
      </header>
      <div class="contact-shell">
        <form class="contact-form" id="contactForm" novalidate data-reveal>
          <div class="form-row"><label for="cname">Name</label><input id="cname" name="name" type="text" autocomplete="name" required maxlength="80" /></div>
          <div class="form-row"><label for="cemail">Email</label><input id="cemail" name="email" type="email" autocomplete="email" required maxlength="120" /></div>
          <div class="form-row"><label for="cmessage">Message</label><textarea id="cmessage" name="message" required rows="6" maxlength="4000"></textarea></div>
          <div class="form-honeypot" aria-hidden="true">
            <label for="company_website">Company website (leave blank)</label>
            <input id="company_website" name="company_website" type="text" tabindex="-1" autocomplete="off" />
          </div>
          <div class="form-actions">
            <button class="btn btn-primary" type="submit" id="contactSubmit"><span class="btn-glyph">⇢</span><span class="btn-text">SEND MESSAGE</span></button>
            <span class="form-status" id="formStatus" role="status"></span>
          </div>
        </form>
        <aside class="contact-channels" data-reveal data-reveal-delay="1">
          <div class="channel"><span class="ch-label">Email</span><a class="ch-value" id="chEmail" href="#">—</a></div>
          <div class="channel"><span class="ch-label">Phone</span><a class="ch-value" id="chPhone" href="#">+91-6362329134</a></div>
          <div class="channel"><span class="ch-label">GitHub</span><a class="ch-value" id="chGithub" target="_blank" rel="noopener" href="#">github.com/—</a></div>
          <div class="channel"><span class="ch-label">LinkedIn</span><a class="ch-value" id="chLinkedin" target="_blank" rel="noopener" href="#">linkedin.com/in/—</a></div>
          <div class="channel"><span class="ch-label">Based in</span><span class="ch-value">Bengaluru, Karnataka, India</span></div>
        </aside>
      </div>
    </div>
  </section>

  <footer class="system-foot">
    <span>© <?= date('Y') ?> DARSHAN INGALAGI</span>
    <span class="foot-sep">/</span>
    <span>SET IN GARAMOND</span>
    <span class="foot-sep">/</span>
    <span>OPEN TO WORK</span>
  </footer>
</main>

<!-- project modal -->
<dialog id="projectModal" class="project-modal" aria-label="Project detail">
  <button class="modal-close" id="modalClose" aria-label="Close project">×</button>
  <div class="modal-canvas-wrap"><canvas id="modalCanvas" aria-hidden="true"></canvas></div>
  <article class="modal-body">
    <header>
      <div class="modal-id" id="mId">PIECE 000</div>
      <h3 class="modal-title" id="mTitle">—</h3>
    </header>
    <ul class="modal-meta" id="mMeta"></ul>
    <div class="modal-grid">
      <div><h4>The Problem</h4><p id="mProblem">—</p></div>
      <div><h4>The Approach</h4><p id="mSolution">—</p></div>
      <div><h4>The Result</h4><p id="mResult">—</p></div>
    </div>
    <div class="modal-tech" id="mTech"></div>
  </article>
</dialog>

<!-- terminal (easter) -->
<aside id="term" class="term" aria-hidden="true">
  <div class="term-head"><span>NOTES</span><button id="termClose" aria-label="Close notes">×</button></div>
  <div class="term-body" id="termBody"></div>
  <form class="term-form" id="termForm"><span class="term-prompt">›</span><input id="termInput" autocomplete="off" placeholder="type 'help' and press enter" /></form>
</aside>

<script>window.DI_CONFIG = <?= json_encode(['social' => $social, 'site' => ['name' => $site['name'], 'url' => $base, 'tagline' => $site['tagline']]], JSON_UNESCAPED_SLASHES) ?>;</script>
<script defer src="data/skills.js?v=7"></script>
<script defer src="data/projects.js?v=7"></script>
<script defer src="js/cursor.js?v=7"></script>
<script defer src="js/three-scene.js?v=7"></script>
<script defer src="js/ai-lab.js?v=7"></script>
<script defer src="js/skills.js?v=7"></script>
<script defer src="js/projects.js?v=7"></script>
<script defer src="js/navigation.js?v=7"></script>
<script defer src="js/animations.js?v=7"></script>
<script defer src="js/pipeline.js?v=7"></script>
<script defer src="js/easter.js?v=7"></script>
<script defer src="js/main.js?v=7"></script>
</body>
</html>