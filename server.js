// Load environment variables from .env file
require('dotenv').config()

const jsreport = require('jsreport')({
  httpPort: process.env.JSREPORT_PORT || 5488,
  reportTimeout: process.env.JSREPORT_REPORT_TIMEOUT || 60000,
  extensions: {
    authentication: {
      admin: {
        username: process.env.JSREPORT_USERNAME || 'admin',
        password: process.env.JSREPORT_PASSWORD || 'password'
      },
      enabled: process.env.JSREPORT_USERNAME && process.env.JSREPORT_PASSWORD ? true : false,
      cookieSession: {
        secret: process.env.JSREPORT_COOKIE_SECRET || 'defaultSecretKey'
      }
    }
  }
})

if (process.env.JSREPORT_CLI) {
  // export jsreport instance to make it possible to use jsreport-cli
  module.exports = jsreport
} else {
  jsreport.init().then(() => {
    // running
  }).catch((e) => {
    // error during startup
    console.error(e.stack)
    process.exit(1)
  })
}
