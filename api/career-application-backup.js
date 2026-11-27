/**
 * Vercel-compatible serverless endpoint for Career applications.
 * Configure RESEND_API_KEY, TO_EMAIL and FROM_EMAIL in server environment variables.
 * No secrets or mail credentials are exposed to the browser.
 */
const requiredFields = ['name', 'role', 'experience', 'skills', 'servingNotice', 'hometown', 'residingInNagpur', 'email', 'phone', 'preferredTime', 'preferredDay'];

const clean = (value) => String(value || '').trim();
const isValidDate = (value) => {
  const date = clean(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
};
const isValidPhone = (value) => /^\+?[0-9 ()-]{10,18}$/.test(clean(value));
const subjectText = (value) => clean(value).replace(/[\r\n]+/g, ' ');
const formatDate = (value) => {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? clean(value) : new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ success: false });
  const application = req.body || {};
  const invalid = requiredFields.some((key) => !clean(application[key])) ||
    (application.servingNotice === 'Yes' && !clean(application.noticePeriod)) ||
    (application.residingInNagpur === 'No' && !clean(application.currentCity)) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(application.email)) ||
    !isValidPhone(application.phone) ||
    !isValidDate(application.preferredDay) ||
    !['Yes', 'No'].includes(clean(application.servingNotice)) ||
    !['Yes', 'No'].includes(clean(application.residingInNagpur));
  if (invalid) return res.status(400).json({ success: false });

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.TO_EMAIL || 'xyz@gmail.com';
  const fromEmail = process.env.FROM_EMAIL || 'xyz@gmail.com';
  if (!apiKey) return res.status(503).json({ success: false });

  const lines = [
    'NEW KIZORA CAREER APPLICATION', '--------------------------------', '',
    `Full Name: ${clean(application.name)}`, `Role: ${clean(application.role)}`,
    `Experience: ${clean(application.experience)}`, '', `Key Skills:`, clean(application.skills), '',
    `Serving Notice: ${clean(application.servingNotice)}`,
    ...(application.servingNotice === 'Yes' ? [`Notice Period: ${clean(application.noticePeriod)}`] : []), '',
    `Hometown: ${clean(application.hometown)}`, `Residing in Nagpur: ${clean(application.residingInNagpur)}`,
    ...(application.residingInNagpur === 'No' ? [`Current City: ${clean(application.currentCity)}`] : []), '',
    `Email: ${clean(application.email)}`, `Phone: ${clean(application.phone)}`, '',
    `Preferred Time: ${clean(application.preferredTime)}`, `Preferred Day: ${formatDate(application.preferredDay)}`, '',
    '--------------------------------', 'Submitted from Kizora Careers', `Submitted: ${new Date().toISOString()}`
  ];

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: fromEmail, to: [toEmail], subject: `New Career Application – ${subjectText(application.name)} – ${subjectText(application.role)}`, text: lines.join('\n') })
    });
    if (!response.ok) return res.status(502).json({ success: false });
    return res.status(200).json({ success: true });
  } catch (_) {
    return res.status(502).json({ success: false });
  }
};
