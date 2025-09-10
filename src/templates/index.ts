import {createFlow} from "@builderbot/bot"
import { register } from "module"
import { mainFlow } from "./mainFlow"
import { faqFlow } from "./faqFlow"
import { faqLabFlow } from "./faqLabFlow"
import { registerFlow } from "./registerFlow"
import { menuFlow } from "./menuFlow"
import { sendImageFlow } from "./list_templates/sendImageFlow"
import { sendVoiceFlow } from "./list_templates/sendVoiceFlow"
import { sendAgrogreenFlow } from "./list_templates/sendAgrogreenFlow"
import { menuLabFlow } from "./menuLabFlow"
import { menuBioFlow } from "./menuBioFlow"
import { menuContactFlow } from "./menuContactFlow"
import { menuCoraflorFlow } from "./menuCoraflorFlow"
import { menuHojaManejoBioFlow } from "./menuHojaManejoBioFlow"
import { menuHojaManejoBioContFlow } from "./menuHojaManejoBioContFlow"
import { sendAgropluxFlow } from "./list_templates/sendAgropluxFlow"
import { sendAgrocidFlow } from "./list_templates/sendAgrocidFlow"
import { sendAgroviteFlow } from "./list_templates/sendAgroviteFlow"
import { sendAzobacFlow } from "./list_templates/sendAzobacFlow"
import { sendBeauveriaFlow } from "./list_templates/sendBeauveriaFlow"
import { sendFosforizFlow } from "./list_templates/sendFosforizFlow"
import { sendEMFlow } from "./list_templates/sendEMFlow"
import { sendEM1Flow } from "./list_templates/sendEM1Flow"
import { sendMetarhiziumFlow } from "./list_templates/sendMetarhiziumFlow"
import { sendPaecilomycesFlow } from "./list_templates/sendPaecilomycesFlow"
import { sendTrichodermaFlow } from "./list_templates/sendTrichodermaFlow"
import { sendBioFlow } from "./list_templates/sendBioFlow"
import { sendLQAFlow } from "./list_templates/sendLQAFlow"
import { sendLQSFlow } from "./list_templates/sendLQSFlow"
import { sendLMBFlow } from "./list_templates/sendLMBFlow"
import { sendCDRSFlow } from "./list_templates/sendCDRSFlow"
import { continueFaqFlow } from "./continueFaqFlow"
import { faqFormaFlow } from "./faqFormaFlow"
import { faqProjectFlow } from "./faqProjectFlow"
import { menuCentroContactFlow } from "./menuCentroContactFlow"
import {faqVentasFlow} from "./faqVentasFlow"

import { DetectIntention } from "./intention.flow"

export default createFlow([
  mainFlow,
  faqFlow,
  faqLabFlow,
  registerFlow,
  menuFlow,
  sendImageFlow,
  sendAgrogreenFlow,
  sendAgropluxFlow,
  sendAgrocidFlow,
  sendAgroviteFlow,
  sendAzobacFlow,
  sendBeauveriaFlow,
  sendBioFlow,  
  sendFosforizFlow,
  sendEMFlow,
  sendEM1Flow,
  sendLMBFlow,
  sendLQAFlow,
  sendLQSFlow,
  sendCDRSFlow, 
  sendMetarhiziumFlow,
  sendPaecilomycesFlow,
  sendTrichodermaFlow,
  sendVoiceFlow,
  menuLabFlow,
  menuBioFlow,
  menuCoraflorFlow,
  menuContactFlow,
  menuHojaManejoBioFlow,
  menuHojaManejoBioContFlow,
  menuCoraflorFlow,
  continueFaqFlow,
  faqFormaFlow,
  faqProjectFlow,
  menuCentroContactFlow,
  faqVentasFlow,
  DetectIntention
 ])