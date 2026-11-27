
// ============================================================
// KIZORA — Career.js
// ============================================================

// Safe localStorage helpers
function localStorageSafeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function localStorageSafeSet(k, v) { try { localStorage.setItem(k, v); } catch { /**/ } }

// ── THEME TOGGLE ──────────────────────────────────────────
const root      = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');

const saved = localStorageSafeGet('kizora-theme');
if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorageSafeSet('kizora-theme', next);
  });
}

// ── SCROLL TO TOP ─────────────────────────────────────────
const scrollToTopBtn = document.getElementById('scrollToTop');
if (scrollToTopBtn) {
  window.addEventListener('scroll', () => {
    scrollToTopBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  scrollToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Everything after DOM ready ─────────────────────────────
const jobDetails = {
   'Software Engineer - JAVA': {
    skills: ['JAVA', 'Hibernate', 'MySQL', 'REST API', 'Agile Development', 'Configuration as Code (CaC)'],
    responsibilities: ['Develop robust backend services and APIs using Java 21, ensuring clean, scalable, and testable code.', 'Implement efficient ORM layers and manage relational data with Hibernate and MySQL, including schema design and query optimization.', 'Build and maintain RESTful APIs for seamless JSON-based data exchange.', 'Collaborate effectively in an agile environment, using GIT for version control and JIRA for task tracking.','Follow DevOps best practices, including Configuration as Code (CaC), continuous integration, unit testing, and code reviews.','Diagnose and resolve issues across services, APIs, and database layers.'],
    requirements: ['Java 21', 'Backend Development', 'RESTful APIs', 'JSON', 'Hibernate', 'MySQL', 'ORM', 'Agile Development', 'GIT', 'JIRA', 'Configuration as Code (CaC)', 'Database Design', 'DevOps Practices', 'Continuous Integration (CI)', 'Unit Testing', 'Code Reviews', 'Troubleshooting', 'API Development']
   
  },
  'Quality Analyst- Automation': {
    responsibilities: ['Develop Test Strategy and Plan for applications in scope of project  ', 'Create detailed, comprehensive and well-structured test plans and test cases ', 'Write, design, and execute automated tests by creating scripts that run test functions automatically', 'Maximize test coverage for the most critical features of the system','Determine the priority for test scenarios and create execution plans to implement the scenarios','Create documentation for automated processes including test plans, test procedures, and test cases'],
    requirements: ['Manual Testing  ', 'Agile SDLC  ', 'Automation Testing ', 'Selenium  ','Cypress ','Playwright  ','UI Test Automation   ','API Testing   ','Postman','REST APIs','TM4J ','Cloud Test Automation','Defect Tracking ','Test Strategy ','Regression Testing ','Integration Testing ','Quality Assurance '],
    skills: ['Automation Testing (Selenium)', 'Rest API automation', 'UI automation', 'Python', ]
  },
  'Sales and Marketing Executive': {
    responsibilities: ['Identify prospective jewelry retailers, brands, and channel partners.', 'Conduct field meetings, product demonstrations, and client presentations.', 'Generate leads through outreach, networking, events, and referrals.', 'Build and manage opportunity pipeline.','Follow through on proposals, negotiations, and closures.','Meet monthly sales and business development targets.','Create compelling sales presentations, use-case pitches, and proposals.','Support campaigns, events, exhibitions, and outreach initiatives.','Gather market intelligence and competitive insights.','Help refine messaging and positioning for different customer segments.','Build trusted relationships with prospects and customers.','Coordinate onboarding and internal follow-ups.','Represent the product professionally in customer-facing interactions and conferences.'],
    requirements: ['Lead Generation ', 'Business Development ', 'Field Sales ', 'B2B Sales ','Client Presentation ','Product Demonstration ','Customer Relationship Management ','Sales Pitching ','Proposal Creation','Negotiation ','Market Research ','Competitive Analysis ','Brand Positioning ','Event Marketing ','Channel Partner Development ','Networking ','MBA Marketing ','Communication Skills '],
    skills: ['Sales & Business Development', 'Lead Generation', 'Client Relationship Management', 'Sales Presentations', 'Networking & Outreach', 'Sales Strategy', 'Communication & Presentation', 'Target Achievement']
  },
  'Python Developer': {
    responsibilities: ['Write efficient, scalable, and maintainable Python code.', 'Work on AWS services like S3, Lambda, SQS, SNS and interacting via code. ', 'Should be able to create production ready microservices with frameworks like FastAPI, Flask.', 'Integrate user-facing elements into applications. ','Participate in the full software development lifecycle: design, develop, test, and deploy.','Collaborate with cross-functional teams in a dynamic environment.','Troubleshoot and debug Python-related issues effectively.','Participate in code reviews and contribute to best practices.'],
    requirements: ['Python 3.8+ ', 'AWS ', 'Amazon S3 ', 'AWS Lambda ','Amazon SQS ','Amazon SNS ','FastAPI ','Flask ', 'Django ','Microservices ','Distributed Computing ','REST APIs ','Cloud Computing ','Object-Oriented Programming (OOP) ','Clean Code Principles ','Database Management ','JavaScript ','HTML5 ','Software Development Lifecycle (SDLC)  ','Code Review  ','Debugging ','Code Reviews ','Google Cloud ','Microsoft Azure '],
    skills: ['Python', 'Lambda functions', 'OOP,SQL/NoSQL', 'Cloud basics']
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // ── HERO CAROUSEL ───────────────────────────────────────
  const track   = document.getElementById('carouselTrack');
  const dots    = document.querySelectorAll('.c-dot');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (track && dots.length) {
    const slides = track.querySelectorAll('.c-slide');
    const total  = slides.length;
    let cur      = 0;
    let timer;

    const goTo = (idx) => {
      cur = ((idx % total) + total) % total;
      track.style.transform = `translateX(-${cur * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === cur));
    };

    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => goTo(cur + 1), 3800);
    };

    prevBtn?.addEventListener('click', () => { goTo(cur - 1); startAuto(); });
    nextBtn?.addEventListener('click', () => { goTo(cur + 1); startAuto(); });
    dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.idx); startAuto(); }));

    // Pause on hover
    const vp = track.closest('.carousel-viewport');
    vp?.addEventListener('mouseenter', () => clearInterval(timer));
    vp?.addEventListener('mouseleave', startAuto);

    // Touch / swipe
    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 38) { goTo(dx < 0 ? cur + 1 : cur - 1); startAuto(); }
    });

    goTo(0);
    startAuto();
  }

  // ── FILTER DROPDOWNS ───────────────────────────────────
  let activeSkill = 'all';
  let activeExp   = 'all';

  function initFilter(pillId, labelId, onSelect) {
    const pill    = document.getElementById(pillId);
    const btn     = pill?.querySelector('.fpill-btn');
    const label   = document.getElementById(labelId);
    const menu    = pill?.querySelector('.fpill-menu');
    if (!pill || !btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = pill.classList.contains('is-open');
      // Close all
      document.querySelectorAll('.fpill').forEach(p => p.classList.remove('is-open'));
      if (!open) pill.classList.add('is-open');
      btn.setAttribute('aria-expanded', String(!open));
    });

    menu.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.querySelectorAll('li').forEach(i => i.classList.remove('sel'));
        li.classList.add('sel');
        if (label) label.textContent = li.textContent;
        pill.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        onSelect(li.dataset.val);
        applyFilters();
      });
    });
  }

  initFilter('fp-skills', 'fpl-skills', v => { activeSkill = v; });
  initFilter('fp-exp',    'fpl-exp',    v => { activeExp   = v; });

  // Close dropdowns when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.fpill').forEach(p => p.classList.remove('is-open'));
  });

  // ── FILTER LOGIC ───────────────────────────────────────
  function applyFilters() {
    const cards    = document.querySelectorAll('.jcard');
    const noResult = document.getElementById('noResults');
    let shown = 0;

    cards.forEach(card => {
      const skills = card.dataset.skills || '';
      const exp    = card.dataset.exp    || '';
      const ok     = (activeSkill === 'all' || skills.includes(activeSkill))
                  && (activeExp   === 'all' || exp === activeExp);
      card.classList.toggle('hidden', !ok);
      if (ok) shown++;
    });

    if (noResult) noResult.hidden = shown > 0;
  }

  // ── JOB DETAILS MODAL ────────────────────────────────────
  const jobModal = document.getElementById('jobDetailsModal');
  const jobModalDialog = jobModal?.querySelector('.job-modal__dialog');
  const modalParts = {
    title: document.getElementById('jobModalTitle'),
    icon: document.getElementById('jobModalIcon'),
    location: document.getElementById('jobModalLocation'),
    type: document.getElementById('jobModalType'),
    experience: document.getElementById('jobModalExperience'),
    responsibilities: document.getElementById('jobModalResponsibilities'),
    requirements: document.getElementById('jobModalRequirements'),
    skills: document.getElementById('jobModalSkills'),
    apply: document.getElementById('jobModalApply')
  };
  let modalTrigger = null;
  

  const renderList = (element, items, tagName = 'li') => {
    if (!element) return;
    element.replaceChildren(...items.map(item => {
      const child = document.createElement(tagName);
      child.textContent = item;
      if (tagName === 'span') child.tabIndex = 0;
      return child;
    }));
  };

  const closeJobModal = () => {
    if (!jobModal?.classList.contains('is-open')) return;
    jobModal.classList.remove('is-open');
    jobModal.setAttribute('aria-hidden', 'true');
    root.classList.remove('job-modal-open');
    document.body.classList.remove('job-modal-open');
    modalTrigger?.setAttribute('aria-expanded', 'false');
    modalTrigger?.focus({ preventScroll: true });
    modalTrigger = null;
  };

  const openJobModal = (card, trigger) => {
    const title = card.querySelector('.jcard-title')?.textContent.trim();
    const details = jobDetails[card.dataset.jobId];
    if (!jobModal || !details) return;

    const meta = card.querySelectorAll('.jcard-meta span');
    modalParts.title.textContent = title;
    modalParts.icon.innerHTML = card.querySelector('.jcard-icon')?.innerHTML || '';
    modalParts.location.textContent = meta[0]?.textContent.trim() || '';
    modalParts.type.textContent = meta[1]?.textContent.trim() || '';
    modalParts.experience.textContent = card.querySelector('.jcard-exp')?.textContent.trim() || '';
    modalParts.apply?.setAttribute('aria-label', 'Apply for ' + title + ' via the contact page');
    renderList(modalParts.responsibilities, details.responsibilities);
    renderList(modalParts.requirements, details.requirements);
    renderList(modalParts.skills, details.skills, 'span');

    modalTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');
    jobModal.setAttribute('aria-hidden', 'false');
    jobModal.classList.add('is-open');
    root.classList.add('job-modal-open');
    document.body.classList.add('job-modal-open');
    requestAnimationFrame(() => jobModal.querySelector('.job-modal__close')?.focus());
  };

  if (jobModal) {
    document.querySelectorAll('.jcard-arrow').forEach(trigger => {
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', 'jobDetailsModal');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-label', 'View job details');
      trigger.addEventListener('click', event => {
        event.preventDefault();
        const card = trigger.closest('.jcard');
        if (card) openJobModal(card, trigger);
      });
    });

    jobModal.querySelectorAll('[data-job-modal-close]').forEach(control => {
      control.addEventListener('click', closeJobModal);
    });

    document.addEventListener('keydown', event => {
      if (!jobModal.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeJobModal();
      } else if (event.key === 'Tab') {
        const focusable = [...jobModalDialog.querySelectorAll('a[href], button:not([disabled])')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  // ── OPEN JOB POPUP FROM HOME PAGE ─────────────────────────
  const params = new URLSearchParams(window.location.search);
  const requestedJob = params.get('job');

  if (requestedJob) {
    const matchingCard = [...document.querySelectorAll('.jcard')]
      .find(card => card.dataset.jobId === requestedJob);

    if (matchingCard) {
      const trigger = matchingCard.querySelector('.jcard-arrow');

      if (trigger) {
        requestAnimationFrame(() => {
          openJobModal(matchingCard, trigger);
        });
      }
    }
  }

  // ── JOB CARD ENTRANCE ANIMATION ───────────────────────
  const cards = document.querySelectorAll('.jcard');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) {
        setTimeout(() => {
          en.target.style.opacity   = '1';
          en.target.style.transform = 'translateY(0)';
        }, i * 75);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });

  cards.forEach(c => {
    c.style.opacity   = '0';
    c.style.transform = 'translateY(18px)';
    c.style.transition = 'opacity 0.42s ease, transform 0.42s ease, border-color 0.28s ease, box-shadow 0.28s ease';
    io.observe(c);
  });

});

// Guided recruitment assistant — intentionally separate from the job-details modal.
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('careerBotModal');
  const trigger = document.getElementById('botCta');
  if (!modal || !trigger) return;

  const panel = modal.querySelector('.kizora-career-bot__panel');
  const content = modal.querySelector('.kizora-career-bot__content');
  const progress = modal.querySelector('.kizora-career-bot__progress');
  const progressText = progress.querySelector('strong');
  const progressBar = progress.querySelector('b');
  const leaveDialog = modal.querySelector('.kizora-career-bot__leave');
  const blankApplication = () => ({ name:'', role:'', experience:'', skills:'', servingNotice:'', noticePeriod:'', hometown:'', residingInNagpur:'', currentCity:'', email:'', phone:'', preferredTime:'', preferredDay:'' });
  let application = blankApplication();
  let history = [];
  let choices = {};
  let current = 'welcome';
  let lastFocus = null;
  let isSubmitting = false;
  const minimumPreferredDay = () => {
  const today = new Date();
  return new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);
};

const isWeekday = (dateString) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;

  const date = new Date(`${dateString}T00:00:00Z`);

  if (Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== dateString) {
    return false;
  }

  const day = date.getDay();

  return day !== 0 && day !== 6;
};

  const questions = {
    name: { step:1, key:'name', text:"What's your full name?", type:'text', required:'Please enter your full name.' },
    role: { step:1, key:'role', text:'What role or skill area are you interested in?', options:['.NET Developer','Python Developer','AI/ML','Sales & Marketing','QA / Testing','UI/UX','Other'] },
    roleOther: { step:1, key:'role', text:'Please specify the role or skill area.', type:'text', required:'Please specify the role.' },
    experience: { step:2, key:'experience', text:'How much professional experience do you have?', options:['Fresher','Less than 1 year','1–2 years','2–5 years','5+ years'] },
    skills: { step:2, key:'skills', text:'What are your key skills?', type:'textarea', placeholder:'e.g. Python, SQL, Django', required:'Please enter your key skills.' },
    servingNotice: { step:3, key:'servingNotice', text:'Are you currently serving notice?', options:['Yes','No'] },
    noticePeriod: { step:3, key:'noticePeriod', text:'What is your notice period?', options:['15 days','30 days','60 days','90 days','Other'] },
    noticeOther: { step:3, key:'noticePeriod', text:'Please specify your notice period.', type:'text', required:'Please specify your notice period.' },
    hometown: { step:4, key:'hometown', text:"What's your hometown?", type:'text', required:'Please enter your hometown.' },
    residingInNagpur: { step:4, key:'residingInNagpur', text:'Are you currently residing in Nagpur?', options:['Yes','No'] },
    currentCity: { step:4, key:'currentCity', text:'Which city are you currently residing in?', type:'text', required:'Please enter your current city.' },
    email: { step:5, key:'email', text:"What's your email address?", type:'email', required:'Please enter your email address.' },
    phone: { step:5, key:'phone', text:"What's your phone number?", type:'tel', required:'Please enter your phone number.' },
    preferredTime: { step:6, key:'preferredTime', text:'When would be a convenient time for our recruitment team to connect?', options:['10:00 AM – 12:00 PM','12:00 PM – 1:00 PM','2:00 PM – 4:00 PM','4:00 PM – 6:00 PM','Other'] },
    timeOther: { step:6, key:'preferredTime', text:'Please enter a convenient time.', type:'text', required:'Please enter a convenient time.' },
    preferredDay: { step:6, key:'preferredDay', text:'What would be your preferred day?', type:'date', required:'Please choose your preferred day.' }
  };
  const next = id => ({ name:'role', role: application.role === 'Other' ? 'roleOther' : 'experience', roleOther:'experience', experience:'skills', skills:'servingNotice', servingNotice: application.servingNotice === 'Yes' ? 'noticePeriod' : 'hometown', noticePeriod: application.noticePeriod === 'Other' ? 'noticeOther' : 'hometown', noticeOther:'hometown', hometown:'residingInNagpur', residingInNagpur: application.residingInNagpur === 'No' ? 'currentCity' : 'email', currentCity:'email', email:'phone', phone:'preferredTime', preferredTime: application.preferredTime === 'Other' ? 'timeOther' : 'preferredDay', timeOther:'preferredDay', preferredDay:'review' })[id];
  const displayValue = id => choices[id] || (id === 'preferredDay' && application[id] ? new Intl.DateTimeFormat('en-IN', { day:'numeric', month:'long', year:'numeric' }).format(new Date(`${application[id]}T00:00:00`)) : application[questions[id]?.key || id]);
  const completed = () => history.map(id => `<div class="kizora-career-bot__message">${questions[id].text}</div><div class="kizora-career-bot__answer">${escapeHtml(displayValue(id))}</div>${id === 'servingNotice' && application.servingNotice === 'No' ? '<div class="kizora-career-bot__message">Great! Let’s continue.</div>' : ''}`).join('');
  const escapeHtml = value => String(value || '').replace(/[&<>'"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' }[c]));
  const updateProgress = step => { progress.hidden = !step; if (step) { progressText.textContent = `STEP ${step} OF 6`; progressBar.style.width = `${step / 6 * 100}%`; } };
  const render = (error = '') => {
    leaveDialog.hidden = true;
    if (current === 'welcome') { updateProgress(0); content.innerHTML = `<div class="kizora-career-bot__intro"><p>👋 Hi! Welcome to Kizora Careers.</p><p>I’d love to know a little about you and your experience. This will only take a few minutes.</p><div class="kizora-career-bot__actions"><span></span><button type="button" data-start>Let's Get Started</button></div></div>`; content.querySelector('[data-start]').onclick = () => { current = 'name'; render(); }; return; }
    if (current === 'review') return renderReview(error);
    if (current === 'success') { updateProgress(0); content.innerHTML = `<div class="kizora-career-bot__success"><h3>🎉 Thanks, ${escapeHtml(application.name)}!</h3><p>We've received your details successfully.<br><br>Our recruitment team will review your profile and get in touch with you based on your availability.<br><br>Thank you for your interest in Kizora!</p><button type="button" data-close-success>Close</button></div>`; content.querySelector('[data-close-success]').onclick = resetAndClose; return; }
    const q = questions[current]; updateProgress(q.step);
    const control = q.options ? `<div class="kizora-career-bot__options">${q.options.map(option => `<button type="button" class="kizora-career-bot__option${displayValue(current) === option ? ' is-selected' : ''}" data-option="${escapeHtml(option)}" aria-pressed="${displayValue(current) === option}">${escapeHtml(option)}</button>`).join('')}</div>` : `<form novalidate><label for="careerBotField">${q.text}</label>${q.type === 'textarea' ? `<textarea class="kizora-career-bot__field" id="careerBotField" placeholder="${q.placeholder || ''}">${escapeHtml(application[q.key])}</textarea>` : `<input class="kizora-career-bot__field" id="careerBotField" type="${q.type}" value="${escapeHtml(application[q.key])}" ${q.type === 'date'
  ? `min="${minimumPreferredDay()}" onkeydown="return false"`
  : ''} placeholder="${q.placeholder || ''}">`}<p class="kizora-career-bot__error" aria-live="assertive">${error}</p><div class="kizora-career-bot__actions">${history.length ? '<button type="button" class="kizora-career-bot__back">Back</button>' : '<span></span>'}<button type="submit">Continue</button></div></form>`;
    content.innerHTML = `${completed()}<div class="kizora-career-bot__prompt">${q.options ? `<label>${q.text}</label>${control}<p class="kizora-career-bot__error" aria-live="assertive">${error}</p><div class="kizora-career-bot__actions">${history.length ? '<button type="button" class="kizora-career-bot__back">Back</button>' : '<span></span>'}</div>` : control}</div>`;
    content.querySelector('.kizora-career-bot__back')?.addEventListener('click', goBack);
    if (q.options) content.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => answer(button.dataset.option)));
    else { const form = content.querySelector('form'); form.addEventListener('submit', e => { e.preventDefault(); answer(form.querySelector('#careerBotField').value.trim()); }); requestAnimationFrame(() => form.querySelector('#careerBotField').focus()); }
    content.scrollTop = content.scrollHeight;
  };
 const answer = value => {
  const q = questions[current];
  let error = '';

  if (!value) {
    error = q.required || 'Please choose an option.';
  }

  if (q.key === 'preferredDay' && value && !isWeekday(value)) {
    error = 'Please select a weekday (Monday to Friday).';
  }

  if (q.key === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = 'Please enter a valid email address.';
  }

  if (q.key === 'phone' && value && !/^\+?[0-9 ()-]{10,18}$/.test(value)) {
    error = 'Please enter a valid phone number.';
  }
  
  if (
  q.key === 'currentCity' &&
  value &&
  value.trim().toLowerCase() === 'nagpur'
) {
  error = 'You selected No for residing in Nagpur. Please enter your current city.';
}

  if (error) return render(error);

  application[q.key] = value;

  if (q.options) choices[current] = value;

  if (current === 'servingNotice' && value === 'No') {
    application.noticePeriod = '';
  }

  if (current === 'residingInNagpur' && value === 'Yes') {
    application.currentCity = '';
  }

  history.push(current);
  current = next(current);
  render();
};

  const goBack = () => { current = history.pop() || 'name'; render(); };
  const submissionErrorMessages = {
    invalid_application: 'Some application details were not accepted. Please go back and check your answers.',
    service_not_configured: 'Career applications are temporarily unavailable because the application service is not configured. Please contact the site administrator.',
    power_automate_failed: 'The application service could not save your application to Excel. Please contact the site administrator and ask them to check the Power Automate run history.',
    service_timeout: 'The application service timed out. Your application may have been received; please contact the site administrator before submitting again.',
    service_request_failed: 'The server could not connect to the application service. Please contact the site administrator.',
    client_timeout: 'The request timed out. Your application may have been received; please contact the site administrator before submitting again.',
    network_error: 'The career application server could not be reached. Please contact the site administrator.',
    api_not_found: 'The career application endpoint is not available on this site. Please contact the site administrator.',
    invalid_json: 'The server could not read your submission. Please refresh the page and try again.',
    request_too_large: 'The submission was too large for the server to process. Please contact the site administrator.',
    invalid_request: 'The server could not process your submission. Please refresh the page and try again.',
    method_not_allowed: 'The career application endpoint is unavailable. Please contact the site administrator.'
  };
  const renderReview = error => { updateProgress(6); const fields = [['Full Name','name'],['Role','role'],['Experience','experience'],['Key Skills','skills'],['Serving Notice','servingNotice'],['Notice Period','noticePeriod', application.servingNotice === 'Yes'],['Hometown','hometown'],['Residing in Nagpur','residingInNagpur'],['Current City','currentCity', application.residingInNagpur === 'No'],['Email','email'],['Phone','phone'],['Preferred Time','preferredTime'],['Preferred Day','preferredDay']]; content.innerHTML = `<div class="kizora-career-bot__review"><div class="kizora-career-bot__message">Here's what I have for your application:</div><dl>${fields.filter(([, , show]) => show !== false).map(([label,key]) => `<dt>${label}</dt><dd>${escapeHtml(displayValue(key))}</dd>`).join('')}</dl><p class="kizora-career-bot__error" aria-live="assertive">${error}</p><div class="kizora-career-bot__review-actions"><button type="button" data-edit ${isSubmitting ? 'disabled' : ''}>Edit</button><button type="button" data-submit ${isSubmitting ? 'disabled' : ''}>${isSubmitting ? 'Submitting…' : 'Submit Application'}</button></div></div>`; content.querySelector('[data-edit]').onclick = () => { current = 'name'; history = []; render(); }; content.querySelector('[data-submit]').onclick = submit; };
  const submitApplication = async applicationData => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000);
    try {
      const response = await fetch('/api/career-application', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(applicationData), signal:controller.signal });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        const errorCode = result?.error || (response.status === 404 ? 'api_not_found' : `http_${response.status}`);
        throw new Error(errorCode);
      }
    } catch (error) {
      if (error?.name === 'AbortError') throw new Error('client_timeout');
      if (error instanceof TypeError) throw new Error('network_error');
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  };
  const submit = async () => { if (isSubmitting) return; isSubmitting = true; renderReview('Submitting your application…'); try { await submitApplication(application); current = 'success'; render(); } catch (error) { const errorCode = error?.message || 'request_failed'; console.error('Career application submission failed:', errorCode); isSubmitting = false; renderReview(submissionErrorMessages[errorCode] || 'We could not confirm your submission. Please contact the site administrator before trying again.'); } };
  const open = event => { event?.preventDefault(); if (modal.classList.contains('is-open')) return; application = blankApplication(); history = []; choices = {}; current = 'welcome'; isSubmitting = false; leaveDialog.hidden = true; lastFocus = document.activeElement; modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false'); trigger.setAttribute('aria-expanded','true'); root.classList.add('career-bot-open'); document.body.classList.add('career-bot-open'); render(); requestAnimationFrame(() => panel.focus()); };
  const close = () => { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true'); trigger.setAttribute('aria-expanded','false'); root.classList.remove('career-bot-open'); document.body.classList.remove('career-bot-open'); lastFocus?.focus?.(); };
  const resetAndClose = () => { application = blankApplication(); history = []; choices = {}; current = 'welcome'; isSubmitting = false; close(); };
  const requestClose = () => { if (current === 'success') return resetAndClose(); if (history.length) { leaveDialog.hidden = false; leaveDialog.querySelector('[data-career-bot-continue]').focus(); } else resetAndClose(); };
  trigger.addEventListener('click', open); modal.querySelectorAll('[data-career-bot-close]').forEach(button => button.addEventListener('click', requestClose)); leaveDialog.querySelector('[data-career-bot-continue]').onclick = () => { leaveDialog.hidden = true; }; leaveDialog.querySelector('[data-career-bot-leave]').onclick = resetAndClose;
  document.addEventListener('keydown', event => { if (!modal.classList.contains('is-open')) return; if (event.key === 'Escape') { event.preventDefault(); requestClose(); } if (event.key === 'Tab') { const focusable = [...modal.querySelectorAll('button:not([disabled]), input, textarea')].filter(el => !el.closest('[hidden]')); const first = focusable[0], last = focusable.at(-1); if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } });
});
