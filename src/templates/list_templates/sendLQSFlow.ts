import { addKeyword, EVENTS } from "@builderbot/bot";

const sendLQSFlow = addKeyword("IGPR05V00")
.addAnswer("Te adjunto nuestra lista de Análisis Fisicoquimicos de Suelo y Compost",{
  media:"./assets/Productos/AnalisisLQS-2025.pdf"
})

export{sendLQSFlow };