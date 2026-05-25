import { resend } from '@/config'
import {
  NODE_ENV,
  RESEND_DOMAIN_DEV,
  RESEND_DOMAIN_PROD,
  RESEND_RECEIVER,
  SERVER_ENV,
} from '@/constants'
import { ResendResponse } from '@/types/resend-response'

interface EmailProps {
  to: string
  subject: string
  html: string
}

const sendEmail = async ({
  to,
  subject,
  html,
}: EmailProps): Promise<ResendResponse> => {
  try {
    const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION
    const { data, error } = await resend.emails.send({
      from: isProduction ? RESEND_DOMAIN_PROD : RESEND_DOMAIN_DEV,
      to: isProduction ? to : RESEND_RECEIVER,
      subject: subject,
      html,
    })
    if (error) {
      console.log('Error', error)
      return {
        statusCode: 400,
        success: false,
        message: error?.message || 'Cannot send verification code',
        timestamps: new Date().toISOString(),
      }
    }
    return {
      statusCode: 200,
      success: true,
      message: 'Verification code sent successfully',
      timestamps: new Date().toISOString(),
      data,
    }
  } catch (error: any) {
    console.log('The error is:', error)
    return {
      statusCode: 500,
      success: false,
      message: 'Unexpected error occured while sending verification code.',
      timestamps: new Date().toISOString(),
      error: {
        name: error?.name,
        message: error?.message,
        stack: error?.message,
      },
    }
  }
}

export { sendEmail }
