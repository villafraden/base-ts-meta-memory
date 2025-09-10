import { createBot} from '@builderbot/bot'
import { MemoryDB as Database } from '@builderbot/bot'
import templates from './templates'
import { provider } from './provider'
import { config } from './config'


const PORT = config.PORT



const main = async () => {    
   const { handleCtx, httpServer } = await createBot({
        flow: templates,
        provider: provider,
        database: new Database(),
    })

    httpServer(+PORT)
}

main()