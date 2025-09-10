import { addKeyword, EVENTS } from "@builderbot/bot";

const menuHojaManejoBioContFlow = addKeyword(EVENTS.ACTION)
.addAnswer(
  ' ',  
  {
      capture: false
  },
  async (ctx, {provider}) => {
      const list = {
          "header": {
              "type": "text",
              "text": "Hojas de Manejo BioControladores"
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
                      "title": "CONTROLADORES BIOLÓGICOS",
                      "rows": [                        
                        {
                          "id": "IGPR010V00",
                          "title": "Beauveria sp"             
                        },                                            
                        {
                          "id": "IGPR09V00",
                          "title": "Metarhizium sp"            
                        },         
                        {
                          "id": "IGPR08V00",
                          "title": "Paecilomyces sp"              
                        },
                        {
                          "id": "IGPR03V00",
                          "title": "Trichoderma sp"            
                        }   
                      ]
                  }
                   
              ]
          }
      }
      await provider.sendList(`${ctx.from}@s.whatsapp.net`,list) 
      
  }
)


export { menuHojaManejoBioContFlow };