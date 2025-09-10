const express = require('express');
const { nanoid } = require('nanoid');
const Url = require('../models/Url');
const { logger } = require('../../../logging-middleware/src/logger'); // Adjust path as needed

const router = express.Router();

function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

router.post('/shorturls', async (req, res) => {
  const { url, validity, shortcode } = req.body;

  if (!url || !isValidUrl(url)) {
    await logger.error('handler', 'Received malformed or missing URL in request');
    return res.status(400).json({ error: 'Invalid or missing URL' });
  }

  let expiryMinutes = typeof validity === 'number' && validity > 0 ? validity : 30;
  const expiryDate = new Date(Date.now() + expiryMinutes * 60 * 1000);

  let finalShortCode = shortcode || nanoid(6);

  if (shortcode) {
    // Check uniqueness
    const exists = await Url.findOne({ shortCode: shortcode });
    if (exists) {
      await logger.warn('handler', `Shortcode collision for: ${shortcode}`);
      return res.status(409).json({ error: 'Shortcode already in use' });
    }
    if (!/^[\w\-]{4,30}$/.test(shortcode)) {
      await logger.warn('handler', 'Malformed shortcode provided');
      return res.status(400).json({ error: 'Shortcode must be alphanumeric, 4-30 chars' });
    }
  } else {
    // Ensure generated code is unique
    while (await Url.findOne({ shortCode: finalShortCode })) {
      finalShortCode = nanoid(6);
    }
  }

  try {
    const newUrl = new Url({
      originalUrl: url,
      shortCode: finalShortCode,
      expiry: expiryDate
    });
    await newUrl.save();
    await logger.info('handler', `Shortened URL created: ${finalShortCode}`);
    return res.status(201).json({
      shortLink: `${process.env.BASE_URL}/${finalShortCode}`,
      expiry: expiryDate.toISOString()
    });
  } catch (err) {
    await logger.error('handler', `Failed to create shortened URL: ${err.message}`);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Redirect Endpoint
router.get('/:shortCode', async (req, res) => {
  const { shortCode } = req.params;
  try {
    const urlDoc = await Url.findOne({ shortCode });
    if (!urlDoc) {
      await logger.warn('handler', `Shortcode not found: ${shortCode}`);
      return res.status(404).send('Shortcode not found');
    }
    if (new Date() > urlDoc.expiry) {
      await logger.warn('handler', `Expired URL accessed: ${shortCode}`);
      return res.status(410).send('Shortened URL expired');
    }
    await logger.info('handler', `Redirecting for shortcode: ${shortCode}`);
    return res.redirect(urlDoc.originalUrl);
  } catch (err) {
    await logger.fatal('handler', `Failed during redirection: ${err.message}`);
    return res.status(500).send('Internal error');
  }
});

module.exports = router;
