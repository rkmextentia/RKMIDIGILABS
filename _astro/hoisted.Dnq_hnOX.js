import"./hoisted.DCoB97Me.js";const I=document.getElementById("contact-page-form"),n=document.getElementById("cp-submit-btn"),g=document.getElementById("cp-status"),t=document.getElementById("cp-status-title"),y=document.getElementById("cp-ref-id"),f=document.getElementById("cp-status-summary"),E=document.getElementById("cp-mailto-btn"),h=document.getElementById("cp-wa-btn");I?.addEventListener("submit",async B=>{if(B.preventDefault(),!n)return;const o=document.getElementById("cp-name").value.trim(),a=document.getElementById("cp-email").value.trim(),m=document.getElementById("cp-phone").value.trim(),s=document.getElementById("cp-company").value.trim()||"Not specified",c=document.getElementById("cp-topic").value,i=document.getElementById("cp-message").value.trim(),e=`RKMI-${Date.now().toString().slice(-6)}`,l=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),d=`========================================
RKMIDIGILABS — NEW WEBSITE ENQUIRY
========================================
Reference ID : ${e}
Submitted At : ${l} IST
Topic        : ${c}
----------------------------------------
Full Name    : ${o}
Email        : ${a}
Phone        : ${m}
Company      : ${s}
----------------------------------------
Message:
${i}
========================================
Sent via https://rkmidigilabs.vercel.app/contact`;try{const p="rkmidigi_contact_enquiries",u=JSON.parse(localStorage.getItem(p)||"[]");u.unshift({id:e,timestamp:l,name:o,email:a,phone:m,company:s,topic:c,message:i,status:"New",notes:""}),localStorage.setItem(p,JSON.stringify(u))}catch{}const r=`[RKMIDIGILABS Enquiry #${e}] ${c} — ${o}`;y&&(y.textContent=`Ref: ${e}`),f&&(f.textContent=d),E&&(E.href=`mailto:rkmvedant@gmail.com?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(d)}`),h&&(h.href=`https://wa.me/918421801742?text=${encodeURIComponent(d)}`),n.disabled=!0,n.textContent="Sending...",g?.classList.remove("hidden");try{(await fetch("https://formsubmit.co/ajax/rkmvedant@gmail.com",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:r,_template:"table",_replyto:a,_captcha:"false","Reference ID":e,"Submitted (IST)":l,"Topic / Track":c,"Full Name":o,Email:a,"Phone / WhatsApp":m,Company:s,Message:i})})).ok?(t&&(t.textContent="✓ Message Sent to rkmvedant@gmail.com"),I.reset()):t&&(t.textContent='✓ Enquiry Formatted — Click "Open in Email App" or WhatsApp to Send')}catch{t&&(t.textContent='✓ Enquiry Formatted — Click "Open in Email App" or WhatsApp to Send')}finally{n.disabled=!1,n.textContent="Send Message →",g?.scrollIntoView({behavior:"smooth",block:"nearest"})}});
