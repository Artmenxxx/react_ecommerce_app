import xss from 'xss'

function sanitizeInput(input) {
  return xss(input)
}

export default sanitizeInput