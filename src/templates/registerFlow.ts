import { addKeyword, EVENTS } from "@builderbot/bot"
import { date } from "zod";
import sheetsService from "~/services/sheetsService";
import { menuFlow } from "./menuFlow";

const registerFlow = addKeyword(EVENTS.ACTION)

 .addAnswer(`Hola , Bienvenido(a) a Fundases. 
Soy FundaFlash Tu asesor virtual, estoy listo para ayudarte y resolver tus dudas*
`) 
.addAnswer(`🙌 Al continuar en este canal, aceptas nuestra política de tratamiento de datos, que puedes consultar en https://www.fundases.net/_files/ugd/133dba_a14095727a644e7197850d443e05a2cf.pdf 

Si no estás de acuerdo, puedes hacer tus consultas en nuestra pagina:
https://www.fundases.net/ `, { capture:true, buttons:[{body:"Acepto"},{body:"No acepto"}]},  
async(ctx, ctxFn) => {
  console.log(ctx.body)
  if(ctx.body === "No acepto") {
   return ctxFn.endFlow("¡Muchas gracias por tu tiempo! Será en otra ocasión. ¡Hasta la próxima! 👋")
  } else if(ctx.body === "Acepto"){
    await ctxFn.flowDynamic("Perfecto, voy a procedera hacerte algunas preguntas") 

  }else {
   return ctxFn.fallBack("tienes que elegir una de las opciones!")
  }
})

.addAnswer('Quieres comenzar con el Registro?', { capture:true, buttons:[{body:"Si, quiero!"},{body:"No, Gracias!"}]},
  async(ctx, ctxFn) => {
       if(ctx.body === "No, Gracias!") {
        return ctxFn.endFlow("El registro fue cancelado, puedes volver a escribirle al bot para registrarte")
       } else if(ctx.body === "Si, quiero!"){
         await ctxFn.flowDynamic(" ")         
       }else {
        return ctxFn.fallBack("tienes que elegir una de las opciones!")
       }
  })

.addAnswer('Cual es tu nombre?',{ capture: true},
  async(ctx, ctxFn) => {
   await ctxFn.flowDynamic("Perfecto " + ctx.body + "! ")
   await ctxFn.state.update({"name": ctx.body})
 })
 .addAnswer('Cual es tu Email?',{ capture: true},
  async(ctx, ctxFn) => {
   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailRegex.test(ctx.body)){
      return ctxFn.fallBack("por favor, ingresa un correo electronico valido. ");
    }
    const state = ctxFn.state.getMyState()
    await sheetsService.createUser(ctx.from, state.name,ctx.body,'SI', new Date() )
    await ctxFn.flowDynamic("Excelente! tus datos ya fueron registrados.");
   
     ctxFn.gotoFlow(menuFlow)
 
  } )

  export {registerFlow};