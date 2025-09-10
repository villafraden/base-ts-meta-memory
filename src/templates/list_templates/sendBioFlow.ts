import { addKeyword, EVENTS } from "@builderbot/bot";

const sendBioFlow = addKeyword("IGPR04V00")
.addAnswer("Te adjunto nuestra lista de productos.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/Productos/BIOS-BIOCONTROLADORES-2025.pdf"
})

export{sendBioFlow };