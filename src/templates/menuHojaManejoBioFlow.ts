import { addKeyword, EVENTS } from "@builderbot/bot";

const menuHojaManejoBioFlow = addKeyword(EVENTS.ACTION)
.addAnswer(
  ' ',  
  {
      capture: false
  },
  async (ctx, {provider}) => {
      const list = {
          "header": {
              "type": "text",
              "text": "Hojas de Manejo"
          },
          "body": {
              "text": "Las siguientes son las hojas de manejo de nuestros productos:"
          },
          "footer": {
              "text": ""
          },
          "action": {
              "button": "Opciones",
              "sections": [
                  {
                      "title": "PRODUCTOS BIO",
                      "rows": [
                        {
                          "id": "IGPR011V00",
                          "title": "Agrocid"             
                        },
                        {
                          "id": "IGPR05V03",
                          "title": "Agrogreen"              
                        },
                        {
                          "id": "IGPR07V00",
                          "title": "Agroplux"             
                        },                        
                        {
                          "id": "EGPR031V01",
                          "title": "Agrovite"              
                        },
                        {
                          "id": "IGPR01V00",
                          "title": "Azobac"              
                        },                        
                        {
                          "id": "IGPR02V00",
                          "title": "Fosforiz"              
                        },                        
                        {
                          "id": "IGPR06V00",
                          "title": "EM-Inóculo Microbial"            
                        },                          
                        {
                          "id": "IGPR04V00",
                          "title": "EM1-Inóculo concentrado"            
                        }       
                       
                      ]
                  }
                   
              ]
          }
      }
      await provider.sendList(`${ctx.from}@s.whatsapp.net`,list) 
      
  }
)


export { menuHojaManejoBioFlow };