const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();
// Keep the APK action disabled until the signed installer is uploaded.
const apkButton=document.getElementById("apkButton");
if(apkButton){
  apkButton.addEventListener("click",(event)=>{
    if(apkButton.getAttribute("aria-disabled")==="true"){
      event.preventDefault();
      document.getElementById("apkStatus")?.scrollIntoView({behavior:"smooth",block:"center"});
    }
  });
}



/* Dedicated contact page: prepare the completed message for the visitor's email app.
   GitHub Pages is static; the visitor confirms sending in their own email application. */
const contactForm=document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    if(!contactForm.reportValidity()) return;
    const data=new FormData(contactForm);
    const name=String(data.get("name")||"").trim();
    const replyTo=String(data.get("email")||"").trim();
    const topic=String(data.get("topic")||"").trim();
    const message=String(data.get("message")||"").trim();
    const subject=encodeURIComponent("پیام از سایت شینا: "+topic);
    const body=encodeURIComponent("نام: "+name+"\nایمیل پاسخ: "+replyTo+"\nشماره تماس: "+String(data.get("phone")||"ثبت نشده")+"\nموضوع: "+topic+"\n\nمتن پیام:\n"+message);
    const status=document.getElementById("contactFormStatus");
    if(status) status.textContent="برنامه ایمیل شما باز می‌شود؛ پیام را بررسی کنید و سپس ارسال را بزنید.";
    window.location.href="mailto:yahyataheri@outlook.com?subject="+subject+"&body="+body;
  });
}
