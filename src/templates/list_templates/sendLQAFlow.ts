import { addKeyword, EVENTS } from "@builderbot/bot";

const sendLQAFlow = addKeyword("IGPR05V00")
.addAnswer("Te adjunto nuestra lista de Análisis Fisicoquimicos de Agua.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/Productos/AnalisisLQA-2025.pdf"
})

export{sendLQAFlow };