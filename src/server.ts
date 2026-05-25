import app from '@/app'
import { PORT } from '@/constants'
import colors from 'colors'

const port = PORT || 6001

let server: any

const startServer = () => {
  return new Promise((resolve, reject) => {
    try {
      server = app.listen(port, () => {
        console.log(colors.bgGreen(`SERVER IS RUNNING AT PORT: ${port}`))
      })
      resolve(server)
    } catch (error: unknown) {
      let ServerLaunchingError = 'Internal Server Error'
      if (typeof error === 'string') {
        ServerLaunchingError = error
        console.log(
          colors.bgRed(`Server launching error: ${ServerLaunchingError}`),
        )
      }
      reject(error)
      process.exit(1)
    }
  })
}

const shutDownServer = () => {
  console.log(colors.bgYellow('SERVER IS COOLING DOWN....'))
  if (server) {
    server.close(() => {
      console.log(colors.bgRed('SERVER TURNED OFF.'))
    })
    process.exit(0)
  }
}

process.on('SIGINT', shutDownServer)
process.on('SIGTERM', shutDownServer)

startServer()
