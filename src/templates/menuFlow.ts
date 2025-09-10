import { addKeyword, EVENTS } from "@builderbot/bot";
import { menuBioFlow } from "./menuBioFlow";
import { menuContactFlow } from "./menuContactFlow";
import { menuLabFlow } from "./menuLabFlow";
import { menuCoraflorFlow } from "./menuCoraflorFlow";
import { faqFormaFlow } from "./faqFormaFlow";
import { faqProjectFlow } from "./faqProjectFlow";

const menuFlow = addKeyword(EVENTS.ACTION)

.addAnswer(` Hola!, Las siguientes son nuestras Lineas de Acción y opciones de contacto: (Marca el número de opción deseada)

   1. 🌱 Biotecnologías
    - Explora nuestras soluciones de Biotecnologia Agropecuaria y ambiental.   
   2. 🔬 Laboratorios
    - Consulta nuestros servicios de análisis fisicoquímicos y microbiológicos.      
   3. 🏵️ CORAFLOR
    - Conoce nuestras experiencias en producción orgánica, biotecnologías y transformación de alimentos.
   4- 🎓 Forma
    - Conoce nuestros procesos de capacitación con enfoque practico.  
   5- 🏛️ Project
    - Proyectos en ambientales, seguridad alimentaria, desarrollo sostenible y afines.
   6- 📞 Contacto
    - Accede a información de ubicación y horarios de atención.`,          
  {capture: true},
  async (ctx, {gotoFlow,fallBack,flowDynamic})=>{
    if(!["1","2","3","4","5","6"].includes(ctx.body)){
      return fallBack("Opción No valida, por favor selecciona una de las opciones."
      );
    }
    switch(ctx.body){
      case "1":
        return  gotoFlow(menuBioFlow);
      case "2":
        return  gotoFlow(menuLabFlow);  
      case "3":
        return  gotoFlow(menuCoraflorFlow);
      case "4":
        ctx.body = "Saludame, y dime, En FUNDASES creemos en el poder de aprender haciendo. ¿Qué tipo de formación te interesa?"
                return  gotoFlow(faqFormaFlow);       
      //return  gotoFlow(menuContactFlow);
      case "5":
        ctx.body = "Saludame, y dime, En FUNDASES trabajamos por un futuro más limpio y equitativo. Desarrollando proyectos de seguridad alimentaria, manejo de residuos, tratamiento de aguas residuales. ¿Qué deseas conocer sobre nuestros proyectos?"
                return  gotoFlow(faqProjectFlow);
       // return  gotoFlow(menuContactFlow);
      case "6":
        return  gotoFlow(menuContactFlow);
      }
     }

    )

export {menuFlow};