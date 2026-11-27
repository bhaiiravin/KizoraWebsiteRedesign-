/* Central job-logo catalogue used anywhere Kizora presents an open role. */
(function (global) {
  'use strict';

  const jobLogos = Object.freeze({
    'Software Engineer - JAVA': {
      type: 'devicon', className: 'devicon-java-plain colored', label: 'Java'
    },
    'Quality Analyst - Automation': {
      type: 'image', src: 'Image/QAImage.png', label: 'Quality Analyst'
    },
    'Python Developer': {
      type: 'image',
      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
      label: 'Python'
    },
    'Sales and Marketing Executive': {
      type: 'image', src: 'Image/SalesExecutive.png', label: 'Sales and Marketing'
    }
  });

  const normaliseJobTitle = (title) => (title || '')
    .trim()
    .replace(/\s*-\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .toLowerCase();

  const getJobLogo = (title) => {
    const normalisedTitle = normaliseJobTitle(title);
    return Object.entries(jobLogos).find(([name]) => normaliseJobTitle(name) === normalisedTitle)?.[1];
  };

  const renderJobLogo = (container, title) => {
    const logo = getJobLogo(title);
    if (!container || !logo) return false;

    container.replaceChildren();

    if (logo.type === 'devicon') {
      const icon = document.createElement('i');
      icon.className = `job-logo__asset ${logo.className}`;
      icon.setAttribute('aria-hidden', 'true');
      container.append(icon);
      return true;
    }

    if (logo.type === 'image') {
      const image = document.createElement('img');
      image.className = 'job-logo__asset';
      image.src = logo.src;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      container.append(image);
      return true;
    }

    container.innerHTML = logo.markup;
    container.firstElementChild?.classList.add('job-logo__asset');
    container.firstElementChild?.setAttribute('aria-hidden', 'true');
    return true;
  };

  const initialiseJobLogos = (scope = document) => {
    scope.querySelectorAll('[data-job-logo]').forEach((container) => {
      renderJobLogo(container, container.dataset.jobLogo);
    });
  };

  global.KizoraJobLogos = Object.freeze({ jobLogos, getJobLogo, renderJobLogo, initialiseJobLogos });
}(window));
