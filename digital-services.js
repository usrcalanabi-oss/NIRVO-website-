/* NIRVO customer service form: prepare a detailed WhatsApp enquiry. */
(function(){
 const form=document.getElementById("dsEnquiryForm");
 if(!form)return;
 const messageField=document.getElementById("dsEnquiryMessage");
 const counter=document.getElementById("dsCharCount");
 messageField?.addEventListener("input",()=>{if(counter)counter.textContent=String(messageField.value.length)+"/1800"});
 form.addEventListener("submit",function(event){
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const value=(key)=>String(data.get(key)||"").trim();
  const lines=[
   "Hello NIRVO Customer Service,","","I would like to make an enquiry.","",
   "CUSTOMER DETAILS","Name: "+value("customerName"),
   "Phone / WhatsApp: "+value("customerPhone"),
   "Email: "+(value("customerEmail")||"Not provided"),"",
   "ENQUIRY DETAILS","Category: "+value("category"),
   "Estimated budget: "+value("budget"),"Required timeline: "+value("timeline"),
   "Reference website: "+(value("reference")||"Not provided"),"",
   "REQUIREMENT / MESSAGE",value("message"),"",
   "Please review my request and let me know the next steps. Thank you."
  ];
  window.location.href="https://wa.me/919447682486?text="+encodeURIComponent(lines.join("\n"));
 });
})();
