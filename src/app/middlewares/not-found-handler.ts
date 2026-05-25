import express from 'express'

const notFoundHandler = (req: express.Request, res: express.Response) => {
  res.status(405).json({
    message: 'Method not allowed.',
  })
}

export { notFoundHandler }
