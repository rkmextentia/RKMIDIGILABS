import"./hoisted.DCoB97Me.js";const d=document.getElementById("home-career-form"),u=document.getElementById("hc-confirmation"),r=document.getElementById("hc-wa-link"),l=document.getElementById("hc-mail-link");d?.addEventListener("submit",s=>{s.preventDefault();const t=document.getElementById("hc-name")?.value.trim()||"",n=document.getElementById("hc-phone")?.value.trim()||"",o=document.getElementById("hc-email")?.value.trim()||"",e=document.getElementById("hc-track")?.value||"General Career Guidance",a=document.getElementById("hc-country")?.value||"India",c=`Hi RKMIDIGILABS,

I would like a FREE Career Consultation.

Name: ${t}
Phone: ${n}
Email: ${o}
Track: ${e}
Country: ${a}`;try{const m="rkmidigi_consultation_enquiries",i=JSON.parse(localStorage.getItem(m)||"[]");i.unshift({id:`CONS-${Date.now().toString().slice(-6)}`,timestamp:new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),name:t,phone:n,email:o,track:e,country:a,status:"New",notes:""}),localStorage.setItem(m,JSON.stringify(i))}catch{}r&&(r.href=`https://wa.me/918421801742?text=${encodeURIComponent(c)}`),l&&(l.href=`mailto:rkmvedant@gmail.com?subject=${encodeURIComponent(`Career Consultation Request: ${e}`)}&body=${encodeURIComponent(c)}`),u?.classList.remove("hidden")});
