import { addKeyword, EVENTS } from "@builderbot/bot";
import { menuFlow } from "./menuFlow";

const menuContactFlow = addKeyword(EVENTS.ACTION)
.addAnswer(`Las siguientes son nuestras opciones de contacto: 

1. 🌱 Punto de Venta Bogotá.
2. 🔬 Laboratorios.
3. 🏵️ Centro de Desarrollo Social Sostenible.
4. 🔙 Regresar al menú anterior.
 `,          
  {capture: true},
  async (ctx, {gotoFlow,fallBack,flowDynamic})=>{
    if(!["1","2","3","4"].includes(ctx.body)){
      return fallBack("Opción No valida, por favor selecciona una de las opciones."
      );
    }
    switch(ctx.body){
  case "1":
        return  await flowDynamic(`
 - 🌱 Punto de Venta Bogotá:
  Dirección: 
   Carrera 74A No. 80-57 Bogotá. 
  Correos: 
   centrodecontacto@fundases.com 
   servicioalcliente@fundases.com 
   
  Tel: 601 379 6735 / 320 340 9239  

  Horario: Lunes A Viernes 7am A 4pm `)
 case "2":
        return  await flowDynamic(`
  - 🔬 Laboratorios:

 Dirección: 
  Entrada vehicular: Calle 89 No. 87A-50 Bogotá.
  Entrada peatonal: Calle 90 No. 87-69 Bogotá.
 Correos: 
   centrodecontacto@fundases.com 
   servicliente.lab@fundases.com
   
 Tel: 601 379 6735 / 321 203 6092  

 Horario: Lunes A Viernes 7am A 4pm `)
case "3":
      return  await flowDynamic(`
- 🏵️ Centro de Desarrollo Social Sostenible CORAFLOR:

Dirección: Km 1.5 vía Puente piedra - Subachoque. Madrid - Cundinamarca. 
Correos: 
 servicliente.coraflor@fundases.com 
 cursosyvisitas@fundases.com 
 
Tel: 320 846 4323 

Horario: Lunes A Viernes 7am A 4pm
         Sabados 7am A 11:30pm
  `)
case "4":
        return  gotoFlow(menuFlow);       
        
    }
    }

    )

    export {menuContactFlow}; 