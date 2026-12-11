(function(){
 const PHONE="919447682486";
 const root=document.getElementById("nirvoAssist");
 if(!root)return;
 const panel=document.getElementById("nirvoAssistPanel");
 const launch=document.getElementById("nirvoAssistLaunch");
 const close=document.getElementById("nirvoAssistClose");
 const chat=document.getElementById("nirvoAssistChat");
 const form=document.getElementById("nirvoAssistForm");
 const input=document.getElementById("nirvoAssistInput");
 let lastUserMessage="";
 function open(){panel.hidden=false;launch.setAttribute("aria-expanded","true");input.focus()}
 function shut(){panel.hidden=true;launch.setAttribute("aria-expanded","false");launch.focus()}
 launch.addEventListener("click",()=>panel.hidden?open():shut());
 close.addEventListener("click",shut);
 function addMessage(text,who,action){
  const item=document.createElement("div");item.className="assist-message "+who;
  const label=document.createElement("b");label.textContent=who==="user"?"YOU":"NIRVO ASSIST";
  const p=document.createElement("p");p.textContent=text;item.append(label,p);
  if(action){const a=document.createElement("a");a.className="assist-action";a.href=action.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent=action.label;item.append(a)}
  chat.append(item);chat.scrollTop=chat.scrollHeight;
 }
 const answers=[
  {keys:["hi","hello","hey","good morning","good evening","good afternoon"],reply:"Hello! Welcome to NIRVO. I can guide you to products, website development, orders or custom technology projects. Ask me anything or choose a topic below."},
  {keys:["product","catalog","catalogue","price","products"],reply:"Explore NIRVO's product collection for AI computing, robotics, industrial IoT, networking and smart systems. Product pages show concept details; final availability and quotations are confirmed by our team.",link:{href:"products.html",label:"Explore NIRVO products ↗"}},
  {keys:["website","web design","web development","900","website price","starter"],reply:"NIRVO website development starts at ₹900 for a simple one-page responsive starter website. Extra pages, ecommerce, backend features, domains and paid services are quoted separately after scope confirmation.",link:{href:"#digital-services",label:"View website services ↗"}},
  {keys:["order","cart","delivery","payment","track"],reply:"For an order or delivery question, share your order reference and the item name with our team. A website enquiry is not a confirmed paid order; availability, delivery and payment are confirmed separately."},
  {keys:["robot","robotics","arduino","iot","electronics","sensor","custom project","project"],reply:"NIRVO works across robotics, embedded electronics, IoT, AI computing and connected systems. Tell us the problem, required features and budget so our team can review a practical solution.",link:{href:"marketplace.html#projectForm",label:"Submit a project ↗"}},
  {keys:["contact","support","human","person","team","whatsapp"],reply:"You can contact the NIRVO team directly on WhatsApp. Your message will open with the text filled in; press Send in WhatsApp to deliver it."},
  {keys:["about","nirvo","company"],reply:"NIRVO is an emerging technology venture exploring robotics, intelligent hardware and connected systems—Create. Build. Solve."},
  {keys:["help","what can you do","options"],reply:"I can answer saved FAQs about products, website services, orders, robotics, IoT and contacting NIRVO. For a question outside these topics, send it to our team on WhatsApp."}
 ];
 function answerFor(message){
  const q=message.toLowerCase().replace(/[^a-z0-9₹ ]/g," ").replace(/\s+/g," ").trim();
  if(!q)return "Please type a question so I can help.";
  const found=answers.find(item=>item.keys.some(key=>q===key||q.includes(key)));
  if(found)return {text:found.reply,link:found.link};
  return {text:"I don't have a saved answer for that yet. I won't guess. Send your exact question to the NIRVO team and a person can help you.",link:null};
 }
 function sendToWhatsApp(message){
  const text="Hello NIRVO, I visited your website.\n\n"+message;
  window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(text),"_blank","noopener");
 }
 function submitMessage(message){
  const clean=message.trim();if(!clean)return;
  lastUserMessage=clean;addMessage(clean,"user");
  const result=answerFor(clean);
  addMessage(typeof result==="string"?result:result.text,"bot",typeof result==="object"?result.link:null);
  if(typeof result==="object"&&!result.link){
   const wa=document.createElement("button");wa.type="button";wa.className="assist-action";wa.textContent="Send this question on WhatsApp ↗";wa.addEventListener("click",()=>sendToWhatsApp(clean));chat.lastElementChild.append(wa);
  }
 }
 form.addEventListener("submit",e=>{e.preventDefault();const value=input.value;input.value="";submitMessage(value)});
 root.querySelectorAll("[data-assist-topic]").forEach(button=>button.addEventListener("click",()=>submitMessage(button.dataset.assistTopic)));
 document.getElementById("nirvoAssistWhatsApp").addEventListener("click",()=>sendToWhatsApp(lastUserMessage||"I have a question about NIRVO. Please help me."));
})();
