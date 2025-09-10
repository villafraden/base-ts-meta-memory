import { addKeyword, EVENTS } from "@builderbot/bot";

const sendEM1Flow = addKeyword("IGPR04V00")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/IGPR04V00HOJA_MANEJO_EM-1_INÓCULO_CONCENTRADO_PARA_ACTIVACION.pdf"
})

export{ sendEM1Flow};