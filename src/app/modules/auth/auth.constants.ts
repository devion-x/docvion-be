const Persona = Object.freeze({
  DEVELOPER: 'developer',
  STARTUP_BUILDER: 'startup_builder',
  SOLO_DEV: 'solo_dev',
  TEAM_LEAD: 'team_lead',
  BACKEND_ENGINEER: 'backend_engineer',
  COMPANY: 'company',
})

const EMAIL_SUBJECTS = {
  ACCOUNT_VERIFICATION_CODE: 'Verification Code',
  RETRY_ACCOUNT_VERIFICATION_CODE: 'New Verification Code ',
}

export { Persona, EMAIL_SUBJECTS }
