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


// Contact form: prepare a message in the visitor's email application.
// GitHub Pages is static, so this form does not claim to send/store messages itself.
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
    const body=encodeURIComponent("نام: "+name+"\nایمیل پاسخ: "+replyTo+"\nموضوع: "+topic+"\n\nمتن پیام:\n"+message);
    const status=document.getElementById("contactFormStatus");
    if(status) status.textContent="برنامه ایمیل شما در حال باز شدن است؛ لطفاً پیام آماده‌شده را بررسی و ارسال کنید.";
    window.location.href="mailto:yahyataheri@outlook.com?subject="+subject+"&body="+body;
  });
}
