/**
 * Vercel-compatible serverless endpoint for Career applications.
 * Configure POWER_AUTOMATE_CAREER_URL in the server environment variables.
 * The browser only sends applications to this same-origin endpoint.
 */
const { randomUUID } = require('node:crypto');

const requiredFields = ['name', 'role', 'experience', 'skills', 'servingNotice', 'hometown', 'residingInNagpur', 'email', 'phone', 'preferredTime', 'preferredDay'];

const clean = (value) => String(value || '').trim();
const isValidDate = (value) => {
  const date = clean(value);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;

  const parsed = new Date(`${date}T00:00:00Z`);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    return false;
  }

  const day = parsed.getUTCDay();

  // 0 = Sunday, 6 = Saturday
  return day !== 0 && day !== 6;
};
const isValidPhone = (value) =>
  /^\+?[0-9 ()-]{10,18}$/.test(clean(value));

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(value));

const fetchWithTimeout = async (url, options) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'method_not_allowed' });
  const application = req.body || {};
  const invalid = requiredFields.some((key) => !clean(application[key])) ||
    (application.servingNotice === 'Yes' && !clean(application.noticePeriod)) ||
    (application.residingInNagpur === 'No' && !clean(application.currentCity)) ||
    !isValidEmail(application.email) ||
    !isValidPhone(application.phone) ||
    !isValidDate(application.preferredDay) ||
    !['Yes', 'No'].includes(clean(application.servingNotice)) ||
    !['Yes', 'No'].includes(clean(application.residingInNagpur));
  if (invalid) return res.status(400).json({ success: false, error: 'invalid_application' });

  let powerAutomateUrl;
  try {
    const configuredUrl = new URL(clean(process.env.POWER_AUTOMATE_CAREER_URL));
    if (configuredUrl.protocol !== 'https:') throw new Error('https_required');
    powerAutomateUrl = configuredUrl.toString();
  } catch (_) {
    console.error('Career application: POWER_AUTOMATE_CAREER_URL is missing or invalid; an HTTPS URL is required.');
    return res.status(503).json({ success: false, error: 'service_not_configured' });
  }


  const submittedAt = new Date();
  const candidateId = `KIZ-${submittedAt.getTime()}-${randomUUID().slice(0, 8).toUpperCase()}`;

  try {
    const excelResponse = await fetchWithTimeout(powerAutomateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
      candidateId,
      submissionDate: submittedAt.toISOString(),
      fullName: clean(application.name),
      preferredRole: clean(application.role),
      experience: clean(application.experience),
      skills: clean(application.skills),
      servingNotice: clean(application.servingNotice),
      noticePeriod: application.servingNotice === 'Yes'
        ? clean(application.noticePeriod)
        : '',
      hometown: clean(application.hometown),
      residingInNagpur: clean(application.residingInNagpur),
      currentCity: application.residingInNagpur === 'No'
        ? clean(application.currentCity)
        : '',
      email: clean(application.email),
      phoneNumber: clean(application.phone),
      preferredDay: clean(application.preferredDay),
      preferredTime: clean(application.preferredTime),
      status: 'New',
      recruiterNotes: ''
      })
    });

    if (!excelResponse.ok) {
      console.error('Power Automate HTTP status:', excelResponse.status);
      return res.status(502).json({
        success: false,
        error: 'power_automate_failed'
      });
    }
    return res.status(200).json({ success: true });
  } catch (error) {
    const errorCode = error?.name === 'AbortError' ? 'service_timeout' : 'service_request_failed';
    const networkCode = error?.cause?.code || error?.code || error?.name || 'unknown_error';
    console.error(`Career application: Power Automate request failed (${errorCode}; ${networkCode}).`);
    return res.status(502).json({ success: false, error: errorCode });
  }
};
