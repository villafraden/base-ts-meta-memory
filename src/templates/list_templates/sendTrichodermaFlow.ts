import { addKeyword, EVENTS } from "@builderbot/bot";
const sendTrichodermaFlow = addKeyword("IGPR03V00")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR03V00HOJA_MANEJO_TRICHODERMA_sp.pdf"
})

export{ sendTrichodermaFlow};