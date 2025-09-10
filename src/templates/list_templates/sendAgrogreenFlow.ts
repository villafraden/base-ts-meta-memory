import { addKeyword, EVENTS } from "@builderbot/bot";

const sendAgrogreenFlow = addKeyword("IGPR05V03")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR05V03HOJA_MANEJO_AGROGREEN.pdf"
})

export{ sendAgrogreenFlow};



















