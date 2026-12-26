import{s as I,a as je,g as Fe,b as He}from"./supabase.BTesOddt.js";import{b as Je,c as Ve}from"./idb.C3fpF4UB.js";import"./hoisted.DCoB97Me.js";const xe=document.getElementById("admin-static-data"),{staticPosts:Ae=[],staticCourses:ie=[]}=xe?JSON.parse(xe.textContent||"{}"):{staticPosts:[],staticCourses:[]},Ge=4322,F=["localhost","127.0.0.1","::1"].includes(window.location.hostname)||window.location.hostname.startsWith("192.168.")||window.location.hostname.startsWith("10.")||window.location.hostname.endsWith(".local"),x=F?`${window.location.protocol}//${window.location.hostname}:${Ge}`:window.location.origin,y=sessionStorage.getItem("rkmidigi_admin_token"),ze=parseInt(sessionStorage.getItem("rkmidigi_admin_expires")||"0",10);(!y||Date.now()>ze)&&(sessionStorage.removeItem("rkmidigi_admin_token"),sessionStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_expires"),window.location.replace("/admin/login?auth_prompt=1"));function qe(){localStorage.removeItem("rkmidigi_admin_token"),localStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_token"),sessionStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_expires"),window.location.href="/admin/login?logged_out=1"}const we=document.getElementById("logout-btn"),Ee=document.getElementById("modal-logout-btn");we&&we.addEventListener("click",qe);Ee&&Ee.addEventListener("click",qe);const Ie=document.getElementById("profile-btn"),$=document.getElementById("profile-modal"),ke=document.getElementById("close-profile-btn"),Be=document.getElementById("modal-close-btn");function Ke(){$&&$.classList.remove("hidden")}function H(){$&&$.classList.add("hidden")}Ie&&Ie.addEventListener("click",Ke);ke&&ke.addEventListener("click",H);Be&&Be.addEventListener("click",H);$&&$.addEventListener("click",e=>{e.target===$&&H()});window.addEventListener("keydown",e=>{e.key==="Escape"&&H()});let b=[];function r(e,t=!1){const n=document.getElementById("status-toast"),s=document.getElementById("status-text");n&&s&&(s.textContent=e,n.className=`my-4 p-3 rounded-lg border text-xs font-bold flex items-center justify-between ${t?"bg-amber-50 border-amber-300 text-amber-900":"bg-emerald-50 border-emerald-300 text-emerald-800"}`,n.classList.remove("hidden"),setTimeout(()=>{n.classList.add("hidden")},6e3))}async function le(){let e=[...Ae||[]];try{const t=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]");if(Array.isArray(t))for(const n of t)e.some(s=>s.slug===n.slug)||e.unshift(n)}catch{}try{const t=await Ve();if(Array.isArray(t))for(const n of t){const s=e.findIndex(i=>i.slug===n.slug);s>-1?e[s]={...e[s],...n}:e.unshift(n)}}catch{}e=e.map(t=>{try{const n=localStorage.getItem(`rkmidigi_post_edit_${t.slug}`);if(n)return{...t,...JSON.parse(n)}}catch{}return t});try{const t=JSON.parse(localStorage.getItem("rkmidigi_post_toggles")||"{}");e=e.map(n=>typeof t[n.slug]=="boolean"?{...n,published:t[n.slug]}:n)}catch{}try{const t=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");Array.isArray(t)&&(e=e.filter(n=>!t.includes(n.slug)))}catch{}try{const{data:t,error:n}=await I.from("posts").select("*");if(!n&&Array.isArray(t)&&t.length>0)for(const s of t){const i={slug:s.slug,title:s.title,category:s.category,date:s.date,readTime:s.read_time,featured:s.featured,published:s.published,youtubeUrl:s.youtube_url,image:s.image,summary:s.summary,tags:Array.isArray(s.tags)?s.tags:[],body:s.body,author:s.author},a=e.findIndex(o=>o.slug===i.slug);a>-1?e[a]={...e[a],...i}:e.unshift(i)}}catch{}if(F)try{const t=await fetch(`${x}/api/admin/posts`,{headers:{Authorization:`Bearer ${y}`}});if(t.ok){const n=await t.json();n.success&&Array.isArray(n.posts)&&n.posts.length>0&&(e=n.posts)}}catch{}b=e,de(b),re(b)}function de(e){const t=document.getElementById("stat-total"),n=document.getElementById("stat-published"),s=document.getElementById("stat-drafts"),i=document.getElementById("stat-videos");t&&(t.textContent=e.length.toString()),n&&(n.textContent=e.filter(a=>a.published!==!1).length.toString()),s&&(s.textContent=e.filter(a=>a.published===!1).length.toString()),i&&(i.textContent=e.filter(a=>!!a.youtubeUrl).length.toString())}function re(e){const t=document.getElementById("posts-table-body");if(t){if(e.length===0){t.innerHTML=`
        <tr>
          <td colspan="7" class="py-12 text-center text-slate-500">
            <p class="text-sm font-bold text-slate-700">No blog posts found.</p>
            <p class="text-xs text-slate-400 mt-1">Click "+ New Post / Video" above to create your first article.</p>
          </td>
        </tr>
      `;return}t.innerHTML=e.map(n=>{const s=!!n.youtubeUrl,i=n.featured,a=n.published!==!1;return`
        <tr class="hover:bg-slate-50/80 transition-colors">
          <td class="py-3.5 px-4"><input type="checkbox" class="blog-row-check cursor-pointer" data-slug="${n.slug}" aria-label="Select ${n.title}" /></td>
          <td class="py-3.5 px-4">
            <div class="flex items-center gap-2.5">
              ${i?'<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">FEATURED</span>':""}
              ${a?"":'<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold uppercase tracking-wider">DRAFT</span>'}
              <a href="/admin/edit?slug=${encodeURIComponent(n.slug)}" class="font-bold text-black hover:text-[#EA580C] transition-colors leading-snug">
                ${n.title}
              </a>
            </div>
            <div class="text-[11px] text-slate-500 font-mono mt-1">
              Slug: /blog/${n.slug} • ${n.readTime||"4 min read"}
            </div>
          </td>

          <td class="py-3.5 px-4 whitespace-nowrap">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-800 border border-slate-300">
              ${n.category}
            </span>
          </td>

          <td class="py-3.5 px-4 whitespace-nowrap text-slate-600 font-mono text-xs">
            ${n.date||"N/A"}
          </td>

          <td class="py-3.5 px-4 whitespace-nowrap">
            ${s?`
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-700 border border-red-200">
                <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                VIDEO
              </span>
            `:`
              <span class="text-[11px] text-slate-400 font-mono">Article Only</span>
            `}
          </td>

          <!-- Single Publish / Unpublish Toggle Button -->
          <td class="py-3.5 px-4 whitespace-nowrap">
            <button 
              type="button" 
              onclick="togglePublishPost('${n.slug}', this)"
              id="pub-btn-${n.slug}"
              class="publish-toggle-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs ${a?"bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-amber-100 hover:text-amber-900 hover:border-amber-300":"bg-amber-100 text-amber-900 border border-amber-300 hover:bg-emerald-100 hover:text-emerald-800 hover:border-emerald-300"}"
              title="${a?"Status: Published. Click to Unpublish (set to Draft)":"Status: Unpublished. Click to Publish (make Live)"}"
            >
              <span class="w-2 h-2 rounded-full ${a?"bg-emerald-500":"bg-amber-500"}"></span>
              <span class="btn-label">${a?"Published":"Unpublished"}</span>
            </button>
          </td>

          <td class="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
            <button 
              type="button" 
              onclick="openSocialPushModal('${n.slug}')"
              class="inline-block px-2.5 py-1 rounded bg-[#0A2563] hover:bg-[#163F93] text-white font-bold text-xs transition-colors shadow-xs"
              title="Broadcast & Push to Social Media"
            >
              🚀 Push
            </button>
            <a 
              href="/admin/edit?slug=${encodeURIComponent(n.slug)}" 
              class="inline-block px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              Edit
            </a>
            <a 
              href="/blog/${n.slug}/" 
              target="_blank" 
              class="inline-block px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              View ↗
            </a>
            <button 
              type="button" 
              onclick="deletePost('${n.slug}', '${n.title.replace(/'/g,"\\'")}')"
              class="inline-block px-2.5 py-1 rounded text-red-600 hover:bg-red-50 hover:text-red-800 font-bold text-xs transition-colors"
            >
              Delete
            </button>
          </td>
        </tr>
      `}).join("")}}async function We(e,t){const n=b.find(s=>s.slug===e);if(n){if(t&&t.classList.add("opacity-50","pointer-events-none"),n.published=!n.published,de(b),t){const s=n.published;t.className=`publish-toggle-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs ${s?"bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-amber-100 hover:text-amber-900 hover:border-amber-300":"bg-amber-100 text-amber-900 border border-amber-300 hover:bg-emerald-100 hover:text-emerald-800 hover:border-emerald-300"}`,t.title=s?"Status: Published. Click to Unpublish (set to Draft)":"Status: Unpublished. Click to Publish (make Live)",t.innerHTML=`<span class="w-2 h-2 rounded-full ${s?"bg-emerald-500":"bg-amber-500"}"></span><span class="btn-label">${s?"Published":"Unpublished"}</span>`}try{const s=JSON.parse(localStorage.getItem("rkmidigi_post_toggles")||"{}");s[e]=n.published,localStorage.setItem("rkmidigi_post_toggles",JSON.stringify(s)),localStorage.setItem("rkmidigi_post_toggle",JSON.stringify({slug:e,published:n.published,timestamp:Date.now()}))}catch{}try{new BroadcastChannel("rkmidigi_blog_channel").postMessage({type:"POST_PUBLISH_TOGGLED",slug:e,published:n.published,timestamp:Date.now()})}catch{}try{await I.from("posts").update({published:n.published}).eq("slug",e)}catch{}if(F)try{await fetch(`${x}/api/admin/posts/${e}/toggle-publish`,{method:"POST",headers:{Authorization:`Bearer ${y}`}})}catch{}r(n.published?"✅ Post marked as Published!":"⚠️ Post marked as Unpublished (Draft)!"),J(),t&&t.classList.remove("opacity-50","pointer-events-none")}}window.togglePublishPost=We;window.deletePost=async(e,t)=>{if(confirm(`Are you sure you want to remove the post "${t}" from the active post store?`)){try{const n=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");n.includes(e)||(n.push(e),localStorage.setItem("rkmidigi_deleted_posts",JSON.stringify(n)));const i=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]").filter(a=>a.slug!==e);localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(i))}catch{}try{await Je(e)}catch{}try{new BroadcastChannel("rkmidigi_blog_channel").postMessage({type:"POST_DELETED",slug:e,timestamp:Date.now()})}catch{}try{await I.from("posts").delete().eq("slug",e)}catch{}if(F)try{await fetch(`${x}/api/admin/posts/${e}`,{method:"DELETE",headers:{Authorization:`Bearer ${y}`}})}catch{}b=b.filter(n=>n.slug!==e),de(b),re(b),r(`🗑️ Post "${t}" was removed.`)}};let T="";function Xe(e){let t=b.find(f=>f.slug===e);t||(t=(Ae||[]).find(f=>f.slug===e)),t||(t={slug:e,title:e,summary:"",tags:[]}),T=e;const n=document.getElementById("social-push-modal"),s=document.getElementById("push-modal-slug"),i=document.getElementById("push-modal-title"),a=document.getElementById("push-modal-copy"),o=document.getElementById("push-modal-char-count"),l=document.getElementById("push-modal-status");s&&(s.textContent=`/blog/${e}`),i&&(i.textContent=t.title),l&&l.classList.add("hidden");const d=`${window.location.origin}/company-profile`,u=`${window.location.origin}/blog/${e}/`,p=Array.isArray(t.tags)?t.tags:[],g=(p.length?p.map(f=>"#"+f.replace(/\s+/g,"")):["#AIGovernance","#RKMIDIGILABS"]).join(" "),c=`📢 ${t.title}

${t.summary?t.summary+`

`:""}📖 Article Analysis: ${u}
🏢 Company Profile & Corporate Brochure: ${d}

${g}`;a&&(a.value=c,o&&(o.textContent=`${c.length} chars`)),n&&n.classList.remove("hidden")}window.openSocialPushModal=Xe;const P=document.getElementById("social-push-modal"),Le=document.getElementById("close-push-modal-btn"),$e=document.getElementById("done-push-modal-btn"),k=document.getElementById("push-modal-copy"),Se=document.getElementById("push-modal-char-count");function ce(){P&&P.classList.add("hidden")}Le&&Le.addEventListener("click",ce);$e&&$e.addEventListener("click",ce);P&&P.addEventListener("click",e=>{e.target===P&&ce()});k&&k.addEventListener("input",()=>{Se&&(Se.textContent=`${k.value.length} chars`)});document.getElementById("modal-copy-text-btn")?.addEventListener("click",async()=>{const e=k?.value||"";if(e)try{await navigator.clipboard.writeText(e),r("📋 Copied full social message & links to clipboard! Ready to paste into LinkedIn or WhatsApp.")}catch{k.select(),document.execCommand("copy"),r("📋 Copied to clipboard!")}});document.getElementById("modal-launch-linkedin")?.addEventListener("click",()=>{const e=`${window.location.origin}/blog/${T}/`;window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});document.getElementById("modal-launch-twitter")?.addEventListener("click",()=>{const e=k?.value||"";window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});document.getElementById("modal-launch-whatsapp")?.addEventListener("click",()=>{const e=k?.value||"";window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`,"_blank","width=800,height=700")});document.getElementById("modal-launch-facebook")?.addEventListener("click",()=>{const e=`${window.location.origin}/blog/${T}/`;window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});const _=document.getElementById("modal-webhook-push-btn");_&&_.addEventListener("click",async()=>{const e=b.find(t=>t.slug===T);if(e){_.setAttribute("disabled","true"),_.innerHTML="<span>Broadcasting...</span>";try{const n=await(await fetch(`${x}/api/admin/social-push`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${y}`},body:JSON.stringify({title:e.title,summary:e.summary,url:`/blog/${T}/`,customCopy:k?.value,tags:e.tags})})).json(),s=document.getElementById("push-modal-status");s&&(s.textContent=n.message||"Broadcasted successfully to social media!",s.className="text-xs font-bold text-center mt-2 text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200",s.classList.remove("hidden"))}catch{const n=document.getElementById("push-modal-status");n&&(n.textContent="Broadcast request completed locally.",n.className="text-xs font-bold text-center mt-2 text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200",n.classList.remove("hidden"))}finally{_.removeAttribute("disabled"),_.innerHTML="<span>🚀 Broadcast via Configured Webhook Engine</span>"}}});const A=document.getElementById("rebuild-btn");A&&A.addEventListener("click",async()=>{A.setAttribute("disabled","true"),A.innerHTML="<span>Rebuilding...</span>";try{const t=await(await fetch(`${x}/api/admin/rebuild`,{method:"POST",headers:{Authorization:`Bearer ${y}`}})).json();t.success?r("Site rebuild completed successfully!"):r(t.error||"Rebuild failed.",!0)}catch{r("Network error triggering rebuild.",!0)}finally{A.removeAttribute("disabled"),A.innerHTML='<svg class="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Rebuild Site</span>'}});const ee=document.getElementById("search-input"),te=document.getElementById("category-filter"),ne=document.getElementById("status-filter");function J(){const e=(ee?.value||"").toLowerCase().trim(),t=te?.value||"All",n=ne?.value||"All",s=b.filter(i=>{const a=!e||i.title.toLowerCase().includes(e)||i.slug.toLowerCase().includes(e)||i.tags&&i.tags.some(u=>u.toLowerCase().includes(e)),o=t==="All"||i.category===t,l=i.published!==!1;return a&&o&&(n==="All"||n==="Published"&&l||n==="Unpublished"&&!l)});re(s)}ee&&ee.addEventListener("input",J);te&&te.addEventListener("change",J);ne&&ne.addEventListener("change",J);const Ye=document.getElementById("social-settings-btn"),Pe=document.getElementById("social-settings-modal"),Ze=document.getElementById("close-social-settings-btn"),Qe=document.getElementById("cancel-social-settings-btn"),et=document.getElementById("social-settings-form");async function tt(){try{const t=await(await fetch(`${x}/api/admin/social-config`,{headers:{Authorization:`Bearer ${y}`}})).json();if(t.success&&t.config){const n=t.config,s=n.channels||{},i=document.getElementById("cfg-linkedin"),a=document.getElementById("cfg-twitter"),o=document.getElementById("cfg-youtube"),l=document.getElementById("cfg-facebook"),d=document.getElementById("cfg-whatsapp"),u=document.getElementById("cfg-brochure"),p=document.getElementById("cfg-webhook-enabled"),g=document.getElementById("cfg-webhook-url");i&&(i.value=s.linkedin?.url||"https://www.linkedin.com/company/rkmidigilabs"),a&&(a.value=s.twitter?.url||"https://x.com/rkmidigilabs"),o&&(o.value=s.youtube?.url||"https://www.youtube.com/@rkmidigilabs"),l&&(l.value=s.facebook?.url||"https://www.facebook.com/rkmidigilabs"),d&&(d.value=s.whatsapp?.handle||"+91 8421801742"),u&&(u.value=n.brochureUrl||`${window.location.origin}/company-profile`),p&&(p.checked=!!n.webhooks?.enabled),g&&(g.value=n.webhooks?.webhookUrl||"")}}catch{}}function nt(){tt(),Pe?.classList.remove("hidden")}function ue(){Pe?.classList.add("hidden")}Ye?.addEventListener("click",nt);Ze?.addEventListener("click",ue);Qe?.addEventListener("click",ue);et?.addEventListener("submit",async e=>{e.preventDefault();const t={organization:"RKMIDIGILABS",email:"rkmvedant@gmail.com",mobile:"+91 8421801742",brochureUrl:document.getElementById("cfg-brochure").value,channels:{linkedin:{name:"LinkedIn",url:document.getElementById("cfg-linkedin").value,active:!0},twitter:{name:"X (Twitter)",url:document.getElementById("cfg-twitter").value,active:!0},youtube:{name:"YouTube",url:document.getElementById("cfg-youtube").value,active:!0},facebook:{name:"Facebook",url:document.getElementById("cfg-facebook").value,active:!0},whatsapp:{name:"WhatsApp",handle:document.getElementById("cfg-whatsapp").value,active:!0}},webhooks:{enabled:document.getElementById("cfg-webhook-enabled").checked,webhookUrl:document.getElementById("cfg-webhook-url").value}};try{const s=await(await fetch(`${x}/api/admin/social-config`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${y}`},body:JSON.stringify(t)})).json();s.success?(r("Social accounts and webhook settings saved!"),ue()):r(s.error||"Failed to save social settings",!0)}catch{r("Error connecting to Admin API server.",!0)}});const Te=document.getElementById("social-push-modal"),st=document.getElementById("close-social-push-btn");let h=null;window.openSocialPushModal=e=>{const t=b.find(p=>p.slug===e);if(!t)return;h=t;const n=document.getElementById("push-post-title"),s=document.getElementById("push-post-url"),i=document.getElementById("push-copy"),a=document.getElementById("push-status-note");a&&a.classList.add("hidden"),n&&(n.textContent=t.title);const o=`${window.location.origin}/blog/${t.slug}`,l=`${window.location.origin}/company-profile`;s&&(s.textContent=o);const d=Array.isArray(t.tags)?t.tags.map(p=>"#"+p.replace(/\s+/g,"")).join(" "):"#AIGovernance #RKMIDIGILABS",u=`📢 ${t.title}

${t.summary||""}

📖 Read full analysis: ${o}
🏢 Company Profile & Corporate Brochure: ${l}

${d}`;i&&(i.value=u),Te?.classList.remove("hidden")};function ot(){Te?.classList.add("hidden")}st?.addEventListener("click",ot);function V(){return document.getElementById("push-copy")?.value||""}document.getElementById("btn-push-linkedin")?.addEventListener("click",()=>{if(!h)return;const e=`${window.location.origin}/blog/${h.slug}`,t=`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-twitter")?.addEventListener("click",()=>{if(!h)return;const e=V(),t=`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-whatsapp")?.addEventListener("click",()=>{if(!h)return;const e=V(),t=`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`;window.open(t,"_blank","width=800,height=700")});document.getElementById("btn-push-facebook")?.addEventListener("click",()=>{if(!h)return;const e=`${window.location.origin}/blog/${h.slug}`,t=`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-all")?.addEventListener("click",()=>{if(!h)return;const e=V(),t=`${window.location.origin}/blog/${h.slug}`;window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(t)}`,"_blank"),window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`,"_blank"),window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`,"_blank"),window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(t)}`,"_blank"),r("Launched LinkedIn, X, WhatsApp, and Facebook share composers!")});document.getElementById("btn-push-webhook")?.addEventListener("click",async()=>{if(!h)return;const e=document.getElementById("btn-push-webhook"),t=document.getElementById("push-status-note");e.disabled=!0,e.textContent="Dispatching...";try{const s=await(await fetch(`${x}/api/admin/social-push`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${y}`},body:JSON.stringify({title:h.title,summary:h.summary,url:`/blog/${h.slug}`,customCopy:V(),tags:h.tags})})).json();s.success?(r("Social broadcast dispatched & logged successfully!"),t&&(t.className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-mono",t.textContent=`✓ Broadcast recorded (ID: ${s.dispatchRecord?.id}). Webhook status: ${s.webhookStatus}.`,t.classList.remove("hidden"))):r(s.error||"Failed to dispatch broadcast",!0)}catch{r("Error dispatching social broadcast.",!0)}finally{e.disabled=!1,e.innerHTML="<span>📡 Dispatch to Webhook API</span>"}});const at=document.getElementById("inquiries-btn"),Me=document.getElementById("inquiries-modal"),it=document.getElementById("close-inquiries-btn"),lt=document.getElementById("done-inquiries-btn"),Ce=document.getElementById("inquiries-count-badge"),Z=document.getElementById("inquiries-list-container"),se=document.getElementById("template-viewer-modal"),dt=document.getElementById("close-template-viewer-btn"),_e=document.getElementById("template-viewer-ref"),q=document.getElementById("template-viewer-content");let Q=[];async function me(){try{const t=await(await fetch(`${x}/api/admin/inquiries`,{headers:{Authorization:`Bearer ${y}`}})).json();t.success&&(Q=t.inquiries||[],Ce&&(Ce.textContent=Q.length.toString()),rt(Q))}catch(e){console.error("Error fetching inquiries:",e)}}function rt(e){if(Z){if(e.length===0){Z.innerHTML=`
        <div class="py-12 text-center text-slate-500">
          <svg class="w-12 h-12 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          <p class="text-sm font-bold text-slate-700">No client inquiries yet.</p>
          <p class="text-xs text-slate-400 mt-1">When prospective clients click "Enquire with Email" on your services, their submissions will be delivered to rkmvedant@gmail.com and cataloged here.</p>
        </div>
      `;return}Z.innerHTML=`
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
          <thead class="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th class="py-3 px-4">Ref & Date</th>
              <th class="py-3 px-4">Client Contact</th>
              <th class="py-3 px-4">Service Offering</th>
              <th class="py-3 px-4">Requirements</th>
              <th class="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            ${e.map(t=>{const n=t.timestamp?new Date(t.timestamp).toLocaleDateString():"Recent";return`
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="py-3.5 px-4 whitespace-nowrap font-mono text-[11px]">
                    <div class="font-bold text-black">${t.inquiryId}</div>
                    <div class="text-slate-400">${n}</div>
                  </td>
                  <td class="py-3.5 px-4">
                    <div class="font-bold text-black">${t.name}</div>
                    <div class="text-[11px] text-slate-500 font-mono">
                      <a href="mailto:${t.email}" class="hover:underline text-emerald-700">${t.email}</a>
                    </div>
                    <div class="text-[11px] text-slate-500 font-mono">${t.phone}</div>
                  </td>
                  <td class="py-3.5 px-4">
                    <span class="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      ${t.service}
                    </span>
                  </td>
                  <td class="py-3.5 px-4 text-slate-700 max-w-xs truncate" title="${t.description}">
                    ${t.description}
                  </td>
                  <td class="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                    <button 
                      type="button" 
                      onclick="window.viewInquiryTemplate('${t.inquiryId}')"
                      class="px-2.5 py-1 rounded bg-[#0A2563] hover:bg-[#163F93] text-white font-bold text-[11px] transition-colors shadow-xs"
                      title="Preview Corporate Email Template"
                    >
                      View Template
                    </button>
                    <a 
                      href="mailto:${t.email}?subject=${encodeURIComponent(`Re: RKMIDIGILABS Inquiry - ${t.service}`)}"
                      class="inline-block px-2.5 py-1 rounded bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-[11px] transition-colors shadow-xs"
                      title="Reply via Email"
                    >
                      Reply
                    </a>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `}}async function ct(e){if(!(!se||!q)){_e&&(_e.textContent=e),q.innerHTML='<div class="p-8 text-center text-xs text-slate-500">Loading formatted email template...</div>',se.classList.remove("hidden");try{const n=await(await fetch(`${x}/api/admin/inquiries/${e}`,{headers:{Authorization:`Bearer ${y}`}})).json();n.success&&n.html?q.innerHTML=n.html:q.innerHTML=`<div class="p-8 text-center text-xs text-red-500">${n.error||"Failed to load template."}</div>`}catch{q.innerHTML='<div class="p-8 text-center text-xs text-red-500">Error loading email template archive.</div>'}}}window.viewInquiryTemplate=ct;function ut(){me(),Me?.classList.remove("hidden")}function Ne(){Me?.classList.add("hidden")}at?.addEventListener("click",ut);it?.addEventListener("click",Ne);lt?.addEventListener("click",Ne);dt?.addEventListener("click",()=>{se?.classList.add("hidden")});const mt=["articles","courses","students","inquiries"];function G(e){mt.forEach(t=>{const n=document.getElementById(`tab-btn-${t}`),s=document.getElementById(`section-${t}`);t===e?(n?.classList.remove("bg-white","text-slate-700","hover:bg-slate-50","border-slate-300"),n?.classList.add("bg-[#0A2563]","text-white","border-[#0A2563]","shadow-sm"),s?.classList.remove("hidden")):(n?.classList.remove("bg-[#0A2563]","text-white","border-[#0A2563]","shadow-sm"),n?.classList.add("bg-white","text-slate-700","hover:bg-slate-50","border-slate-300"),s?.classList.add("hidden"))}),e==="courses"&&pe().then(()=>K()),e==="students"&&W(),e==="inquiries"&&me()}document.getElementById("tab-btn-articles")?.addEventListener("click",()=>G("articles"));document.getElementById("tab-btn-courses")?.addEventListener("click",()=>G("courses"));document.getElementById("tab-btn-students")?.addEventListener("click",()=>G("students"));document.getElementById("tab-btn-inquiries")?.addEventListener("click",()=>G("inquiries"));let w=[];function z(){try{const e=localStorage.getItem("rkmidigi_custom_courses");if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}return ie||[]}function pt(e){try{localStorage.setItem("rkmidigi_custom_courses",JSON.stringify(e))}catch{}}async function pe(){try{const{data:e,error:t}=await I.from("courses").select("*, lessons(*)").order("price_inr",{ascending:!1});if(!t&&Array.isArray(e)&&e.length>0)return w=e.map(n=>({id:n.id,slug:n.slug,title:n.title,subtitle:n.subtitle||"",summary:n.summary||"",description:n.description||"",category:n.category||"AI Governance",level:n.level||"Practitioner",priceInr:Number(n.price_inr||4999),originalPriceInr:Number(n.original_price_inr||14999),durationHours:n.duration_hours||"6 Hours",totalLessons:(n.lessons||[]).length||n.total_lessons||8,thumbnailUrl:n.thumbnail_url||"/images/rkmidigilabs-logo.jpg",featured:!!n.featured,lessons:(n.lessons||[]).sort((s,i)=>(s.order_index||0)-(i.order_index||0)).map(s=>({id:s.id,orderIndex:s.order_index,title:s.title,duration:s.duration,description:s.description||"",videoUrl:s.video_url,isFreePreview:!!s.is_free_preview}))})),w}catch(e){console.warn("Could not query Supabase courses:",e)}return w=z(),w}function K(){const e=document.getElementById("admin-courses-container");if(!e)return;const t=w.length>0?w:z(),n=document.getElementById("stat-courses");n&&(n.textContent=t.length.toString()),e.innerHTML=t.map((s,i)=>{const a=s.lessons||[],o=a.filter(d=>d.isFreePreview).length,l=a.map((d,u)=>`
        <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all text-xs">
          <div class="flex items-center gap-3 min-w-0 pr-2">
            <span class="w-6 h-6 rounded-full bg-[#0A2563] text-white flex items-center justify-center text-[10px] font-mono font-black shrink-0">
              ${u+1}
            </span>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-900 truncate">${d.title}</span>
                ${d.isFreePreview?'<span class="px-2 py-0.2 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Free Preview</span>':'<span class="px-2 py-0.2 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">Premium Locked</span>'}
              </div>
              <div class="text-[11px] text-slate-500 font-mono mt-0.5 flex items-center gap-3">
                <span>⏱ ${d.duration||"15:00"}</span>
                <span>🎥 Video: <code class="text-slate-700 bg-slate-200 px-1 py-0.2 rounded">${(d.videoUrl||"Not set").substring(0,28)}...</code></span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <a 
              href="/courses/${s.slug}/learn" 
              target="_blank" 
              class="px-2.5 py-1.5 rounded-lg font-bold text-[11px] bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 transition-colors flex items-center gap-1"
              title="Test playback in classroom player"
            >
              <span>▶ Test</span>
            </a>
            <button 
              type="button" 
              onclick="window.openLessonEdit('${s.id}', '${d.id}')"
              class="px-2.5 py-1.5 rounded-lg font-bold text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 transition-colors flex items-center gap-1 cursor-pointer"
              title="Edit video embed URL or duration"
            >
              <span>✏️ Edit Video</span>
            </button>
          </div>
        </div>
      `).join("");return`
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <!-- Course Header -->
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0A2563] text-white">
                  ${s.category||"Executive Education"}
                </span>
                <span class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300">
                  Level: ${s.level||"Practitioner"}
                </span>
              </div>
              <h3 class="text-lg font-black text-black tracking-tight">${s.title}</h3>
              <p class="text-xs text-slate-500 font-mono">${s.subtitle||""}</p>
            </div>

            <!-- Price & Actions -->
            <div class="flex flex-wrap items-center gap-3">
              <div class="text-right pr-2">
                <div class="text-lg font-black text-slate-900">₹${(s.priceInr||4999).toLocaleString("en-IN")}</div>
                <div class="text-[11px] text-slate-400 line-through font-mono">₹${(s.originalPriceInr||14999).toLocaleString("en-IN")}</div>
              </div>
              <a 
                href="/courses/${s.slug}" 
                target="_blank" 
                class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 shadow-sm transition-colors flex items-center gap-1"
              >
                <span>Curriculum Page ↗</span>
              </a>
              <a 
                href="/courses/${s.slug}/learn" 
                target="_blank" 
                class="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A2563] text-white hover:bg-[#1a3666] shadow-sm transition-colors flex items-center gap-1"
              >
                <span>Classroom Player ↗</span>
              </a>
            </div>
          </div>

          <!-- Video Lessons Accordion List -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-xs font-mono font-bold uppercase text-slate-700">
                Video Modules & Lessons (${a.length} Modules • ${o} Free Previews)
              </span>
              <button 
                type="button" 
                onclick="window.openLessonEdit('${s.id}', 'new')"
                class="text-xs font-bold text-[#EA580C] hover:text-[#C2410C] flex items-center gap-1 cursor-pointer"
              >
                <span>+ Add Video Lesson</span>
              </button>
            </div>

            <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
              ${l}
            </div>
          </div>
        </div>
      `}).join("")}const L=document.getElementById("push-to-supabase-btn");L?.addEventListener("click",async()=>{L&&(L.setAttribute("disabled","true"),L.textContent="Pushing Data..."),r("Pushing 3 Masterclasses and 24 Lessons to Supabase cloud database...");try{const e=ie||[];for(const t of e){await I.from("courses").upsert({id:t.id,slug:t.slug,title:t.title,subtitle:t.subtitle,summary:t.summary,description:t.description,category:t.category,level:t.level,price_inr:t.priceInr,original_price_inr:t.originalPriceInr,duration_hours:t.durationHours,total_lessons:(t.lessons||[]).length,thumbnail_url:t.thumbnailUrl,featured:t.featured,is_published:!0});for(const n of t.lessons||[])await I.from("lessons").upsert({id:n.id,course_id:t.id,order_index:n.orderIndex,title:n.title,duration:n.duration,description:n.description,video_url:n.videoUrl,is_free_preview:n.isFreePreview})}try{const t=b||[];for(const n of t)await I.from("posts").upsert({slug:n.slug,title:n.title,category:n.category||"Technology",date:n.date,read_time:n.readTime||"5 min read",featured:!!n.featured,published:n.published!==!1,youtube_url:n.youtubeUrl||null,image:n.image||null,summary:n.summary||"",tags:n.tags||[],body:n.body||"",author:n.author||"RKMIDIGILABS"})}catch(t){console.warn("Posts table sync notice:",t)}r("All Masterclasses, Video Lessons, and Blog Articles successfully pushed to Supabase!"),await pe(),K()}catch(e){r("Error pushing data: "+(e.message||"Check database connection"),!0)}finally{L&&(L.removeAttribute("disabled"),L.innerHTML='<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg><span>Push Data to Supabase</span>')}});const Ue=document.getElementById("lesson-edit-modal"),gt=document.getElementById("lesson-edit-form"),ht=document.getElementById("close-lesson-modal-btn"),bt=document.getElementById("cancel-lesson-modal-btn");function ft(e,t){const s=(w.length>0?w:z()).find(a=>a.id===e);if(!s)return;document.getElementById("edit-lesson-course-id").value=e;const i=document.getElementById("edit-lesson-course-name");if(i&&(i.textContent=s.title),t==="new")document.getElementById("edit-lesson-id").value=`les-${Date.now()}`,document.getElementById("edit-lesson-title").value="",document.getElementById("edit-lesson-duration").value="15:00",document.getElementById("edit-lesson-free").checked=!1,document.getElementById("edit-lesson-video").value="",document.getElementById("edit-lesson-desc").value="";else{const a=(s.lessons||[]).find(o=>o.id===t);if(!a)return;document.getElementById("edit-lesson-id").value=a.id,document.getElementById("edit-lesson-title").value=a.title||"",document.getElementById("edit-lesson-duration").value=a.duration||"15:00",document.getElementById("edit-lesson-free").checked=!!a.isFreePreview,document.getElementById("edit-lesson-video").value=a.videoUrl||"",document.getElementById("edit-lesson-desc").value=a.description||""}Ue?.classList.remove("hidden")}window.openLessonEdit=ft;function ge(){Ue?.classList.add("hidden")}ht?.addEventListener("click",ge);bt?.addEventListener("click",ge);gt?.addEventListener("submit",async e=>{e.preventDefault();const t=document.getElementById("edit-lesson-course-id").value,n=document.getElementById("edit-lesson-id").value,s=document.getElementById("edit-lesson-title").value.trim(),i=document.getElementById("edit-lesson-duration").value.trim(),a=document.getElementById("edit-lesson-free").checked,o=document.getElementById("edit-lesson-video").value.trim(),l=document.getElementById("edit-lesson-desc").value.trim(),d=w.length>0?w:z(),u=d.find(p=>p.id===t);if(u){Array.isArray(u.lessons)||(u.lessons=[]);const p=u.lessons.findIndex(c=>c.id===n),g={id:n,orderIndex:p>=0?u.lessons[p].orderIndex:u.lessons.length+1,title:s,duration:i,isFreePreview:a,videoUrl:o,description:l};p>=0?u.lessons[p]=g:u.lessons.push(g),pt(d),K();try{await I.from("lessons").upsert({id:g.id,course_id:t,order_index:g.orderIndex,title:g.title,duration:g.duration,description:g.description,video_url:g.videoUrl,is_free_preview:g.isFreePreview})}catch{}try{await fetch(`${x}/api/admin/courses/lessons`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${y}`},body:JSON.stringify({courseId:t,lesson:g})})}catch{}ge(),r(`Lesson "${s}" updated successfully!`)}});let oe=[],U=[];async function W(){const e=document.getElementById("students-table-body");if(e){e.innerHTML='<tr><td colspan="5" class="py-8 text-center text-xs text-slate-500 font-mono">Syncing with Supabase Cloud Database...</td></tr>';try{oe=await Fe(),U=await He()}catch(t){console.warn("Could not query Supabase helpers:",t)}he()}}function he(){const e=document.getElementById("students-table-body"),t=document.getElementById("stat-students"),n=document.getElementById("stat-enrollments"),s=document.getElementById("stat-revenue"),i=document.getElementById("tab-students-count");if(!e)return;const a=(document.getElementById("student-search-input")?.value||"").toLowerCase().trim(),o=document.getElementById("student-course-filter")?.value||"All";let l=oe.filter(c=>{const f=!a||(c.email||"").toLowerCase().includes(a)||(c.full_name||"").toLowerCase().includes(a),Y=U.filter(v=>v.student_email?.toLowerCase()===c.email?.toLowerCase()&&v.status==="active").map(v=>v.course_id),ve=o==="All"||Y.includes(o);return f&&ve});const d=oe.length,u=U.filter(c=>c.status==="active"),p=u.reduce((c,f)=>c+(f.amount_inr||4999),0);if(t&&(t.textContent=d.toString()),n&&(n.textContent=u.length.toString()),s&&(s.textContent=`Est. Rev: ₹${p.toLocaleString("en-IN")}`),i&&(i.textContent=`${d} Active`),l.length===0){e.innerHTML=`
        <tr>
          <td colspan="5" class="py-8 text-center text-xs text-slate-500">
            No registered students found matching filter.
          </td>
        </tr>
      `;return}const g=new Map((ie||[]).map(c=>[c.id,c.title]));e.innerHTML=l.map(c=>{const f=U.filter(v=>v.student_email?.toLowerCase()===c.email?.toLowerCase()),Y=f.length>0?f.map(v=>{const Oe=g.get(v.course_id)||v.course_id;return`
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${v.status==="revoked"?"bg-red-100 text-red-700 border border-red-200 line-through":"bg-emerald-100 text-emerald-800 border border-emerald-200"}">
                ${Oe.split("Masterclass")[0].split("Bootcamp")[0].trim()} (${v.status})
              </span>
            `}).join(" "):'<span class="text-slate-400 font-mono text-[11px]">No active enrollments</span>';return`
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2.5">
              <div class="w-7 h-7 rounded-full bg-[#0A2563] text-white flex items-center justify-center font-bold text-xs shrink-0">
                ${(c.full_name||c.email||"S").charAt(0).toUpperCase()}
              </div>
              <div>
                <div class="font-bold text-slate-900">${c.full_name||"Student Account"}</div>
                <div class="text-[11px] text-slate-500 font-mono">${c.email}</div>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold ${c.role==="admin"?"bg-purple-100 text-purple-800 border border-purple-300":"bg-slate-100 text-slate-700"}">
              ${(c.role||"student").toUpperCase()}
            </span>
          </td>
          <td class="py-3 px-4">
            <div class="flex flex-wrap gap-1">
              ${Y}
            </div>
          </td>
          <td class="py-3 px-4 font-mono text-slate-500 text-[11px]">
            ${(c.created_at||"").split("T")[0]||"2026-09-01"}
          </td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button 
                type="button" 
                onclick="window.quickEnroll('${c.email}', '${c.full_name||""}')"
                class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-xs cursor-pointer"
                title="Grant course access"
              >
                + Enroll
              </button>
              <a 
                href="mailto:${c.email}?subject=RKMIDIGILABS Academy Access" 
                class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
                title="Send email"
              >
                Email
              </a>
            </div>
          </td>
        </tr>
      `}).join("")}document.getElementById("student-search-input")?.addEventListener("input",he);document.getElementById("student-course-filter")?.addEventListener("change",he);document.getElementById("refresh-students-btn")?.addEventListener("click",W);const X=document.getElementById("enroll-student-modal"),yt=document.getElementById("enroll-student-form"),vt=document.getElementById("open-enroll-modal-btn"),xt=document.getElementById("close-enroll-modal-btn"),wt=document.getElementById("cancel-enroll-modal-btn");function De(e="",t=""){document.getElementById("enroll-email").value=e,document.getElementById("enroll-name").value=t,document.getElementById("enroll-payment-ref").value="MANUAL-UPI-"+Date.now().toString().slice(-6),X?.classList.remove("hidden")}window.quickEnroll=De;vt?.addEventListener("click",()=>De());xt?.addEventListener("click",()=>X?.classList.add("hidden"));wt?.addEventListener("click",()=>X?.classList.add("hidden"));yt?.addEventListener("submit",async e=>{e.preventDefault();const t=document.getElementById("enroll-email").value.trim(),n=document.getElementById("enroll-name").value.trim(),s=document.getElementById("enroll-course-select").value,i=document.getElementById("enroll-payment-ref").value.trim();if(!t||!s)return;const a=document.getElementById("submit-enroll-btn");a&&(a.setAttribute("disabled","true"),a.textContent="Activating...");try{await je(t,s,i,n||"Student"),X?.classList.add("hidden"),r(`Access granted to ${t} for course!`),await W()}catch(o){r(o.message||"Failed to grant enrollment",!0)}finally{a&&(a.removeAttribute("disabled"),a.textContent="Activate Access")}});me();le();pe().then(()=>K());W();const S="rkmidigi_contact_enquiries",C="rkmidigi_consultation_enquiries",B=e=>{try{return JSON.parse(localStorage.getItem(e)||"[]")}catch{return[]}},M=(e,t)=>{localStorage.setItem(e,JSON.stringify(t))};function Et(e){return e==="Resolved"?"bg-emerald-100 text-emerald-800":e==="Scheduled"?"bg-blue-100 text-blue-800":e==="Contacted"?"bg-amber-100 text-amber-800":"bg-rose-100 text-rose-800"}function E(e){const n=B(e==="contact"?S:C),s=document.getElementById(e==="contact"?"quick-contact-badge":"quick-consult-badge");s&&(s.textContent=String(n.length));const i=document.getElementById(e==="contact"?"contact-enquiries-tbody":"consult-enquiries-tbody");if(!i)return;if(n.length===0){i.innerHTML=`<tr><td colspan="6" class="py-8 text-center text-slate-500">No ${e==="contact"?"contact":"consultation"} enquiries saved in this browser yet.</td></tr>`,D(e);return}i.innerHTML=n.map(o=>`
      <tr class="hover:bg-slate-50">
        <td class="py-3 px-4"><input type="checkbox" class="enq-row-check-${e} cursor-pointer" data-id="${o.id}" /></td>
        <td class="py-3 px-4 font-mono">
          <div class="font-bold text-[#041133]">${o.id||"-"}</div>
          <div class="text-[10px] text-slate-500">${o.timestamp||""}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${o.name||"-"}</div>
          <div class="text-[11px] text-slate-600">${o.email||""} ${o.phone?"• "+o.phone:""}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${e==="contact"?o.topic||"-":o.track||"-"}</div>
          <div class="text-[10px] text-slate-500">${e==="contact"?o.company||"":o.country||""}</div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${Et(o.status||"New")}">${o.status||"New"}</span>
        </td>
        <td class="py-3 px-4 text-right whitespace-nowrap space-x-1">
          <button type="button" data-enq-action="edit" data-enq-type="${e}" data-enq-id="${o.id}" class="px-2.5 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold cursor-pointer">View / Edit</button>
          <button type="button" data-enq-action="delete" data-enq-type="${e}" data-enq-id="${o.id}" class="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold cursor-pointer">Delete</button>
        </td>
      </tr>
    `).join("");const a=document.getElementById(`select-all-${e}`);a&&(a.checked=!1),D(e)}function D(e){const t=document.querySelectorAll(`.enq-row-check-${e}:checked`).length,n=document.getElementById(`${e}-selected-count`);n&&(n.textContent=String(t))}function Re(e){const t=e==="contact"?S:C;document.getElementById(`select-all-${e}`)?.addEventListener("change",n=>{const s=n.target.checked;document.querySelectorAll(`.enq-row-check-${e}`).forEach(i=>{i.checked=s}),D(e)}),document.addEventListener("change",n=>{n.target?.classList.contains(`enq-row-check-${e}`)&&D(e)}),document.getElementById(`bulk-delete-${e}-btn`)?.addEventListener("click",()=>{const n=Array.from(document.querySelectorAll(`.enq-row-check-${e}:checked`)).map(s=>s.dataset.id);if(n.length===0){r("Select at least one enquiry first.",!0);return}confirm(`Delete ${n.length} selected ${e} enquiry record(s)?`)&&(M(t,B(t).filter(s=>!n.includes(s.id))),E(e),r(`Deleted ${n.length} enquiry record(s).`))}),document.getElementById(`export-${e}-btn`)?.addEventListener("click",()=>{const n=B(t),s=e==="contact"?["id","timestamp","name","email","phone","company","topic","status","message"]:["id","timestamp","name","email","phone","track","country","status","notes"],i=d=>`"${String(d??"").replace(/"/g,'""')}"`,a=[s.join(","),...n.map(d=>s.map(u=>i(d[u])).join(","))].join(`
`),o=new Blob([a],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(o),l.download=`rkmidigilabs-${e}-enquiries.csv`,l.click()})}Re("contact");Re("consult");function It(e){const t=[];let n=[],s="",i=!1;for(let o=0;o<e.length;o++){const l=e[o];l==='"'&&e[o+1]==='"'?(s+='"',o++):l==='"'?i=!i:l===","&&!i?(n.push(s.trim()),s=""):(l===`
`||l==="\r")&&!i?(l==="\r"&&e[o+1]===`
`&&o++,n.push(s.trim()),n.some(d=>d!=="")&&t.push(n),n=[],s=""):s+=l}if((s.length||n.length)&&(n.push(s.trim()),n.some(o=>o!=="")&&t.push(n)),t.length<2)return[];const a=t[0].map(o=>o.toLowerCase().trim());return t.slice(1).map(o=>{const l={};return a.forEach((d,u)=>{l[d]=o[u]||""}),l})}async function be(e){if(e.name.toLowerCase().endsWith(".csv"))return It(await e.text());window.XLSX||await new Promise((a,o)=>{const l=document.createElement("script");l.src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",l.onload=()=>a(),l.onerror=()=>o(new Error("Could not load Excel parser CDN. Please use CSV format.")),document.head.appendChild(l)});const t=window.XLSX,n=t.read(await e.arrayBuffer(),{type:"array"}),s=n.Sheets[n.SheetNames[0]];return t.utils.sheet_to_json(s,{defval:""}).map(a=>{const o={};return Object.keys(a).forEach(l=>{o[l.toLowerCase().trim()]=String(a[l]??"").trim()}),o})}const m=(e,t)=>t.map(n=>e[n]).find(n=>n&&String(n).trim())||"";document.getElementById("import-contact-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const s=await be(n),i=B(S),a=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});s.forEach((o,l)=>{i.unshift({id:m(o,["id","ref","reference"])||`RKMI-IMP-${Date.now().toString().slice(-4)}${l}`,timestamp:m(o,["timestamp","date"])||a,name:m(o,["name","full name","client"])||"Imported Contact",email:m(o,["email","mail"]),phone:m(o,["phone","mobile","whatsapp"]),company:m(o,["company","organization","org"]),topic:m(o,["topic","subject","service","track"])||"General Enquiry",message:m(o,["message","notes","query"]),status:m(o,["status"])||"New"})}),M(S,i),E("contact"),r(`Imported ${s.length} contact enquiry row(s).`)}catch(s){r(s.message||"Import failed",!0)}finally{t.value=""}});document.getElementById("import-consult-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const s=await be(n),i=B(C),a=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});s.forEach((o,l)=>{i.unshift({id:m(o,["id","ref","reference"])||`CONS-IMP-${Date.now().toString().slice(-4)}${l}`,timestamp:m(o,["timestamp","date"])||a,name:m(o,["name","full name","client"])||"Imported Lead",email:m(o,["email","mail"]),phone:m(o,["phone","mobile","whatsapp"]),track:m(o,["track","course","topic","subject"])||"General Career Guidance",country:m(o,["country","location"])||"India",notes:m(o,["notes","message","goal"]),status:m(o,["status"])||"New"})}),M(C,i),E("consult"),r(`Imported ${s.length} consultation enquiry row(s).`)}catch(s){r(s.message||"Import failed",!0)}finally{t.value=""}});document.getElementById("import-blogs-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const s=await be(n),i=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]"),a=new Date().toISOString().split("T")[0];s.forEach((o,l)=>{const d=m(o,["title","headline","name"])||`Imported Article ${l+1}`,u=m(o,["slug"])||d.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");i.unshift({slug:u,title:d,category:m(o,["category"])||"India Cyber Safety",date:m(o,["date"])||a,summary:m(o,["summary","description","excerpt"])||d,tags:(m(o,["tags"])||"Cybersecurity").split(/[;,]/).map(p=>p.trim()).filter(Boolean),readTime:m(o,["readtime","read time"])||"4 min read",published:!0,body:m(o,["body","content"])||d,author:"RKMIDIGILABS"})}),localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(i)),await le(),r(`Imported ${s.length} blog post(s).`)}catch(s){r(s.message||"Blog import failed",!0)}finally{t.value=""}});function fe(e,t){const s=t?B(e==="contact"?S:C).find(a=>a.id===t):null;document.getElementById("enq-type").value=e,document.getElementById("enq-id").value=s?.id||"",document.getElementById("enq-name").value=s?.name||"",document.getElementById("enq-phone").value=s?.phone||"",document.getElementById("enq-email").value=s?.email||"",document.getElementById("enq-topic").value=(e==="contact"?s?.topic:s?.track)||"",document.getElementById("enq-status").value=s?.status||"New",document.getElementById("enq-extra").value=(e==="contact"?s?.company:s?.country)||"",document.getElementById("enq-message").value=e==="contact"&&s?.message||s?.notes||"";const i=document.getElementById("enq-modal-title");i&&(i.textContent=`${s?"View / Edit":"Add"} ${e==="contact"?"Contact":"Consultation"} Enquiry`),document.getElementById("enq-crud-modal")?.classList.remove("hidden")}const R=document.getElementById("admin-enquiries-panels"),O=document.getElementById("panel-contact-enquiries"),j=document.getElementById("panel-consult-enquiries"),ae=document.getElementById("section-articles"),kt=document.getElementById("section-courses"),Bt=document.getElementById("section-students"),Lt=document.getElementById("section-inquiries");function $t(){O?.classList.add("hidden"),j?.classList.add("hidden"),R?.classList.add("hidden"),ae?.classList.add("hidden"),kt?.classList.add("hidden"),Bt?.classList.add("hidden"),Lt?.classList.add("hidden")}function N(e){$t(),e==="contact"?(R?.classList.remove("hidden"),O?.classList.remove("hidden"),E("contact"),O?.scrollIntoView({behavior:"smooth",block:"nearest"})):e==="consult"?(R?.classList.remove("hidden"),j?.classList.remove("hidden"),E("consult"),j?.scrollIntoView({behavior:"smooth",block:"nearest"})):(ae?.classList.remove("hidden"),ae?.scrollIntoView({behavior:"smooth",block:"nearest"}))}document.getElementById("quick-contact-enq-btn")?.addEventListener("click",()=>N("contact"));document.getElementById("quick-consult-enq-btn")?.addEventListener("click",()=>N("consult"));document.getElementById("quick-blog-btn")?.addEventListener("click",()=>N("blog"));["tab-btn-articles","tab-btn-courses","tab-btn-students","tab-btn-inquiries"].forEach(e=>{document.getElementById(e)?.addEventListener("click",()=>{O?.classList.add("hidden"),j?.classList.add("hidden"),R?.classList.add("hidden")})});document.getElementById("close-contact-panel-btn")?.addEventListener("click",()=>N("blog"));document.getElementById("close-consult-panel-btn")?.addEventListener("click",()=>N("blog"));document.getElementById("add-sample-contact-btn")?.addEventListener("click",()=>fe("contact",null));document.getElementById("add-sample-consult-btn")?.addEventListener("click",()=>fe("consult",null));document.getElementById("enq-modal-close")?.addEventListener("click",()=>document.getElementById("enq-crud-modal")?.classList.add("hidden"));document.getElementById("enq-modal-cancel")?.addEventListener("click",()=>document.getElementById("enq-crud-modal")?.classList.add("hidden"));document.addEventListener("click",e=>{const t=e.target?.closest("[data-enq-action]");if(!t)return;const n=t.dataset.enqAction,s=t.dataset.enqType,i=t.dataset.enqId||"";if(n==="edit")fe(s,i);else if(n==="delete"){if(!confirm("Delete this enquiry permanently?"))return;const a=s==="contact"?S:C;M(a,B(a).filter(o=>o.id!==i)),E(s),r("Enquiry deleted.")}});document.getElementById("enq-modal-form")?.addEventListener("submit",e=>{e.preventDefault();const t=document.getElementById("enq-type").value,n=document.getElementById("enq-id").value,s=t==="contact"?S:C,i=B(s),a={id:n||`${t==="contact"?"RKMI":"CONS"}-${Date.now().toString().slice(-6)}`,timestamp:new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),name:document.getElementById("enq-name").value.trim(),phone:document.getElementById("enq-phone").value.trim(),email:document.getElementById("enq-email").value.trim(),status:document.getElementById("enq-status").value};t==="contact"?(a.topic=document.getElementById("enq-topic").value.trim(),a.company=document.getElementById("enq-extra").value.trim(),a.message=document.getElementById("enq-message").value.trim()):(a.track=document.getElementById("enq-topic").value.trim(),a.country=document.getElementById("enq-extra").value.trim(),a.notes=document.getElementById("enq-message").value.trim());const o=i.findIndex(l=>l.id===a.id);o>=0?(a.timestamp=i[o].timestamp||a.timestamp,i[o]=a):i.unshift(a),M(s,i),E(t),document.getElementById("enq-crud-modal")?.classList.add("hidden"),r("Enquiry saved.")});E("contact");E("consult");function ye(){const e=document.querySelectorAll(".blog-row-check:checked").length,t=document.getElementById("blogs-selected-count");t&&(t.textContent=String(e))}document.getElementById("select-all-blogs")?.addEventListener("change",e=>{const t=e.target.checked;document.querySelectorAll(".blog-row-check").forEach(n=>{n.checked=t}),ye()});document.addEventListener("change",e=>{if(e.target?.classList.contains("blog-row-check")){const t=document.querySelectorAll(".blog-row-check").length,n=document.querySelectorAll(".blog-row-check:checked").length,s=document.getElementById("select-all-blogs");s&&(s.checked=t>0&&n===t),ye()}});document.getElementById("bulk-delete-blogs-btn")?.addEventListener("click",async()=>{const e=Array.from(document.querySelectorAll(".blog-row-check:checked")).map(t=>t.dataset.slug||"").filter(Boolean);if(e.length===0){r("Select at least one blog post first.",!0);return}if(confirm(`Delete ${e.length} selected blog post(s)?`))try{const t=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");e.forEach(i=>{t.includes(i)||t.push(i)}),localStorage.setItem("rkmidigi_deleted_posts",JSON.stringify(t));const n=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]");localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(n.filter(i=>!e.includes(i.slug))));try{const i=new BroadcastChannel("rkmidigi_blog_channel");i.postMessage({type:"bulk_delete",slugs:e}),i.close()}catch{}const s=document.getElementById("select-all-blogs");s&&(s.checked=!1),await le(),ye(),r(`Deleted ${e.length} blog post(s).`)}catch(t){r(t.message||"Bulk delete failed",!0)}});
