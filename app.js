const projects = [
  {
    id: 'compliance', title: 'Compliance HRMS',
    summary: 'Employee requests, organizational APIs, and Angular workflows for an enterprise HR platform.',
    description: 'Professional contributions at UniPay across a NestJS backend and Angular interfaces, supporting employee requests, organizational structures, and HR handover workflows.',
    tags: ['NestJS', 'Angular', 'PostgreSQL', 'TypeScript'],
    context: 'UniPay · Full Stack Developer', date: 'Jul 2026–Present',
    screenshot: 'assets/compliance-requests.webp',
    screenshotAlt: 'Compliance HRMS all-requests board with Arabic navigation, filters, and request status columns',
    features: [
      'Implement employee-request controls with line-item validation, persisted request codes, and access scoped to assigned legal entities.',
      'Develop Group and Branch management APIs for organizational structures and legal-entity workflows.',
      'Build insurance, financial, and contract handover workflows with dynamic receipt entries and request-history views.',
      'Integrate Angular detail screens and status actions using typed payloads, Signals, RxJS, loading/error states, and Arabic/English labels.'
    ],
    logic: 'Implement business rules and DTO validation in NestJS APIs for employee requests, organizational management, and handover processes.',
    data: 'Maintain data-access layers with TypeORM and PostgreSQL alongside MongoDB repositories. Use Redis within the platform stack.',
    auth: 'Apply role-based permissions and legal-entity access checks to control which organizational data a user can access.',
    frontend: 'Build Angular request-management screens, detail panels, and handover forms. Use Signals and RxJS to connect typed API models with validation and request history.',
    model: 'Employee requests · Legal entities · Groups · Branches · Handover receipts',
  },
  {
    id: 'hrpsi', title: 'HRPSI',
    summary: 'Authentication, token management, and employee-data services for an HR and payroll system.',
    description: 'Backend development at UniPay for HRPSI, a human resources and payroll system. Contributions focus on authentication, employee-data workflows, validation, and consistent API responses.',
    tags: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Docker'],
    context: 'UniPay · Full Stack Developer', date: 'Jul 2026–Present',
    features: [
      'Develop login, device-registration, and refresh-token flows with middleware and Redis-backed token management.',
      'Build employee Excel import/export, pagination, search, validation, and legal-entity access checks.',
      'Enhance employee field groups, option mapping, API validation, and standardized global response handling.'
    ],
    logic: 'Develop NestJS and TypeScript services with DTO validation, middleware, standardized responses, and Swagger API documentation.',
    data: 'Work with PostgreSQL and TypeORM entities and migrations, MongoDB repositories, Redis token storage, and BullMQ in the platform stack. Docker is part of the project tooling.',
    auth: 'Implement login, registered-device, and refresh-token workflows. Enforce role and legal-entity restrictions on protected data.',
    model: 'Employees · Field groups · Legal entities · Devices · Tokens',
    visual: `<div class="mini-ui"><div class="mini-heading"><span class="mini-icon">H</span>HRPSI<span class="mini-right">UNIPAY</span></div><div class="mini-table"><div class="mini-row"><span>Identity</span><span class="mini-muted">Login & refresh</span><span class="mini-pill">JWT / Redis</span></div><div class="mini-row"><span>Employees</span><span class="mini-muted">Import & export</span><span class="mini-pill">Validated</span></div><div class="mini-row"><span>Data access</span><span class="mini-muted">Roles & entities</span><span class="mini-pill">Scoped</span></div></div><div class="mini-end"><span>NestJS / TypeORM</span><span>Professional work</span></div></div>`
  },
  {
    id: 'restaurant', title: 'Restaurant Management System',
    summary: 'One backend for orders, menus, reservations, and inventory.',
    description: 'A restaurant operations backend that brings daily workflows together through REST APIs, with controlled access for admins, staff, and customers.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT / RBAC'],
    context: 'Code Alpha · Backend project', date: 'Jul–Aug 2024',
    repository: 'https://github.com/Mo7amed-Ali186/Restaurant-Management-System',
    features: ['Manage menus, orders, inventory, and reservations through REST endpoints.', 'Use JWT authentication and role-based access for admin, staff, and customer workflows.', 'Generate operational reports with MongoDB aggregation pipelines.'],
    logic: 'Organize the API around restaurant workflows, with routes and controllers for menu, order, reservation, and inventory resources.',
    data: 'Model operational records in MongoDB and use aggregation pipelines to turn order data into reports.',
    auth: 'JWT identifies the user. Role-based authorization controls access to protected operations.',
    model: 'Users · Menu items · Orders · Reservations · Inventory',
    visual: `<div class="mini-ui"><div class="mini-heading"><span class="mini-icon">R</span>Restaurant operations<span class="mini-right">REST API</span></div><div class="mini-table"><div class="mini-row"><span class="mini-muted">RESOURCE</span><span class="mini-muted">WORKFLOW</span><span class="mini-muted">ACCESS</span></div><div class="mini-row"><span>Orders</span><span class="mini-muted">Create & manage</span><span class="mini-pill">Protected</span></div><div class="mini-row"><span>Inventory</span><span class="mini-muted">Track stock</span><span class="mini-pill">Staff</span></div><div class="mini-row"><span>Reservations</span><span class="mini-muted">Manage bookings</span><span class="mini-pill">Protected</span></div></div><div class="mini-end"><span>Node.js / Express.js</span><span>MongoDB</span></div></div>`
  },
  {
    id: 'event', title: 'Event Registration System',
    summary: 'Event management, registrations, and participation in one place.',
    description: 'A RESTful backend for managing the event lifecycle and tracking registrations, giving event information and participation records a clear structure.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    context: 'Code Alpha · Backend project', date: 'Jul–Aug 2024',
    repository: 'https://github.com/Mo7amed-Ali186/Event-Registration-System',
    features: ['Create, update, and remove events through authenticated REST APIs.', 'Track event registrations and participant information.', 'Connect registration records with events to support participation management.'],
    logic: 'Organize event lifecycle and registration operations as RESTful resources in a client-server application.',
    data: 'Use MongoDB schemas and CRUD operations for event and registration records.',
    auth: 'Use JWT authentication to protect event and participant workflows.',
    model: 'Events · Registrations · Participants',
    visual: `<div class="mini-ui"><div class="mini-heading"><span class="mini-icon">E</span>Event registration<span class="mini-right">RESOURCE MAP</span></div><div class="event-grid"><div class="calendar-date">EVENT<strong>◎</strong></div><div><div class="event-name">Event lifecycle</div><span class="event-meta">Create · Update · Manage</span><div class="event-progress"><span></span></div><span class="event-meta">Registration & participation tracking</span></div></div><div class="mini-end"><span>events / registrations</span><span>MongoDB</span></div></div>`
  },
  {
    id: 'commerce', title: 'E-commerce System',
    summary: 'Product, order, and user APIs with authenticated access.',
    description: 'An e-commerce backend covering product, cart, order, user, and payment workflows, with JWT authorization, MongoDB indexing, and Docker tooling.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Docker'],
    context: 'Route Academy · Training project', date: 'Oct 2023–Feb 2024',
    repository: 'https://github.com/Mo7amed-Ali186/E_COMMERCE',
    features: ['Expose REST APIs for products, carts, orders, users, and payment workflows.', 'Support authenticated access using JWT authorization.', 'Apply schema and indexing improvements to support backend query performance.'],
    logic: 'Structure backend services around products, orders, and users, keeping application responsibilities focused on each domain.',
    data: 'Design MongoDB schemas and improve indexes around query patterns for core application resources.',
    auth: 'JWT authorization supports authenticated user workflows and access to application resources.',
    model: 'Users · Products · Carts · Orders · Payments',
    visual: `<div class="entity-diagram"><div class="entity-table"><strong>products</strong><span>_id</span><span>name</span><span>price</span><span>stock</span></div><div class="entity-relation"></div><div class="entity-table"><strong>orders</strong><span>_id</span><span>user</span><span>items</span><span>status</span></div></div>`
  },
  {
    id: 'jobs', title: 'Job Board Platform',
    summary: 'Backend services that connect job listings with applications.',
    description: 'A job search backend with REST APIs for posting jobs, managing applications, and organizing user information.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT / RBAC'],
    context: 'Route Academy · Training project', date: 'Oct 2023–Feb 2024',
    repository: 'https://github.com/Mo7amed-Ali186/CodeAlpha_Project/tree/main/JobBoardPlatform',
    features: ['Manage job postings through backend services.', 'Connect job applications to the relevant listings and users.', 'Expose RESTful interfaces for job, application, and user operations.'],
    logic: 'Separate job, application, and user operations into focused backend resources.',
    data: 'Represent jobs, users, and application records in MongoDB to support the core job search workflow.',
    auth: 'Use JWT and role-based access for recruiter and candidate operations.',
    model: 'Users · Jobs · Applications',
    visual: `<div class="mini-ui"><div class="mini-heading"><span class="mini-icon">J</span>Job board resources<span class="mini-right">REST API</span></div><div class="job-row"><div><strong>Job postings</strong><span>Create & manage listings</span></div><div class="job-count">jobs</div></div><div class="job-row"><div><strong>Applications</strong><span>Connect people & opportunities</span></div><div class="job-count">apply</div></div></div>`
  }
];

const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
let lastProjectTrigger;
let projectOrigin = '#projects';

function renderProjects() {
  grid.innerHTML = projects.map(project => `
    <article class="project-card">
      ${project.screenshot
        ? `<button class="project-image-button" data-project="${project.id}" aria-label="View ${project.title} screenshot and details"><span class="system-screenshot"><img src="${project.screenshot}" alt="${project.screenshotAlt}" width="2048" height="1330" loading="lazy"></span><span class="screenshot-action">View screenshot</span></button>`
        : `<div class="project-visual ${project.id}" aria-hidden="true">${project.visual}<span class="illustration-note">Concept illustration</span></div>`}
      <div class="project-body">
        <div class="project-card-meta"><span class="project-category">${project.context}</span><span>${project.date}</span></div>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="tags">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
        <div class="project-bottom">
          ${project.repository
            ? `<a class="project-link" href="${project.repository}" target="_top" rel="noreferrer" aria-label="View ${project.title} on GitHub">View project <span>GitHub</span></a><button class="detail-button" data-project="${project.id}" aria-label="View ${project.title} details">Details <span aria-hidden="true">+</span></button>`
            : `<button class="project-link contribution-button" data-project="${project.id}" aria-label="View ${project.title} contribution">View contribution</button><span class="company-project-label">UniPay</span>`}
        </div>
      </div>
    </article>`).join('');
}

function showProject(project) {
  dialogContent.innerHTML = `<div class="dialog-main">
    <div class="project-category">${project.context}</div>
    <h2 id="dialog-title">${project.title}</h2>
    <p class="dialog-summary">${project.description}</p>
    <div class="tags">${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
    <div class="dialog-tabs" role="tablist" aria-label="Project information">
      <button class="dialog-tab" id="overview-tab" role="tab" aria-selected="true" aria-controls="overview-panel" tabindex="0">Overview</button>
      <button class="dialog-tab" id="engineering-tab" role="tab" aria-selected="false" aria-controls="engineering-panel" tabindex="-1">Engineering</button>
    </div>
    <section class="tab-panel" id="overview-panel" role="tabpanel" aria-labelledby="overview-tab" tabindex="0">
      ${project.screenshot ? `<figure class="project-screenshot"><div class="system-screenshot"><img src="${project.screenshot}" alt="${project.screenshotAlt}" width="2048" height="1330"></div><figcaption>Compliance HRMS · All requests board</figcaption></figure>` : ''}
      <h3>My work</h3><ul class="feature-list">${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul><div class="project-context"><span>${project.context}</span><span>${project.date}</span></div>
    </section>
    <section class="tab-panel" id="engineering-panel" role="tabpanel" aria-labelledby="engineering-tab" tabindex="0" hidden><div class="engineering-grid"><div><h3>API organization</h3><p>${project.logic}</p></div><div><h3>Data approach</h3><p>${project.data}</p></div>${project.auth ? `<div><h3>Authentication & access</h3><p>${project.auth}</p></div>` : ''}${project.frontend ? `<div><h3>Frontend contribution</h3><p>${project.frontend}</p></div>` : ''}</div><div class="domain-model"><h3>Core resources</h3><code>${project.model}</code></div></section>
    ${project.repository
      ? `<a class="repo-placeholder repo-link" href="${project.repository}" target="_top" rel="noreferrer"><span>View GitHub repository<small>${new URL(project.repository).pathname.slice(1)}</small></span><span class="profile-action">Open GitHub</span></a>`
      : '<div class="repo-placeholder"><span>Company project repository<small>Exact repository URL to be added</small></span><span class="pending-label">URL pending</span></div>'}
  </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
}

function syncRoute() {
  const match = location.hash.match(/^#project\/([a-z]+)$/);
  const project = match && projects.find(item => item.id === match[1]);
  if (project) {
    showProject(project);
  } else if (dialog.open) {
    dialog.close();
  }
}

function closeProject() {
  if (location.hash.startsWith('#project/')) {
    history.replaceState(null, '', projectOrigin);
  }
  if (dialog.open) dialog.close();
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger) return;
  event.preventDefault();
  lastProjectTrigger = trigger;
  projectOrigin = location.hash && !location.hash.startsWith('#project/')
    ? location.hash
    : `#${trigger.closest('section')?.id || 'projects'}`;
  const project = projects.find(item => item.id === trigger.dataset.project);
  history.pushState(null, '', `#project/${project.id}`);
  showProject(project);
});

dialog.addEventListener('click', event => {
  if (event.target.closest('.close-dialog')) closeProject();
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeProject();
  }
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectTab(tab);
});

function selectTab(selectedTab) {
  dialog.querySelectorAll('[role="tab"]').forEach(tab => {
    const active = tab === selectedTab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}

dialog.addEventListener('keydown', event => {
  if (!event.target.matches('[role="tab"]')) return;
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(event.target);
  let nextTab;
  if (event.key === 'ArrowRight') nextTab = tabs[(index + 1) % tabs.length];
  if (event.key === 'ArrowLeft') nextTab = tabs[(index + tabs.length - 1) % tabs.length];
  if (event.key === 'Home') nextTab = tabs[0];
  if (event.key === 'End') nextTab = tabs[tabs.length - 1];
  if (nextTab) {
    event.preventDefault();
    selectTab(nextTab);
    nextTab.focus();
  }
});

dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  document.body.classList.remove('modal-open');
  if (lastProjectTrigger?.isConnected) lastProjectTrigger.focus({preventScroll:true});
});
window.addEventListener('hashchange', syncRoute);
window.addEventListener('popstate', syncRoute);

const sidebar = document.querySelector('.sidebar');
const menuToggle = document.querySelector('.menu-toggle');
function closeMenu() {
  sidebar.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}
menuToggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
window.matchMedia('(max-width: 800px)').addEventListener('change', closeMenu);
document.querySelectorAll('.nav-links a, .identity').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('menu-open')) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!sidebar.contains(event.target)) closeMenu();
});

const navigationLinks = [...document.querySelectorAll('.nav-links a')];
const sections = [...document.querySelectorAll('main > section[id]')];
function updateActiveNavigation() {
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
  const currentSection = atPageEnd
    ? sections[sections.length - 1]
    : [...sections].reverse().find(section => section.getBoundingClientRect().top <= 160) || sections[0];
  navigationLinks.forEach(link => {
    const active = link.hash === `#${currentSection.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveNavigation, {passive:true});
updateActiveNavigation();

const emailDialog = document.querySelector('#email-dialog');
const emailInput = document.querySelector('#email-to-copy');
const copyStatus = document.querySelector('#copy-status');
let emailTrigger;

document.querySelectorAll('[data-email]').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.preventDefault();
    emailTrigger = trigger;
    copyStatus.textContent = '';
    emailDialog.showModal();
    document.body.classList.add('modal-open');
    closeMenu();
  });
});

document.querySelector('#close-email').addEventListener('click', () => emailDialog.close());
emailDialog.addEventListener('click', event => {
  if (event.target !== emailDialog) return;
  const bounds = emailDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) emailDialog.close();
});
emailDialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  emailTrigger?.focus({preventScroll:true});
});

document.querySelector('#copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailInput.value);
    copyStatus.textContent = 'Email address copied.';
  } catch {
    emailInput.focus();
    emailInput.select();
    copyStatus.textContent = 'Email selected. Use your device’s copy command.';
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderProjects();
syncRoute();
