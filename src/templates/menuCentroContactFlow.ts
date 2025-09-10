import { addKeyword, EVENTS } from "@builderbot/bot";
import { menuFlow } from "./menuFlow";

const menuCentroContactFlow = addKeyword(EVENTS.ACTION)
.addAnswer(`La siguients es nuestra informacion de contacto para efectuar pedidos, realizar incripcion a capacitaciones, y pagos: 

1. 🌱 Punto de Venta.
2. 🎓 Cursos, Capacitaciones y Asesorías.
3. 🏛️ Proyectos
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
   
  Tel: 601 3796735 / 320 3409239 / 320 8472066

  Horario: Lunes A Viernes 7am A 4pm `)
 case "2":
        return  await flowDynamic(`
 - 🎓 Cursos, Capacitaciones y Asesorías:

 Dirección: Km 1.5 vía Puente piedra - Subachoque. Madrid - Cundinamarca. 
Correos: 
 cursosyvisitas@fundases.com
 centrodecontacto@fundases.com 
 servicioalcliente@fundases.com
 servicliente.coraflor@fundases.com 
 
Tel: 320 8464323 / 320 3409239 / 320 8472066

Horario: Lunes A Viernes 7am A 4pm
         Sabados 7am A 11:30pm
  `)
case "3":
      return  await flowDynamic(`
- 🏛️ Proyectos:
Dirección: 
   Carrera 74A No. 80-57 Bogotá. 
  Correos: 
   proyectos@fundases.com
   ambiental@fundases.com
   centrodecontacto@fundases.com 
   servicioalcliente@fundases.com 
   
  Tel: 601 3796735 / 320 3409239 
       320 8472066 / 316 8239192

  Horario: Lunes A Viernes 7am A 4pm 
  `)
case "4":
        return  gotoFlow(menuFlow);       
        
    }
    }

    )

    export {menuCentroContactFlow}; 