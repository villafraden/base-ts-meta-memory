import { addKeyword, EVENTS } from "@builderbot/bot";

const sendAgroviteFlow = addKeyword("EGPR031V01")
.addAnswer("Te adjunto la hoja solicitada.                                            Si deseas ingresar a un menu en especial, puedes digitar alguna de las siguientes opciones:               MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO",{
  media:"./assets/HojasManejo/EGPR03V01FICHA_TECNICA_AGROVITE.pdf"
})

export{ sendAgroviteFlow};
