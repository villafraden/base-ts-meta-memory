import { addKeyword, EVENTS } from "@builderbot/bot"
import { faqFlow } from "./faqFlow";
import sheetsService from "~/services/sheetsService";
import { registerFlow } from "./registerFlow";


//import { DetectIntention } from "./intention.flow";


const continueFaqFlow = addKeyword(EVENTS.WELCOME)
.addAction(async(ctx, ctxFn)=>{

         ctxFn.gotoFlow(faqFlow)
      
  
     //return 
  })
       

    export {continueFaqFlow};