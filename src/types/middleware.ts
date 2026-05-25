export interface JwtPayload {
  userId: number
  email: string
  sessionId: number
}

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload
    }
  }
}
