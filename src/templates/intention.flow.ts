import{createFlowRouting} from "@builderbot-plugins/langchain";
import { EVENTS } from "@builderbot/bot";
import { config } from "../config";
import path from "path";
import fs from "fs";
import { faqFlow } from "./faqFlow"
import { faqLabFlow } from "./faqLabFlow";
import { menuFlow } from "./menuFlow"
import { menuCoraflorFlow } from "./menuCoraflorFlow";
import { menuContactFlow } from "./menuContactFlow";
import { menuLabFlow } from "./menuLabFlow";
import { menuBioFlow } from "./menuBioFlow";
import { faqFormaFlow } from "./faqFormaFlow";
import { faqProjectFlow } from "./faqProjectFlow";
import { faqVentasFlow } from "./faqVentasFlow";


const Prompt_DETECTED = path.join(
  process.cwd(),
  "assets/prompts",
  "prompt_Detection.txt"
);
 console.log("Entre a Detection");
const promptDetected = fs.readFileSync(Prompt_DETECTED,"utf8");


export const DetectIntention = createFlowRouting
.setKeyword(EVENTS.ACTION)
.setIntentions({  
  intentions:["MENU_OPCIONES","MENU_BIO","MENU_LAB","MENU_CDRS","FAQ","FAQ_LAB","FAQ_FORMA","FAQ_PROJECT","MENU_CONTACTO","MENU_VENTAS","NO_DETECTED"],
  description: promptDetected,  
})
.setAIModel({
  modelName:"openia" as any,
  args: {
   modelName: config.Model,
   apikey: config.ApiKey,
  },
})
.create({
afterEnd(flow){
  return flow.addAction(async(ctx,{state, endFlow, gotoFlow})=>{
 try{
     console.log("INTENTION DETECT", await state.get("intention"));
    
     if((await state.get("intention") ) === "NO_DETECTED"){
      return endFlow(
        "el tema esta fuera de mis capacidades. Por favor formulame tu pregunta de forma mas especifica dentro del contexto de Bioinsumos, analisis de laboratorio  o asesoria agropuecuaria.     Si deseas ingresar a alguno de nuestros menus, puedes digitar MENU PRINCIPAL; MENU LAB, MENU BIO, MENU CORAFLOR, MENU CONTACTO"
      );
     }

 if((await state.get("intention") ) === null ){  
      return gotoFlow(menuFlow);
  }
 if((await state.get("intention") ) === "MENU_OPCIONES"){  
      return gotoFlow(menuFlow);
   }
 if((await state.get("intention") ) === "MENU_BIO"){
    return gotoFlow(menuBioFlow);
 }
   if((await state.get("intention") ) === "MENU_LAB"){
    return gotoFlow(menuLabFlow);
 }

   if((await state.get("intention") ) === "MENU_CDRS"){
    return gotoFlow(menuCoraflorFlow);
 }
   if((await state.get("intention") ) === "MENU_CONTACTO"){
    return gotoFlow(menuContactFlow);
 }
if((await state.get("intention") ) === "FAQ"){
    return gotoFlow(faqFlow);
 }
 if((await state.get("intention") ) === "FAQ_LAB"){
    return gotoFlow(faqLabFlow);
 }
  if((await state.get("intention") ) === "FAQ_FORMA"){
    return gotoFlow(faqFormaFlow);
 }
  if((await state.get("intention") ) === "FAQ_PROJECT"){
    return gotoFlow(faqProjectFlow);
 }
 if((await state.get("intention") ) === "MENU_VENTAS"){
    return gotoFlow(faqVentasFlow);
 }
 
 } catch(error){

   console.error("Error en DetectIntention:", error);
 }
  });
  },
})
