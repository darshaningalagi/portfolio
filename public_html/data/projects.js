/**
 * Project archive — selected work.
 * Drawn from the resume. Each project is a system with a real model,
 * a real user, and a real deployment. `scene` keys drive the modal.
 */
window.DI_PROJECTS = [
  {
    id: 'PRJ-01',
    name: 'AERS — AI EMERGENCY RESPONSE',
    year: '2024',
    role: 'Full-Stack · AI',
    scene: 'aers',
    accent: '#7af0c0',
    problem: 'Emergency response relied on operator judgment — triage was inconsistent, dispatch was slow, and hospitals were not pre-selected by distance.',
    solution: 'FastAPI backend with AI-driven triage, WebSocket real-time updates, priority-aware ambulance dispatch, and Streamlit operational dashboards over a synthetic-data simulator.',
    result: '57-test pytest regression suite, containerised with Docker, end-to-end coordination from caller → triage → nearest ambulance → best-fit hospital.',
    tech: ['Python', 'FastAPI', 'Docker', 'pytest', 'WebSockets', 'Streamlit'],
    summary: 'AI-powered emergency response — triage, dispatch, hospital selection, real-time coordination. Containerised, regression-tested.'
  },
  {
    id: 'PRJ-02',
    name: 'AI DISEASE PREDICTION CHATBOT',
    year: '2024',
    role: 'AI / Backend',
    scene: 'analytics',
    accent: '#ffb74d',
    problem: 'Symptom-driven triage lived in doctors\' heads; there was no production-style service that could ingest a free-text complaint and return a likelihood-ranked set of conditions.',
    solution: 'A Flask REST API serving a Random Forest model, with input normalisation on the way in and a web frontend consuming the endpoint on the way out.',
    result: 'A production-style inference surface: typed request, normalised features, model response, frontend consumption. End-to-end runnable on a single host.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'Random Forest', 'REST API'],
    summary: 'A Flask REST API serving a Random Forest classifier — input normalisation, model inference, frontend consumption.'
  },
  {
    id: 'PRJ-03',
    name: 'RENT EASY — PROPERTY RENTAL PLATFORM',
    year: '2025',
    role: 'Full-Stack',
    scene: 'clinic',
    accent: '#ffb74d',
    problem: 'Property rental workflows were fragmented across spreadsheets and chat apps — listings, tenants, payments, and access control had no shared source of truth.',
    solution: 'A REST-driven platform with role-based access control, JWT auth, MongoDB persistence, and a CI-based deployment workflow tied to Git.',
    result: 'A multi-user platform with persistent listings, role-gated operations, and a deploy path that survives branch changes without manual intervention.',
    tech: ['Python', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Git'],
    summary: 'Property rental platform — REST APIs, JWT auth, MongoDB persistence, RBAC, CI-based deployment.'
  },
  {
    id: 'PRJ-04',
    name: 'SHEETFLOW — BUSINESS MANAGEMENT',
    year: '2024',
    role: 'Desktop / Backend',
    scene: 'enterprise',
    accent: '#8a93a4',
    problem: 'Small-business operations tracked inventory and orders in shared Google Sheets, with no database, no OAuth discipline, and no audit trail.',
    solution: 'A desktop application integrating the Google Sheets and Drive APIs with a PostgreSQL backend through SQLAlchemy, gated by OAuth2.',
    result: 'A bridge between a familiar spreadsheet interface and a real database: data flows in, structure flows back, and changes are auditable.',
    tech: ['Python', 'PostgreSQL', 'SQLAlchemy', 'Google Sheets API', 'Google Drive API', 'OAuth2'],
    summary: 'Desktop app bridging Google Sheets/Drive with a PostgreSQL backend — OAuth2, SQLAlchemy, real persistence.'
  }
];