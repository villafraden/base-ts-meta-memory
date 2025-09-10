import {google} from "googleapis"
import { sheets_v4 } from "googleapis"
import { config } from "../config"

const fecha = new Date();
const fechaCorta = fecha.toLocaleDateString('es-ES'); // Formato corto español
const hora = fecha.toLocaleTimeString('es-ES');

class SheetManager{

private sheets: sheets_v4.Sheets;
private spreatsheetId: string;




constructor(spreadsheetId: string, privateKey: string, clientEmail: string){
  const auth = new google.auth.GoogleAuth({
    credentials:{
      private_key: privateKey,
      client_email: clientEmail,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  this.sheets = google.sheets({version:"v4",auth});
  this.spreatsheetId =  spreadsheetId;

}

// Funcion para verificar si  un usuario existe

async userExists(number:string): Promise<boolean>{
    try{
       const result = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreatsheetId,
        range: 'Users!A:A', // Asmiendo que los numeros de telefono estan en la  colomna A
       });

       const rows = result.data.values;
        if(rows){
          const numbers = rows.map(row => row[0]);
          return numbers.includes(number);
        }
        return false;
    } catch(error){
      console.error("Error al verificar si el usuario existe", error);
      return false;
    }

}

// funcion para crear un usuario y una pestaña

//https://docs.google.com/spreadsheets/d/1l-GusTgsGIoMUhXu2GVpZx2H8npmlHsWZ3bbaJD7kwQ/edit?usp=sharing

async createUser(number:string, name: string, mail: string,acepta_politica: string,fecha_aceptacion: Date ): Promise<void>{
  try{
    //  agregar el usuario  a la  pestaña 'user'
    await this.sheets.spreadsheets.values.append({   
      
      spreadsheetId: this.spreatsheetId,
        range:'Users!A:E',
        valueInputOption: 'RAW',
        requestBody:{
          values: [[number,name,mail,acepta_politica,fecha_aceptacion]],
        },
    });

    // Crear una nueva pestaña con el nombre del numero de telefono

    await this.sheets.spreadsheets.batchUpdate({
        spreadsheetId: this.spreatsheetId,
        requestBody:{
          requests:[
            {
              addSheet:{
                properties:{
                  title: number,
                },
              },
            },
          ],
        },
      });
  }catch(error){
    console.error("Error al crear usuario o nueva pestaña",error)
  }
 }


  // Funcion para verificar si  un usuario existe
async getUserConv(number:string): Promise<any[]>{
  try{
     const result = await this.sheets.spreadsheets.values.get({
      spreadsheetId: this.spreatsheetId,
      range: `${number}!A:B`,// Asumiendo que las respuestas estan en  A y respuestas en B´ 
     });

     const rows = result.data.values;
      if(!rows || rows.length === 0){
        
        return [];
      }

      // Tomar las ultimas preguntas/ respuestas (hasta un maximo de 3 )y revertir el orden
      const lastConversations = rows.slice(-3).reverse();
      //Formatear las respuestas en el formato solicitado
      const formattedConversations = [];
   for (let i = 0; i< lastConversations.length; i++ ){
    const [userQuestion, assistantAnswer] = lastConversations[i];
     formattedConversations.push(
      {role: "user", content: userQuestion},
      {role: "assistant", content: assistantAnswer},
     );
   }
     return formattedConversations;

  } catch(error){
    console.error("Error al obtener la conversación del usuario ", error);
    return [];
  }
 

}

  // Funcion para agregar una conversacion al inicio de la pestaña del usuario
  async addConverToUser(number:string, conversation:{role:string, content:string}[]): Promise<void>{
    try{
       
       const question = conversation.find( c => c.role === "user")?.content; 
       const answer = conversation.find( c => c.role === "assistant")?.content;
       const date = new Date().toISOString(); //Fecha con formato UTC
  
         if(!question || !answer){          
          throw new Error("La conversación debe contener tanto una pregunta  como una respuesta")
        }
  
        // Leer las filas actuales para empujarlas  hacia abajo
        const sheetData = await this.sheets.spreadsheets.values.get({
          spreadsheetId: this.spreatsheetId,
          range: `${number}!A:D`,         
        });
        
       const rows = sheetData.data.values || [];
        // Agregar la nueva conversacion en la primerafila
       rows.unshift([question,answer, date,fechaCorta]);
       // escribir las filas de nuevo en la hoja
     await this.sheets.spreadsheets.values.update({
            spreadsheetId: this.spreatsheetId,
            range: `${number}!A:D`,
            valueInputOption: 'RAW',
            
            requestBody:{
              values: rows,
            },
     });   
    } catch(error){
      console.error("Error al agregar la conversacion: ", error);
    
    }
   
  
  }


  // Funcion para verificar si  un usuario hablo HOY con el BOT

async userSpokeToTheBotToday(number:string): Promise<boolean>{
    try{
      console.log(fechaCorta); // Ejemplo: "21/5/2025"
       const result = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreatsheetId,
        range: `${number}!D:D`, // Asumiendo que la fecha de hoy esta en la columna D
       });

       const rows = result.data.values;
        if(rows){
          const numbers = rows.map(row => row[0]);
           console.log(numbers.includes(fechaCorta)); 
          return numbers.includes(fechaCorta);
        }
        return false;
    } catch(error){
      console.error("Error al verificar si la fecha de hoy existe en la conversacion con el usuario", error);
      return false;
    }

}

}

export default new SheetManager(
  config.spreadsheetId,
  config.privateKey,
  config.clientEmail
);
