import"./hoisted.CRf_oe8y.js";const g=document.getElementById("contact-page-form"),a=document.getElementById("cp-submit-btn"),I=document.getElementById("cp-status"),t=document.getElementById("cp-status-title"),y=document.getElementById("cp-ref-id"),f=document.getElementById("cp-status-summary"),b=document.getElementById("cp-mailto-btn"),h=document.getElementById("cp-gmail-btn"),E=document.getElementById("cp-wa-btn");g?.addEventListener("submit",async B=>{if(B.preventDefault(),!a)return;const c=document.getElementById("cp-name").value.trim(),m=document.getElementById("cp-email").value.trim(),l=document.getElementById("cp-phone").value.trim(),d=document.getElementById("cp-company").value.trim()||"Not specified",s=document.getElementById("cp-topic").value,r=document.getElementById("cp-message").value.trim(),n=`RKMI-${Date.now().toString().slice(-6)}`,p=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),i=`========================================
RKMIDIGILABS — NEW WEBSITE ENQUIRY
========================================
Reference ID : ${n}
Submitted At : ${p} IST
Topic        : ${s}
----------------------------------------
Full Name    : ${c}
Email        : ${m}
Phone        : ${l}
Company      : ${d}
----------------------------------------
Message:
${r}
========================================
Sent via https://rkmidigilabs.vercel.app/contact`;try{const o="rkmidigi_contact_enquiries",e=JSON.parse(localStorage.getItem(o)||"[]");e.unshift({id:n,timestamp:p,name:c,email:m,phone:l,company:d,topic:s,message:r,status:"New",notes:""}),localStorage.setItem(o,JSON.stringify(e))}catch{}const u=`[RKMIDIGILABS Enquiry #${n}] ${s} — ${c}`;y&&(y.textContent=`Ref: ${n}`),f&&(f.textContent=i),b&&(b.href=`mailto:rkmvedant@gmail.com?subject=${encodeURIComponent(u)}&body=${encodeURIComponent(i)}`),h&&(h.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("rkmvedant@gmail.com")}&su=${encodeURIComponent(u)}&body=${encodeURIComponent(i)}`),E&&(E.href=`https://wa.me/918421801742?text=${encodeURIComponent(i)}`),a.disabled=!0,a.textContent="Sending...",I?.classList.remove("hidden");try{const o=await fetch("https://formsubmit.co/ajax/rkmvedant@gmail.com",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:u,_template:"table",_replyto:m,_captcha:"false","Reference ID":n,"Submitted (IST)":p,"Topic / Track":s,"Full Name":c,Email:m,"Phone / WhatsApp":l,Company:d,Message:r})}),e=await o.json().catch(()=>({}));o.ok&&(e.success===!0||e.success==="true")?(t&&(t.textContent=`✓ Message Sent to rkmvedant@gmail.com (Ref: ${n})`),g.reset()):typeof e.message=="string"&&/activat/i.test(e.message)?t&&(t.textContent="One-time setup required: Open rkmvedant@gmail.com (Inbox/Spam) and click the FormSubmit activation link."):t&&(t.textContent="Unable to send automatically right now. Please try again in a moment.")}catch{t&&(t.textContent="Network error — could not send email automatically. Please try again.")}finally{a.disabled=!1,a.textContent="Send Message →",I?.scrollIntoView({behavior:"smooth",block:"nearest"})}});
