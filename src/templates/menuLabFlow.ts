import { addKeyword, EVENTS } from "@builderbot/bot";
import { sendLMBFlow } from "./list_templates/sendLMBFlow";
import { sendLQAFlow } from "./list_templates/sendLQAFlow";
import { sendLQSFlow } from "./list_templates/sendLQSFlow";
import { menuFlow } from "./menuFlow";
import { faqLabFlow } from "./faqLabFlow";



const menuLabFlow = addKeyword(EVENTS.ACTION)
.addAnswer(`Hola, ¡Bienvenido a la Linea de Laboratorios! Estos son nuestros servicios disponibles. 

1. 📗 Análisis Microbiológicos.
2. 📘 Análisis Fisicoquimicos de Agua.
3. 📙 Análisis Fisicoquimicos de Suelo y Compost.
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
        return  gotoFlow(sendLMBFlow);
      case "2":
        return  gotoFlow(sendLQAFlow);  
      case "3":
          return  gotoFlow(sendLQSFlow);         
      case "4":
        ctx.body = "Saludame, y preguntame en que puedo ayudarte?"
        return  gotoFlow(faqLabFlow);
      case "5":
        return  gotoFlow(menuFlow);   
        
    }
    }
    
    )

export {menuLabFlow};