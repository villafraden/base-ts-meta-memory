import { MetaProvider as Provider } from "@builderbot/provider-meta";
import { createProvider } from "@builderbot/bot";
import { config } from "../config";

export const provider = createProvider(Provider,{
  jwtToken: process.env.jwtToken,
  numberId: process.env.numberId,
  verifyToken: process.env.verifyToken,
  version: config.version,
 //AI
  // Model: process.env.Model,
  // ApiKey: process.env.Apikey,
  // Sheets
//spreadsheetId: process.env.spreadsheetId,
//privateKey: process.env.privateKey,
//clientEmail: process.env.clientEmail


});