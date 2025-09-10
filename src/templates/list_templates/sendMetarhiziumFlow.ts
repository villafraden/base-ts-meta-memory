import { addKeyword, EVENTS } from "@builderbot/bot";

const sendMetarhiziumFlow = addKeyword("IGPR09V00")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR09V00HOJA_MANEJO_METARHIZIUM.pdf"
})

export{ sendMetarhiziumFlow};