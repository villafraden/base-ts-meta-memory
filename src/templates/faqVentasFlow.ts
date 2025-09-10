import {addKeyword, EVENTS} from "@builderbot/bot"
import { config } from "../config"
import path from "path"
import fs,{stat} from "fs"
import sheetsService from "~/services/sheetsService"
import aiServices from "~/services/iaServices"
//import { continueFaqFlow } from "./ContinueFaqFlow"

const pathPrompt = path.join(
 process.cwd(),
 "assets/Prompts",
 "prompt_VentasOpenAi.txt"
 
);

const prompt = fs.readFileSync(pathPrompt,"utf-8");

export const faqVentasFlow = addKeyword(EVENTS.ACTION)
.addAction(
  async (ctx,{state, endFlow, gotoFlow,flowDynamic})=> {    
 //async (ctx,{ flowDynamic,state})=> {
   console.log(ctx);
     const newHistory = await sheetsService.getUserConv(ctx.from)
    newHistory.push({ role: 'user', content: ctx.body})
    try{
       const AI = new aiServices(config.ApiKey);
       const response = await AI.chat(prompt,newHistory)
       // const reponse = await AI.chat(prompt,[ { role:"user", content: ctx.body}])
       await sheetsService.addConverToUser(ctx.from,[{ role: 'user', content: ctx.body },{ role: 'assistant', content: response }])
       // console.log(state);
   const chunks = response.split(/(?<!\d)\.\s+/g);
        //console.log(response);
   for(const chunk of chunks){
      await flowDynamic(chunk);
      
  }
  
 //return endFlow(response);
    } catch (error){
          console.log("Error en la llamada GPT",error);
          return endFlow("Por favor, intenta de nuevo");
           // return ("Por favor, intenta de nuevo");
    }

   }

  );
