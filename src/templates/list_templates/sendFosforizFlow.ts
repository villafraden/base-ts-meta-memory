import { addKeyword, EVENTS } from "@builderbot/bot";

const sendFosforizFlow = addKeyword("IGPR02V00")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR02V00HOJA_MANEJO_ FOSFORIZ.pdf"
})

export{ sendFosforizFlow};