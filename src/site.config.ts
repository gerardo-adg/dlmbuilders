// ==========================================================
//  Edit this file to configure the funnel.
// ==========================================================
export const site = {
  businessName: 'DLM Builders',             // confirm the exact legal name (EIN letter) before A2P registration
  owner: 'Joel',
  email: 'joel@dlm-builders.com',
  serviceArea: 'Sacramento County & Surrounding Areas',
  phone: '(650) 504-2242',
  metaPixelId: '',                          // TODO: DLM's Meta dataset ID
  webhookUrl: '',                           // optional GoHighLevel / Zapier / Make webhook
  chatWidgetId: '',                         // TODO: GoHighLevel chat widget. Text Us page and SMS wording appear once set
  address: 'PO Box 2259, Elk Grove, CA 95759', // from dlm-builders.com; must match the EIN letter / GHL Business Profile
  license: 'CSLB License #1105161',
  legalUpdated: 'December 24, 2026',
  googleReviewsUrl: 'https://www.google.com/search?kgmid=/g/11z8407pjz&q=DLM+Builders',
  yelpUrl: 'https://www.yelp.com/biz/dlm-builders-elk-grove',

  // Trust points: all taken from dlm-builders.com
  trust: ['Licensed, Bonded & Insured', 'Owner-Led on Every Job', '27 Years in the Trade', 'Free Consultation'],
};

export const tel = 'tel:+1' + site.phone.replace(/\D/g, '');
