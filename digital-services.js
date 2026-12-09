/* Free-form NIRVO enquiry: compose the customer's message in WhatsApp. */
(function(){
 const form=document.getElementById("dsEnquiryForm");
 if(!form)return;
 const field=document.getElementById("dsEnquiryMessage");
 const counter=document.getElementById("dsCharCount");
 field?.addEventListener("input",()=>{if(counter)counter.textContent=String(field.value.length)+"/1200"});
 form.addEventListener("submit",function(event){
  event.preventDefault();
  const message=(field?.value||"").trim();
  if(!message){field?.focus();field?.setCustomValidity("Please tell us what you need.");field?.reportValidity();return}
  field.setCustomValidity("");
  const text="Hello NIRVO! I have an enquiry.\n\n"+message+"\n\nPlease share the details and next steps.";
  window.location.href="https://wa.me/919447682486?text="+encodeURIComponent(text);
 });
})();
