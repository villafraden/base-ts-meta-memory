import { addKeyword, EVENTS } from "@builderbot/bot";

const sendCDRSFlow = addKeyword("CDRS04V00")
.addAnswer("Te adjunto nuestra lista de productos.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/Productos/PRODUCTOSCORAFLOR.pdf"
})

export{sendCDRSFlow };