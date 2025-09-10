import { addKeyword, EVENTS } from "@builderbot/bot"
import { faqFlow } from "./faqFlow";
import sheetsService from "~/services/sheetsService";
import { registerFlow } from "./registerFlow";
import { menuFlow } from "./menuFlow";
import { DetectIntention } from "./intention.flow";


const mainFlow = addKeyword(EVENTS.WELCOME)

/*.addAction(async(ctx, ctxFn)=>{
          console.log("Voy a entrar a userTalkBotToday");
          console.log(ctx.from);
         const userTalkBotToday = await sheetsService.userSpokeToTheBotToday(ctx.from)
          
         if(userTalkBotToday){
           console.log("Voy a entrar a DetectIntention");
          return ctxFn.gotoFlow(DetectIntention)        
        
         }
         /*else{  
                    console.log("Voy a entrar a faqFlow");
             //ctxFn.gotoFlow(DetectIntention)
            // ctxFn.gotoFlow(menuFlow)
            ctxFn.gotoFlow(faqFlow)
          
      }*/
  
     //return 
  //})

.addAction(async(ctx, ctxFn)=>{
  const isUser = await sheetsService.userExists(ctx.from)
   //console.log(faqFlow);
   
      if(!isUser){
        return ctxFn.gotoFlow(registerFlow)
                
      }else{  

         console.log("Voy a entrar a userTalkBotToday");       
         const userTalkBotToday = await sheetsService.userSpokeToTheBotToday(ctx.from)
          
         if(userTalkBotToday){
           console.log("Voy a entrar a DetectIntention");
          return ctxFn.gotoFlow(DetectIntention)        
        
         }else{
             console.log("Voy a entrar a menuFlow");
             //ctxFn.gotoFlow(DetectIntention)
             ctxFn.gotoFlow(menuFlow)
         }
            // ctxFn.gotoFlow(faqFlow)
      }
  
     //return 
  })

  
// async//ctx,{state, endFlow, gotoFlow})=> {
///            return //avor, intenta de nuevo");mainFlow = {,c}word(EVENTS.WELCOME)
//.add{
//   return ctxFn.gotoFlow(faqFlow)
//})*/

    //.addAnswer(`🙌 Hello welcome to this *Chatbot*`)
  export {mainFlow};
    