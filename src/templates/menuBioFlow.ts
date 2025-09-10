import { addKeyword, EVENTS } from "@builderbot/bot";
import { menuFlow } from "./menuFlow";
import { faqFlow } from "./faqFlow";
import { menuHojaManejoBioFlow } from "./menuHojaManejoBioFlow";
import { menuHojaManejoBioContFlow } from "./menuHojaManejoBioContFlow";
import { sendBioFlow } from "./list_templates/sendBioFlow";


const menuBioFlow = addKeyword(EVENTS.ACTION)
.addAnswer(`¡Bienvenido a la Linea de Biotecnologías de FUNDASES! ¿Qué deseas explorar hoy? 
  
1.🛒 Nuestros productos.
2.📄 Hojas de Manejo BIO.
3.📜 Hojas de Manejo BioControladores
4.🥇 Resoluciones y Certificaciones.
5.🧑🏼‍💻 Hablar con nuestro asesor virtual. 
6.🔙 Volver al menú principal
`,          
  {capture: true},
  async (ctx, {gotoFlow,fallBack,flowDynamic})=>{
    if(!["1","2","3","4","5","6"].includes(ctx.body)){
      return fallBack("Opción No valida, por favor selecciona una de las opciones."
      );
    }
    switch(ctx.body){
      case "1":        
        return  gotoFlow(sendBioFlow);
      case "2":
        return  gotoFlow(menuHojaManejoBioFlow);  
      case "3":
          return  gotoFlow(menuHojaManejoBioContFlow);     
      case "4":
        return await flowDynamic("En el siguiente link encontraras nuestras Resoluciones y Certificaciones https://www.fundases.net/certificaciones");   
      case "5":
        ctx.body = "Saludame, describe nuestras biotecnologías, y preguntame en que puedo ayudarte?"
        return  gotoFlow(faqFlow);
      case "6":
        return  gotoFlow(menuFlow);   
        
    }
    }
    
    )

export {menuBioFlow};