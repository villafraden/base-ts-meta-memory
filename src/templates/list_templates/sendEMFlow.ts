import { addKeyword, EVENTS } from "@builderbot/bot";

const sendEMFlow = addKeyword("IGPR06V00")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR06V00HOJA_MANEJO_EM-INÓCULO_MICROBIAL_PARA_COMPOSTAJE.pdf"
})

export{ sendEMFlow};