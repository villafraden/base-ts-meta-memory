import { addKeyword, EVENTS } from "@builderbot/bot";
import { sendCDRSFlow } from "./list_templates/sendCDRSFlow";
import { menuFlow } from "./menuFlow";
import { faqFlow } from "./faqFlow";
import { menuHojaManejoBioFlow } from "./menuHojaManejoBioFlow";

const menuCoraflorFlow = addKeyword(EVENTS.ACTION)
.addAnswer(`Hola, ¡Bienvenido a la Linea Coraflor! Estos son nuestros productos y servicios disponibles. 

1. 🍓 Nuestros productos.
2. 📄 Hojas de Manejo.
3. 🥇 Resoluciones y Certificaciones.
4. 🧑🏼‍💻 Hablar con nuestro asesor virtual. 
5. 🔙 Volver al menú principal
`,          
  {capture: true},
  async (ctx, {gotoFlow,fallBack,flowDynamic})=>{
    if(!["1","2","3","4","5"].includes(ctx.body)){
      return fallBack("Opción No valida, por favor selecciona una de las opciones."
      );
    }
    switch(ctx.body){
      case "1":
        return  gotoFlow(sendCDRSFlow);
      case "2":
        return  gotoFlow(menuHojaManejoBioFlow);  
      case "3":
        return await flowDynamic("En el siguiente link encontraras nuestras Rersoluciones y Certificaciones https://www.fundases.net/certificaciones");   
      case "4":
        ctx.body = "Saludame, y preguntame en que puedo ayudarte?"
        
                return  gotoFlow(faqFlow);
      case "5":
        return  gotoFlow(menuFlow);   
      case "0":
        return await flowDynamic("menu1");       
    }
    }
    
    )

    export {menuCoraflorFlow};