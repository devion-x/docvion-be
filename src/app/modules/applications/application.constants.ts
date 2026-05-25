const FREE_APPLICATION_DOCS_LIMIT = 50

const PAID_APPLICATION_DOCS_LIMIT = 1000

const APPLICATION_APP_ID_RANGE = 2_147_483_647

const API_PROVIDERS = Object.freeze({
  POSTMAN: 'POSTMAN',
  REQUESTLY: 'REQUESTLY',
  INSOMNIA: 'INSOMNIA',
  BRUNO: 'BRUNO',
  THUNDER_CLIENT: 'THUNDER_CLIENT',
  OTHER: 'OTHER',
})

const PROVIDER_INSTRUCTIONS = {
  POSTMAN: {
    steps: [
      'Open Postman and select your Collection',
      "Click '...' → Edit → Pre-request Script tab",
      'Paste the script below',
      'Save and start testing',
    ],
    scriptKey: 'pm',
  },

  REQUESTLY: {
    steps: [
      'Open Requestly API Client',
      'Select your Collection → Settings',
      'Go to Scripts → Pre-request Script',
      'Paste the script below',
      'Save and start testing',
    ],
    scriptKey: 'rq',
  },

  INSOMNIA: {
    steps: [
      'Open Insomnia',
      'Go to your Collection → Plugin Hook',
      'Add Pre-request Script',
      'Paste the script below',
      'Save and start testing',
    ],
    scriptKey: 'insomnia',
  },

  BRUNO: {
    steps: [
      'Open Bruno',
      'Select your Collection → Scripts',
      'Add Pre-request Script',
      'Paste the script below',
      'Save and start testing',
    ],
    scriptKey: 'bru',
  },

  THUNDER_CLIENT: {
    steps: [
      'Open Thunder Client',
      'Go to Settings → Scripts',
      'Paste the script below',
      'Save and start testing',
    ],
    scriptKey: 'tc',
  },

  OTHER: {
    steps: [
      'Use any HTTP client',
      'Paste the script manually',
      'Trigger requests normally',
    ],
    scriptKey: 'fetch',
  },
}

type API_PROVIDER_TYPE = (typeof API_PROVIDERS)[keyof typeof API_PROVIDERS]

export {
  FREE_APPLICATION_DOCS_LIMIT,
  PAID_APPLICATION_DOCS_LIMIT,
  APPLICATION_APP_ID_RANGE,
  API_PROVIDERS,
  API_PROVIDER_TYPE,
  PROVIDER_INSTRUCTIONS,
}
