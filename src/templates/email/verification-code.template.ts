const verificationEmailTemplate = (data: {
  fullName: string
  otpNumber: number
}) => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Welcome, DEVDOC</title>
      </head>
      <body style="font-family: Arial, sans-serif;">
        <h2>Hello, ${data.fullName}</h2>
        <p>Your verification code is:</p>
        <h1 style="letter-spacing: 4px;">${data.otpNumber}</h1>
        <p>This code will expire soon.</p>
      </body>
    </html>
  `
}

export { verificationEmailTemplate }
