import{s as S,a as We,g as Ye,b as Xe}from"./supabase.BTesOddt.js";import{b as Ze,c as Qe}from"./idb.C3fpF4UB.js";import"./hoisted.CRf_oe8y.js";const Be=document.getElementById("admin-static-data"),{staticPosts:Re=[],staticCourses:de=[]}=Be?JSON.parse(Be.textContent||"{}"):{staticPosts:[],staticCourses:[]},et=4322,G=["localhost","127.0.0.1","::1"].includes(window.location.hostname)||window.location.hostname.startsWith("192.168.")||window.location.hostname.startsWith("10.")||window.location.hostname.endsWith(".local"),E=G?`${window.location.protocol}//${window.location.hostname}:${et}`:window.location.origin,v=sessionStorage.getItem("rkmidigi_admin_token"),tt=parseInt(sessionStorage.getItem("rkmidigi_admin_expires")||"0",10);(!v||Date.now()>tt)&&(sessionStorage.removeItem("rkmidigi_admin_token"),sessionStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_expires"),window.location.replace("/admin/login?auth_prompt=1"));function De(){localStorage.removeItem("rkmidigi_admin_token"),localStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_token"),sessionStorage.removeItem("rkmidigi_admin_user"),sessionStorage.removeItem("rkmidigi_admin_expires"),window.location.href="/admin/login?logged_out=1"}const Le=document.getElementById("logout-btn"),$e=document.getElementById("modal-logout-btn");Le&&Le.addEventListener("click",De);$e&&$e.addEventListener("click",De);const Se=document.getElementById("profile-btn"),A=document.getElementById("profile-modal"),Ce=document.getElementById("close-profile-btn"),_e=document.getElementById("modal-close-btn");function nt(){A&&A.classList.remove("hidden")}function K(){A&&A.classList.add("hidden")}Se&&Se.addEventListener("click",nt);Ce&&Ce.addEventListener("click",K);_e&&_e.addEventListener("click",K);A&&A.addEventListener("click",e=>{e.target===A&&K()});window.addEventListener("keydown",e=>{e.key==="Escape"&&K()});let f=[];function d(e,t=!1){const n=document.getElementById("status-toast"),o=document.getElementById("status-text");n&&o&&(o.textContent=e,n.className=`my-4 p-3 rounded-lg border text-xs font-bold flex items-center justify-between ${t?"bg-amber-50 border-amber-300 text-amber-900":"bg-emerald-50 border-emerald-300 text-emerald-800"}`,n.classList.remove("hidden"),setTimeout(()=>{n.classList.add("hidden")},6e3))}async function re(){let e=[...Re||[]];try{const t=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]");if(Array.isArray(t))for(const n of t)e.some(o=>o.slug===n.slug)||e.unshift(n)}catch{}try{const t=await Qe();if(Array.isArray(t))for(const n of t){const o=e.findIndex(i=>i.slug===n.slug);o>-1?e[o]={...e[o],...n}:e.unshift(n)}}catch{}e=e.map(t=>{try{const n=localStorage.getItem(`rkmidigi_post_edit_${t.slug}`);if(n)return{...t,...JSON.parse(n)}}catch{}return t});try{const t=JSON.parse(localStorage.getItem("rkmidigi_post_toggles")||"{}");e=e.map(n=>typeof t[n.slug]=="boolean"?{...n,published:t[n.slug]}:n)}catch{}try{const t=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");Array.isArray(t)&&(e=e.filter(n=>!t.includes(n.slug)))}catch{}try{const{data:t,error:n}=await S.from("posts").select("*");if(!n&&Array.isArray(t)&&t.length>0)for(const o of t){const i={slug:o.slug,title:o.title,category:o.category,date:o.date,readTime:o.read_time,featured:o.featured,published:o.published,youtubeUrl:o.youtube_url,image:o.image,summary:o.summary,tags:Array.isArray(o.tags)?o.tags:[],body:o.body,author:o.author},a=e.findIndex(s=>s.slug===i.slug);a>-1?e[a]={...e[a],...i}:e.unshift(i)}}catch{}if(G)try{const t=await fetch(`${E}/api/admin/posts`,{headers:{Authorization:`Bearer ${v}`}});if(t.ok){const n=await t.json();n.success&&Array.isArray(n.posts)&&n.posts.length>0&&(e=n.posts)}}catch{}f=e,ce(f),me(f)}function ce(e){const t=document.getElementById("stat-total"),n=document.getElementById("stat-published"),o=document.getElementById("stat-drafts"),i=document.getElementById("stat-videos");t&&(t.textContent=e.length.toString()),n&&(n.textContent=e.filter(a=>a.published!==!1).length.toString()),o&&(o.textContent=e.filter(a=>a.published===!1).length.toString()),i&&(i.textContent=e.filter(a=>!!a.youtubeUrl).length.toString())}function me(e){const t=document.getElementById("posts-table-body");if(t){if(e.length===0){t.innerHTML=`
        <tr>
          <td colspan="7" class="py-12 text-center text-slate-500">
            <p class="text-sm font-bold text-slate-700">No blog posts found.</p>
            <p class="text-xs text-slate-400 mt-1">Click "+ New Post / Video" above to create your first article.</p>
          </td>
        </tr>
      `;return}t.innerHTML=e.map(n=>{const o=!!n.youtubeUrl,i=n.featured,a=n.published!==!1;return`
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
            ${o?`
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
      `}).join("")}}async function ot(e,t){const n=f.find(o=>o.slug===e);if(n){if(t&&t.classList.add("opacity-50","pointer-events-none"),n.published=!n.published,ce(f),t){const o=n.published;t.className=`publish-toggle-btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs ${o?"bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-amber-100 hover:text-amber-900 hover:border-amber-300":"bg-amber-100 text-amber-900 border border-amber-300 hover:bg-emerald-100 hover:text-emerald-800 hover:border-emerald-300"}`,t.title=o?"Status: Published. Click to Unpublish (set to Draft)":"Status: Unpublished. Click to Publish (make Live)",t.innerHTML=`<span class="w-2 h-2 rounded-full ${o?"bg-emerald-500":"bg-amber-500"}"></span><span class="btn-label">${o?"Published":"Unpublished"}</span>`}try{const o=JSON.parse(localStorage.getItem("rkmidigi_post_toggles")||"{}");o[e]=n.published,localStorage.setItem("rkmidigi_post_toggles",JSON.stringify(o)),localStorage.setItem("rkmidigi_post_toggle",JSON.stringify({slug:e,published:n.published,timestamp:Date.now()}))}catch{}try{new BroadcastChannel("rkmidigi_blog_channel").postMessage({type:"POST_PUBLISH_TOGGLED",slug:e,published:n.published,timestamp:Date.now()})}catch{}try{await S.from("posts").update({published:n.published}).eq("slug",e)}catch{}if(G)try{await fetch(`${E}/api/admin/posts/${e}/toggle-publish`,{method:"POST",headers:{Authorization:`Bearer ${v}`}})}catch{}d(n.published?"✅ Post marked as Published!":"⚠️ Post marked as Unpublished (Draft)!"),pe(),t&&t.classList.remove("opacity-50","pointer-events-none")}}window.togglePublishPost=ot;window.deletePost=async(e,t)=>{if(confirm(`Are you sure you want to remove the post "${t}" from the active post store?`)){try{const n=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");n.includes(e)||(n.push(e),localStorage.setItem("rkmidigi_deleted_posts",JSON.stringify(n)));const i=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]").filter(a=>a.slug!==e);localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(i))}catch{}try{await Ze(e)}catch{}try{new BroadcastChannel("rkmidigi_blog_channel").postMessage({type:"POST_DELETED",slug:e,timestamp:Date.now()})}catch{}try{await S.from("posts").delete().eq("slug",e)}catch{}if(G)try{await fetch(`${E}/api/admin/posts/${e}`,{method:"DELETE",headers:{Authorization:`Bearer ${v}`}})}catch{}f=f.filter(n=>n.slug!==e),ce(f),me(f),d(`🗑️ Post "${t}" was removed.`)}};let N="";function st(e){let t=f.find(h=>h.slug===e);t||(t=(Re||[]).find(h=>h.slug===e)),t||(t={slug:e,title:e,summary:"",tags:[]}),N=e;const n=document.getElementById("social-push-modal"),o=document.getElementById("push-modal-slug"),i=document.getElementById("push-modal-title"),a=document.getElementById("push-modal-copy"),s=document.getElementById("push-modal-char-count"),l=document.getElementById("push-modal-status");o&&(o.textContent=`/blog/${e}`),i&&(i.textContent=t.title),l&&l.classList.add("hidden");const r=`${window.location.origin}/company-profile`,m=`${window.location.origin}/blog/${e}/`,p=Array.isArray(t.tags)?t.tags:[],g=(p.length?p.map(h=>"#"+h.replace(/\s+/g,"")):["#AIGovernance","#RKMIDIGILABS"]).join(" "),c=`📢 ${t.title}

${t.summary?t.summary+`

`:""}📖 Article Analysis: ${m}
🏢 Company Profile & Corporate Brochure: ${r}

${g}`;a&&(a.value=c,s&&(s.textContent=`${c.length} chars`)),n&&n.classList.remove("hidden")}window.openSocialPushModal=st;const D=document.getElementById("social-push-modal"),Ae=document.getElementById("close-push-modal-btn"),qe=document.getElementById("done-push-modal-btn"),C=document.getElementById("push-modal-copy"),Pe=document.getElementById("push-modal-char-count");function ue(){D&&D.classList.add("hidden")}Ae&&Ae.addEventListener("click",ue);qe&&qe.addEventListener("click",ue);D&&D.addEventListener("click",e=>{e.target===D&&ue()});C&&C.addEventListener("input",()=>{Pe&&(Pe.textContent=`${C.value.length} chars`)});document.getElementById("modal-copy-text-btn")?.addEventListener("click",async()=>{const e=C?.value||"";if(e)try{await navigator.clipboard.writeText(e),d("📋 Copied full social message & links to clipboard! Ready to paste into LinkedIn or WhatsApp.")}catch{C.select(),document.execCommand("copy"),d("📋 Copied to clipboard!")}});document.getElementById("modal-launch-linkedin")?.addEventListener("click",()=>{const e=`${window.location.origin}/blog/${N}/`;window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});document.getElementById("modal-launch-twitter")?.addEventListener("click",()=>{const e=C?.value||"";window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});document.getElementById("modal-launch-whatsapp")?.addEventListener("click",()=>{const e=C?.value||"";window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`,"_blank","width=800,height=700")});document.getElementById("modal-launch-facebook")?.addEventListener("click",()=>{const e=`${window.location.origin}/blog/${N}/`;window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`,"_blank","width=600,height=600")});const P=document.getElementById("modal-webhook-push-btn");P&&P.addEventListener("click",async()=>{const e=f.find(t=>t.slug===N);if(e){P.setAttribute("disabled","true"),P.innerHTML="<span>Broadcasting...</span>";try{const n=await(await fetch(`${E}/api/admin/social-push`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${v}`},body:JSON.stringify({title:e.title,summary:e.summary,url:`/blog/${N}/`,customCopy:C?.value,tags:e.tags})})).json(),o=document.getElementById("push-modal-status");o&&(o.textContent=n.message||"Broadcasted successfully to social media!",o.className="text-xs font-bold text-center mt-2 text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200",o.classList.remove("hidden"))}catch{const n=document.getElementById("push-modal-status");n&&(n.textContent="Broadcast request completed locally.",n.className="text-xs font-bold text-center mt-2 text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200",n.classList.remove("hidden"))}finally{P.removeAttribute("disabled"),P.innerHTML="<span>🚀 Broadcast via Configured Webhook Engine</span>"}}});const M=document.getElementById("rebuild-btn");M&&M.addEventListener("click",async()=>{M.setAttribute("disabled","true"),M.innerHTML="<span>Rebuilding...</span>";try{const t=await(await fetch(`${E}/api/admin/rebuild`,{method:"POST",headers:{Authorization:`Bearer ${v}`}})).json();t.success?d("Site rebuild completed successfully!"):d(t.error||"Rebuild failed.",!0)}catch{d("Network error triggering rebuild.",!0)}finally{M.removeAttribute("disabled"),M.innerHTML='<svg class="w-3.5 h-3.5 text-[#EA580C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg><span>Rebuild Site</span>'}});const ne=document.getElementById("search-input"),oe=document.getElementById("status-filter");function pe(){const e=(ne?.value||"").toLowerCase().trim(),t=oe?.value||"All",n=f.filter(o=>{const i=!e||o.title.toLowerCase().includes(e)||o.slug.toLowerCase().includes(e)||o.tags&&o.tags.some(l=>l.toLowerCase().includes(e)),a=o.published!==!1;return i&&(t==="All"||t==="Published"&&a||t==="Unpublished"&&!a)});me(n)}ne&&ne.addEventListener("input",pe);oe&&oe.addEventListener("change",pe);const at=document.getElementById("social-settings-btn"),Ne=document.getElementById("social-settings-modal"),it=document.getElementById("close-social-settings-btn"),lt=document.getElementById("cancel-social-settings-btn"),dt=document.getElementById("social-settings-form");async function rt(){try{const t=await(await fetch(`${E}/api/admin/social-config`,{headers:{Authorization:`Bearer ${v}`}})).json();if(t.success&&t.config){const n=t.config,o=n.channels||{},i=document.getElementById("cfg-linkedin"),a=document.getElementById("cfg-twitter"),s=document.getElementById("cfg-youtube"),l=document.getElementById("cfg-facebook"),r=document.getElementById("cfg-whatsapp"),m=document.getElementById("cfg-brochure"),p=document.getElementById("cfg-webhook-enabled"),g=document.getElementById("cfg-webhook-url");i&&(i.value=o.linkedin?.url||"https://www.linkedin.com/company/rkmidigilabs"),a&&(a.value=o.twitter?.url||"https://x.com/rkmidigilabs"),s&&(s.value=o.youtube?.url||"https://www.youtube.com/@rkmidigilabs"),l&&(l.value=o.facebook?.url||"https://www.facebook.com/rkmidigilabs"),r&&(r.value=o.whatsapp?.handle||"+91 8421801742"),m&&(m.value=n.brochureUrl||`${window.location.origin}/company-profile`),p&&(p.checked=!!n.webhooks?.enabled),g&&(g.value=n.webhooks?.webhookUrl||"")}}catch{}}function ct(){rt(),Ne?.classList.remove("hidden")}function ge(){Ne?.classList.add("hidden")}at?.addEventListener("click",ct);it?.addEventListener("click",ge);lt?.addEventListener("click",ge);dt?.addEventListener("submit",async e=>{e.preventDefault();const t={organization:"RKMIDIGILABS",email:"rkmvedant@gmail.com",mobile:"+91 8421801742",brochureUrl:document.getElementById("cfg-brochure").value,channels:{linkedin:{name:"LinkedIn",url:document.getElementById("cfg-linkedin").value,active:!0},twitter:{name:"X (Twitter)",url:document.getElementById("cfg-twitter").value,active:!0},youtube:{name:"YouTube",url:document.getElementById("cfg-youtube").value,active:!0},facebook:{name:"Facebook",url:document.getElementById("cfg-facebook").value,active:!0},whatsapp:{name:"WhatsApp",handle:document.getElementById("cfg-whatsapp").value,active:!0}},webhooks:{enabled:document.getElementById("cfg-webhook-enabled").checked,webhookUrl:document.getElementById("cfg-webhook-url").value}};try{const o=await(await fetch(`${E}/api/admin/social-config`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${v}`},body:JSON.stringify(t)})).json();o.success?(d("Social accounts and webhook settings saved!"),ge()):d(o.error||"Failed to save social settings",!0)}catch{d("Error connecting to Admin API server.",!0)}});const Ue=document.getElementById("social-push-modal"),mt=document.getElementById("close-social-push-btn");let y=null;window.openSocialPushModal=e=>{const t=f.find(p=>p.slug===e);if(!t)return;y=t;const n=document.getElementById("push-post-title"),o=document.getElementById("push-post-url"),i=document.getElementById("push-copy"),a=document.getElementById("push-status-note");a&&a.classList.add("hidden"),n&&(n.textContent=t.title);const s=`${window.location.origin}/blog/${t.slug}`,l=`${window.location.origin}/company-profile`;o&&(o.textContent=s);const r=Array.isArray(t.tags)?t.tags.map(p=>"#"+p.replace(/\s+/g,"")).join(" "):"#AIGovernance #RKMIDIGILABS",m=`📢 ${t.title}

${t.summary||""}

📖 Read full analysis: ${s}
🏢 Company Profile & Corporate Brochure: ${l}

${r}`;i&&(i.value=m),Ue?.classList.remove("hidden")};function ut(){Ue?.classList.add("hidden")}mt?.addEventListener("click",ut);function z(){return document.getElementById("push-copy")?.value||""}document.getElementById("btn-push-linkedin")?.addEventListener("click",()=>{if(!y)return;const e=`${window.location.origin}/blog/${y.slug}`,t=`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-twitter")?.addEventListener("click",()=>{if(!y)return;const e=z(),t=`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-whatsapp")?.addEventListener("click",()=>{if(!y)return;const e=z(),t=`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`;window.open(t,"_blank","width=800,height=700")});document.getElementById("btn-push-facebook")?.addEventListener("click",()=>{if(!y)return;const e=`${window.location.origin}/blog/${y.slug}`,t=`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(e)}`;window.open(t,"_blank","width=600,height=600")});document.getElementById("btn-push-all")?.addEventListener("click",()=>{if(!y)return;const e=z(),t=`${window.location.origin}/blog/${y.slug}`;window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(t)}`,"_blank"),window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(e)}`,"_blank"),window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(e)}`,"_blank"),window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(t)}`,"_blank"),d("Launched LinkedIn, X, WhatsApp, and Facebook share composers!")});document.getElementById("btn-push-webhook")?.addEventListener("click",async()=>{if(!y)return;const e=document.getElementById("btn-push-webhook"),t=document.getElementById("push-status-note");e.disabled=!0,e.textContent="Dispatching...";try{const o=await(await fetch(`${E}/api/admin/social-push`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${v}`},body:JSON.stringify({title:y.title,summary:y.summary,url:`/blog/${y.slug}`,customCopy:z(),tags:y.tags})})).json();o.success?(d("Social broadcast dispatched & logged successfully!"),t&&(t.className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-mono",t.textContent=`✓ Broadcast recorded (ID: ${o.dispatchRecord?.id}). Webhook status: ${o.webhookStatus}.`,t.classList.remove("hidden"))):d(o.error||"Failed to dispatch broadcast",!0)}catch{d("Error dispatching social broadcast.",!0)}finally{e.disabled=!1,e.innerHTML="<span>📡 Dispatch to Webhook API</span>"}});const pt=document.getElementById("inquiries-btn"),je=document.getElementById("inquiries-modal"),gt=document.getElementById("close-inquiries-btn"),ht=document.getElementById("done-inquiries-btn"),Me=document.getElementById("inquiries-count-badge"),ee=document.getElementById("inquiries-list-container"),se=document.getElementById("template-viewer-modal"),bt=document.getElementById("close-template-viewer-btn"),Te=document.getElementById("template-viewer-ref"),R=document.getElementById("template-viewer-content");let te=[];async function he(){try{const t=await(await fetch(`${E}/api/admin/inquiries`,{headers:{Authorization:`Bearer ${v}`}})).json();t.success&&(te=t.inquiries||[],Me&&(Me.textContent=te.length.toString()),yt(te))}catch(e){console.error("Error fetching inquiries:",e)}}function yt(e){if(ee){if(e.length===0){ee.innerHTML=`
        <div class="py-12 text-center text-slate-500">
          <svg class="w-12 h-12 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          <p class="text-sm font-bold text-slate-700">No client inquiries yet.</p>
          <p class="text-xs text-slate-400 mt-1">When prospective clients click "Enquire with Email" on your services, their submissions will be delivered to rkmvedant@gmail.com and cataloged here.</p>
        </div>
      `;return}ee.innerHTML=`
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
    `}}async function ft(e){if(!(!se||!R)){Te&&(Te.textContent=e),R.innerHTML='<div class="p-8 text-center text-xs text-slate-500">Loading formatted email template...</div>',se.classList.remove("hidden");try{const n=await(await fetch(`${E}/api/admin/inquiries/${e}`,{headers:{Authorization:`Bearer ${v}`}})).json();n.success&&n.html?R.innerHTML=n.html:R.innerHTML=`<div class="p-8 text-center text-xs text-red-500">${n.error||"Failed to load template."}</div>`}catch{R.innerHTML='<div class="p-8 text-center text-xs text-red-500">Error loading email template archive.</div>'}}}window.viewInquiryTemplate=ft;function vt(){he(),je?.classList.remove("hidden")}function Oe(){je?.classList.add("hidden")}pt?.addEventListener("click",vt);gt?.addEventListener("click",Oe);ht?.addEventListener("click",Oe);bt?.addEventListener("click",()=>{se?.classList.add("hidden")});const xt=["articles","courses","students","inquiries"];function W(e){xt.forEach(t=>{const n=document.getElementById(`tab-btn-${t}`),o=document.getElementById(`section-${t}`);t===e?(n?.classList.remove("bg-white","text-slate-700","hover:bg-slate-50","border-slate-300"),n?.classList.add("bg-[#0A2563]","text-white","border-[#0A2563]","shadow-sm"),o?.classList.remove("hidden")):(n?.classList.remove("bg-[#0A2563]","text-white","border-[#0A2563]","shadow-sm"),n?.classList.add("bg-white","text-slate-700","hover:bg-slate-50","border-slate-300"),o?.classList.add("hidden"))}),e==="courses"&&be().then(()=>X()),e==="students"&&Z(),e==="inquiries"&&he()}document.getElementById("tab-btn-articles")?.addEventListener("click",()=>W("articles"));document.getElementById("tab-btn-courses")?.addEventListener("click",()=>W("courses"));document.getElementById("tab-btn-students")?.addEventListener("click",()=>W("students"));document.getElementById("tab-btn-inquiries")?.addEventListener("click",()=>W("inquiries"));let w=[];function Y(){try{const e=localStorage.getItem("rkmidigi_custom_courses");if(e){const t=JSON.parse(e);if(Array.isArray(t)&&t.length>0)return t}}catch{}return de||[]}function Et(e){try{localStorage.setItem("rkmidigi_custom_courses",JSON.stringify(e))}catch{}}async function be(){try{const{data:e,error:t}=await S.from("courses").select("*, lessons(*)").order("price_inr",{ascending:!1});if(!t&&Array.isArray(e)&&e.length>0)return w=e.map(n=>({id:n.id,slug:n.slug,title:n.title,subtitle:n.subtitle||"",summary:n.summary||"",description:n.description||"",category:n.category||"AI Governance",level:n.level||"Practitioner",priceInr:Number(n.price_inr||4999),originalPriceInr:Number(n.original_price_inr||14999),durationHours:n.duration_hours||"6 Hours",totalLessons:(n.lessons||[]).length||n.total_lessons||8,thumbnailUrl:n.thumbnail_url||"/images/rkmidigilabs-logo.jpg",featured:!!n.featured,lessons:(n.lessons||[]).sort((o,i)=>(o.order_index||0)-(i.order_index||0)).map(o=>({id:o.id,orderIndex:o.order_index,title:o.title,duration:o.duration,description:o.description||"",videoUrl:o.video_url,isFreePreview:!!o.is_free_preview}))})),w}catch(e){console.warn("Could not query Supabase courses:",e)}return w=Y(),w}function X(){const e=document.getElementById("admin-courses-container");if(!e)return;const t=w.length>0?w:Y(),n=document.getElementById("stat-courses");n&&(n.textContent=t.length.toString()),e.innerHTML=t.map((o,i)=>{const a=o.lessons||[],s=a.filter(r=>r.isFreePreview).length,l=a.map((r,m)=>`
        <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all text-xs">
          <div class="flex items-center gap-3 min-w-0 pr-2">
            <span class="w-6 h-6 rounded-full bg-[#0A2563] text-white flex items-center justify-center text-[10px] font-mono font-black shrink-0">
              ${m+1}
            </span>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-900 truncate">${r.title}</span>
                ${r.isFreePreview?'<span class="px-2 py-0.2 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Free Preview</span>':'<span class="px-2 py-0.2 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">Premium Locked</span>'}
              </div>
              <div class="text-[11px] text-slate-500 font-mono mt-0.5 flex items-center gap-3">
                <span>⏱ ${r.duration||"15:00"}</span>
                <span>🎥 Video: <code class="text-slate-700 bg-slate-200 px-1 py-0.2 rounded">${(r.videoUrl||"Not set").substring(0,28)}...</code></span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <a 
              href="/courses/${o.slug}/learn" 
              target="_blank" 
              class="px-2.5 py-1.5 rounded-lg font-bold text-[11px] bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 transition-colors flex items-center gap-1"
              title="Test playback in classroom player"
            >
              <span>▶ Test</span>
            </a>
            <button 
              type="button" 
              onclick="window.openLessonEdit('${o.id}', '${r.id}')"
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
                  ${o.category||"Executive Education"}
                </span>
                <span class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300">
                  Level: ${o.level||"Practitioner"}
                </span>
              </div>
              <h3 class="text-lg font-black text-black tracking-tight">${o.title}</h3>
              <p class="text-xs text-slate-500 font-mono">${o.subtitle||""}</p>
            </div>

            <!-- Price & Actions -->
            <div class="flex flex-wrap items-center gap-3">
              <div class="text-right pr-2">
                <div class="text-lg font-black text-slate-900">₹${(o.priceInr||4999).toLocaleString("en-IN")}</div>
                <div class="text-[11px] text-slate-400 line-through font-mono">₹${(o.originalPriceInr||14999).toLocaleString("en-IN")}</div>
              </div>
              <a 
                href="/courses/${o.slug}" 
                target="_blank" 
                class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 shadow-sm transition-colors flex items-center gap-1"
              >
                <span>Curriculum Page ↗</span>
              </a>
              <a 
                href="/courses/${o.slug}/learn" 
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
                Video Modules & Lessons (${a.length} Modules • ${s} Free Previews)
              </span>
              <button 
                type="button" 
                onclick="window.openLessonEdit('${o.id}', 'new')"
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
      `}).join("")}const _=document.getElementById("push-to-supabase-btn");_?.addEventListener("click",async()=>{_&&(_.setAttribute("disabled","true"),_.textContent="Pushing Data..."),d("Pushing 3 Masterclasses and 24 Lessons to Supabase cloud database...");try{const e=de||[];for(const t of e){await S.from("courses").upsert({id:t.id,slug:t.slug,title:t.title,subtitle:t.subtitle,summary:t.summary,description:t.description,category:t.category,level:t.level,price_inr:t.priceInr,original_price_inr:t.originalPriceInr,duration_hours:t.durationHours,total_lessons:(t.lessons||[]).length,thumbnail_url:t.thumbnailUrl,featured:t.featured,is_published:!0});for(const n of t.lessons||[])await S.from("lessons").upsert({id:n.id,course_id:t.id,order_index:n.orderIndex,title:n.title,duration:n.duration,description:n.description,video_url:n.videoUrl,is_free_preview:n.isFreePreview})}try{const t=f||[];for(const n of t)await S.from("posts").upsert({slug:n.slug,title:n.title,category:n.category||"Technology",date:n.date,read_time:n.readTime||"5 min read",featured:!!n.featured,published:n.published!==!1,youtube_url:n.youtubeUrl||null,image:n.image||null,summary:n.summary||"",tags:n.tags||[],body:n.body||"",author:n.author||"RKMIDIGILABS"})}catch(t){console.warn("Posts table sync notice:",t)}d("All Masterclasses, Video Lessons, and Blog Articles successfully pushed to Supabase!"),await be(),X()}catch(e){d("Error pushing data: "+(e.message||"Check database connection"),!0)}finally{_&&(_.removeAttribute("disabled"),_.innerHTML='<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg><span>Push Data to Supabase</span>')}});const He=document.getElementById("lesson-edit-modal"),wt=document.getElementById("lesson-edit-form"),It=document.getElementById("close-lesson-modal-btn"),kt=document.getElementById("cancel-lesson-modal-btn");function Bt(e,t){const o=(w.length>0?w:Y()).find(a=>a.id===e);if(!o)return;document.getElementById("edit-lesson-course-id").value=e;const i=document.getElementById("edit-lesson-course-name");if(i&&(i.textContent=o.title),t==="new")document.getElementById("edit-lesson-id").value=`les-${Date.now()}`,document.getElementById("edit-lesson-title").value="",document.getElementById("edit-lesson-duration").value="15:00",document.getElementById("edit-lesson-free").checked=!1,document.getElementById("edit-lesson-video").value="",document.getElementById("edit-lesson-desc").value="";else{const a=(o.lessons||[]).find(s=>s.id===t);if(!a)return;document.getElementById("edit-lesson-id").value=a.id,document.getElementById("edit-lesson-title").value=a.title||"",document.getElementById("edit-lesson-duration").value=a.duration||"15:00",document.getElementById("edit-lesson-free").checked=!!a.isFreePreview,document.getElementById("edit-lesson-video").value=a.videoUrl||"",document.getElementById("edit-lesson-desc").value=a.description||""}He?.classList.remove("hidden")}window.openLessonEdit=Bt;function ye(){He?.classList.add("hidden")}It?.addEventListener("click",ye);kt?.addEventListener("click",ye);wt?.addEventListener("submit",async e=>{e.preventDefault();const t=document.getElementById("edit-lesson-course-id").value,n=document.getElementById("edit-lesson-id").value,o=document.getElementById("edit-lesson-title").value.trim(),i=document.getElementById("edit-lesson-duration").value.trim(),a=document.getElementById("edit-lesson-free").checked,s=document.getElementById("edit-lesson-video").value.trim(),l=document.getElementById("edit-lesson-desc").value.trim(),r=w.length>0?w:Y(),m=r.find(p=>p.id===t);if(m){Array.isArray(m.lessons)||(m.lessons=[]);const p=m.lessons.findIndex(c=>c.id===n),g={id:n,orderIndex:p>=0?m.lessons[p].orderIndex:m.lessons.length+1,title:o,duration:i,isFreePreview:a,videoUrl:s,description:l};p>=0?m.lessons[p]=g:m.lessons.push(g),Et(r),X();try{await S.from("lessons").upsert({id:g.id,course_id:t,order_index:g.orderIndex,title:g.title,duration:g.duration,description:g.description,video_url:g.videoUrl,is_free_preview:g.isFreePreview})}catch{}try{await fetch(`${E}/api/admin/courses/lessons`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${v}`},body:JSON.stringify({courseId:t,lesson:g})})}catch{}ye(),d(`Lesson "${o}" updated successfully!`)}});let ae=[],U=[];async function Z(){const e=document.getElementById("students-table-body");if(e){e.innerHTML='<tr><td colspan="5" class="py-8 text-center text-xs text-slate-500 font-mono">Syncing with Supabase Cloud Database...</td></tr>';try{ae=await Ye(),U=await Xe()}catch(t){console.warn("Could not query Supabase helpers:",t)}fe()}}function fe(){const e=document.getElementById("students-table-body"),t=document.getElementById("stat-students"),n=document.getElementById("stat-enrollments"),o=document.getElementById("stat-revenue"),i=document.getElementById("tab-students-count");if(!e)return;const a=(document.getElementById("student-search-input")?.value||"").toLowerCase().trim(),s=document.getElementById("student-course-filter")?.value||"All";let l=ae.filter(c=>{const h=!a||(c.email||"").toLowerCase().includes(a)||(c.full_name||"").toLowerCase().includes(a),I=U.filter(x=>x.student_email?.toLowerCase()===c.email?.toLowerCase()&&x.status==="active").map(x=>x.course_id),ke=s==="All"||I.includes(s);return h&&ke});const r=ae.length,m=U.filter(c=>c.status==="active"),p=m.reduce((c,h)=>c+(h.amount_inr||4999),0);if(t&&(t.textContent=r.toString()),n&&(n.textContent=m.length.toString()),o&&(o.textContent=`Est. Rev: ₹${p.toLocaleString("en-IN")}`),i&&(i.textContent=`${r} Active`),l.length===0){e.innerHTML=`
        <tr>
          <td colspan="5" class="py-8 text-center text-xs text-slate-500">
            No registered students found matching filter.
          </td>
        </tr>
      `;return}const g=new Map((de||[]).map(c=>[c.id,c.title]));e.innerHTML=l.map(c=>{const h=U.filter(x=>x.student_email?.toLowerCase()===c.email?.toLowerCase()),I=h.length>0?h.map(x=>{const ze=g.get(x.course_id)||x.course_id;return`
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${x.status==="revoked"?"bg-red-100 text-red-700 border border-red-200 line-through":"bg-emerald-100 text-emerald-800 border border-emerald-200"}">
                ${ze.split("Masterclass")[0].split("Bootcamp")[0].trim()} (${x.status})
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
              ${I}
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
      `}).join("")}document.getElementById("student-search-input")?.addEventListener("input",fe);document.getElementById("student-course-filter")?.addEventListener("change",fe);document.getElementById("refresh-students-btn")?.addEventListener("click",Z);const Q=document.getElementById("enroll-student-modal"),Lt=document.getElementById("enroll-student-form"),$t=document.getElementById("open-enroll-modal-btn"),St=document.getElementById("close-enroll-modal-btn"),Ct=document.getElementById("cancel-enroll-modal-btn");function Fe(e="",t=""){document.getElementById("enroll-email").value=e,document.getElementById("enroll-name").value=t,document.getElementById("enroll-payment-ref").value="MANUAL-UPI-"+Date.now().toString().slice(-6),Q?.classList.remove("hidden")}window.quickEnroll=Fe;$t?.addEventListener("click",()=>Fe());St?.addEventListener("click",()=>Q?.classList.add("hidden"));Ct?.addEventListener("click",()=>Q?.classList.add("hidden"));Lt?.addEventListener("submit",async e=>{e.preventDefault();const t=document.getElementById("enroll-email").value.trim(),n=document.getElementById("enroll-name").value.trim(),o=document.getElementById("enroll-course-select").value,i=document.getElementById("enroll-payment-ref").value.trim();if(!t||!o)return;const a=document.getElementById("submit-enroll-btn");a&&(a.setAttribute("disabled","true"),a.textContent="Activating...");try{await We(t,o,i,n||"Student"),Q?.classList.add("hidden"),d(`Access granted to ${t} for course!`),await Z()}catch(s){d(s.message||"Failed to grant enrollment",!0)}finally{a&&(a.removeAttribute("disabled"),a.textContent="Activate Access")}});he();re();be().then(()=>X());Z();const k="rkmidigi_contact_enquiries",B="rkmidigi_consultation_enquiries",b=e=>{try{return JSON.parse(localStorage.getItem(e)||"[]")}catch{return[]}},q=(e,t)=>{localStorage.setItem(e,JSON.stringify(t))};function _t(e){return e==="Resolved"?"bg-emerald-100 text-emerald-800":e==="Scheduled"?"bg-blue-100 text-blue-800":e==="Contacted"?"bg-amber-100 text-amber-800":"bg-rose-100 text-rose-800"}function L(e){const n=b(e==="contact"?k:B),o=document.getElementById(e==="contact"?"quick-contact-badge":"quick-consult-badge");o&&(o.textContent=String(n.length));const i=document.getElementById(e==="contact"?"contact-enquiries-tbody":"consult-enquiries-tbody");if(!i)return;if(n.length===0){i.innerHTML=`<tr><td colspan="6" class="py-8 text-center text-slate-500">No ${e==="contact"?"contact":"consultation"} enquiries saved in this browser yet.</td></tr>`,j(e);return}i.innerHTML=n.map(s=>`
      <tr class="hover:bg-slate-50">
        <td class="py-3 px-4"><input type="checkbox" class="enq-row-check-${e} cursor-pointer" data-id="${s.id}" /></td>
        <td class="py-3 px-4 font-mono">
          <div class="font-bold text-[#041133]">${s.id||"-"}</div>
          <div class="text-[10px] text-slate-500">${s.timestamp||""}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-slate-900">${s.name||"-"}</div>
          <div class="text-[11px] text-slate-600">${s.email||""} ${s.phone?"• "+s.phone:""}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-semibold text-slate-800">${e==="contact"?s.topic||"-":s.track||"-"}</div>
          <div class="text-[10px] text-slate-500">${e==="contact"?s.company||"":s.country||""}</div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${_t(s.status||"New")}">${s.status||"New"}</span>
        </td>
        <td class="py-3 px-4 text-right whitespace-nowrap space-x-1">
          <button type="button" data-enq-action="edit" data-enq-type="${e}" data-enq-id="${s.id}" class="px-2.5 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold cursor-pointer">View / Edit</button>
          <button type="button" data-enq-action="delete" data-enq-type="${e}" data-enq-id="${s.id}" class="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold cursor-pointer">Delete</button>
        </td>
      </tr>
    `).join("");const a=document.getElementById(`select-all-${e}`);a&&(a.checked=!1),j(e)}function j(e){const t=document.querySelectorAll(`.enq-row-check-${e}:checked`).length,n=document.getElementById(`${e}-selected-count`);n&&(n.textContent=String(t))}function Je(e){const t=e==="contact"?k:B;document.getElementById(`select-all-${e}`)?.addEventListener("change",n=>{const o=n.target.checked;document.querySelectorAll(`.enq-row-check-${e}`).forEach(i=>{i.checked=o}),j(e)}),document.addEventListener("change",n=>{n.target?.classList.contains(`enq-row-check-${e}`)&&j(e)}),document.getElementById(`bulk-delete-${e}-btn`)?.addEventListener("click",()=>{const n=Array.from(document.querySelectorAll(`.enq-row-check-${e}:checked`)).map(o=>o.dataset.id);if(n.length===0){d("Select at least one enquiry first.",!0);return}confirm(`Delete ${n.length} selected ${e} enquiry record(s)?`)&&(q(t,b(t).filter(o=>!n.includes(o.id))),L(e),d(`Deleted ${n.length} enquiry record(s).`))}),document.getElementById(`export-${e}-btn`)?.addEventListener("click",()=>{const n=b(t),o=e==="contact"?["id","timestamp","name","email","phone","company","topic","status","message"]:["id","timestamp","name","email","phone","track","country","status","notes"],i=r=>`"${String(r??"").replace(/"/g,'""')}"`,a=[o.join(","),...n.map(r=>o.map(m=>i(r[m])).join(","))].join(`
`),s=new Blob([a],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a");l.href=URL.createObjectURL(s),l.download=`rkmidigilabs-${e}-enquiries.csv`,l.click()})}Je("contact");Je("consult");function At(e){const t=[];let n=[],o="",i=!1;for(let s=0;s<e.length;s++){const l=e[s];l==='"'&&e[s+1]==='"'?(o+='"',s++):l==='"'?i=!i:l===","&&!i?(n.push(o.trim()),o=""):(l===`
`||l==="\r")&&!i?(l==="\r"&&e[s+1]===`
`&&s++,n.push(o.trim()),n.some(r=>r!=="")&&t.push(n),n=[],o=""):o+=l}if((o.length||n.length)&&(n.push(o.trim()),n.some(s=>s!=="")&&t.push(n)),t.length<2)return[];const a=t[0].map(s=>s.toLowerCase().trim());return t.slice(1).map(s=>{const l={};return a.forEach((r,m)=>{l[r]=s[m]||""}),l})}async function ve(e){if(e.name.toLowerCase().endsWith(".csv"))return At(await e.text());window.XLSX||await new Promise((a,s)=>{const l=document.createElement("script");l.src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",l.onload=()=>a(),l.onerror=()=>s(new Error("Could not load Excel parser CDN. Please use CSV format.")),document.head.appendChild(l)});const t=window.XLSX,n=t.read(await e.arrayBuffer(),{type:"array"}),o=n.Sheets[n.SheetNames[0]];return t.utils.sheet_to_json(o,{defval:""}).map(a=>{const s={};return Object.keys(a).forEach(l=>{s[l.toLowerCase().trim()]=String(a[l]??"").trim()}),s})}const u=(e,t)=>t.map(n=>e[n]).find(n=>n&&String(n).trim())||"";document.getElementById("import-contact-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const o=await ve(n),i=b(k),a=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});o.forEach((s,l)=>{i.unshift({id:u(s,["id","ref","reference"])||`RKMI-IMP-${Date.now().toString().slice(-4)}${l}`,timestamp:u(s,["timestamp","date"])||a,name:u(s,["name","full name","client"])||"Imported Contact",email:u(s,["email","mail"]),phone:u(s,["phone","mobile","whatsapp"]),company:u(s,["company","organization","org"]),topic:u(s,["topic","subject","service","track"])||"General Enquiry",message:u(s,["message","notes","query"]),status:u(s,["status"])||"New"})}),q(k,i),L("contact"),d(`Imported ${o.length} contact enquiry row(s).`)}catch(o){d(o.message||"Import failed",!0)}finally{t.value=""}});document.getElementById("import-consult-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const o=await ve(n),i=b(B),a=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});o.forEach((s,l)=>{i.unshift({id:u(s,["id","ref","reference"])||`CONS-IMP-${Date.now().toString().slice(-4)}${l}`,timestamp:u(s,["timestamp","date"])||a,name:u(s,["name","full name","client"])||"Imported Lead",email:u(s,["email","mail"]),phone:u(s,["phone","mobile","whatsapp"]),track:u(s,["track","course","topic","subject"])||"General Career Guidance",country:u(s,["country","location"])||"India",notes:u(s,["notes","message","goal"]),status:u(s,["status"])||"New"})}),q(B,i),L("consult"),d(`Imported ${o.length} consultation enquiry row(s).`)}catch(o){d(o.message||"Import failed",!0)}finally{t.value=""}});document.getElementById("import-blogs-file")?.addEventListener("change",async e=>{const t=e.target,n=t.files?.[0];if(n)try{const o=await ve(n),i=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]"),a=new Date().toISOString().split("T")[0];o.forEach((s,l)=>{const r=u(s,["title","headline","name"])||`Imported Article ${l+1}`,m=u(s,["slug"])||r.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");i.unshift({slug:m,title:r,category:u(s,["category"])||"India Cyber Safety",date:u(s,["date"])||a,summary:u(s,["summary","description","excerpt"])||r,tags:(u(s,["tags"])||"Cybersecurity").split(/[;,]/).map(p=>p.trim()).filter(Boolean),readTime:u(s,["readtime","read time"])||"4 min read",published:!0,body:u(s,["body","content"])||r,author:"RKMIDIGILABS"})}),localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(i)),await re(),d(`Imported ${o.length} blog post(s).`)}catch(o){d(o.message||"Blog import failed",!0)}finally{t.value=""}});function xe(e,t){const o=t?b(e==="contact"?k:B).find(a=>a.id===t):null;document.getElementById("enq-type").value=e,document.getElementById("enq-id").value=o?.id||"",document.getElementById("enq-name").value=o?.name||"",document.getElementById("enq-phone").value=o?.phone||"",document.getElementById("enq-email").value=o?.email||"",document.getElementById("enq-topic").value=(e==="contact"?o?.topic:o?.track)||"",document.getElementById("enq-status").value=o?.status||"New",document.getElementById("enq-extra").value=(e==="contact"?o?.company:o?.country)||"",document.getElementById("enq-message").value=e==="contact"&&o?.message||o?.notes||"";const i=document.getElementById("enq-modal-title");i&&(i.textContent=`${o?"View / Edit":"Add"} ${e==="contact"?"Contact":"Consultation"} Enquiry`),document.getElementById("enq-crud-modal")?.classList.remove("hidden")}const O=document.getElementById("admin-enquiries-panels"),H=document.getElementById("panel-contact-enquiries"),F=document.getElementById("panel-consult-enquiries"),J=document.getElementById("panel-analytics"),V=document.getElementById("panel-email-marketing"),ie=document.getElementById("section-articles"),qt=document.getElementById("section-courses"),Pt=document.getElementById("section-students"),Mt=document.getElementById("section-inquiries");function Tt(){H?.classList.add("hidden"),F?.classList.add("hidden"),O?.classList.add("hidden"),J?.classList.add("hidden"),V?.classList.add("hidden"),ie?.classList.add("hidden"),qt?.classList.add("hidden"),Pt?.classList.add("hidden"),Mt?.classList.add("hidden")}function $(e){Tt(),e==="contact"?(O?.classList.remove("hidden"),H?.classList.remove("hidden"),L("contact"),H?.scrollIntoView({behavior:"smooth",block:"nearest"})):e==="consult"?(O?.classList.remove("hidden"),F?.classList.remove("hidden"),L("consult"),F?.scrollIntoView({behavior:"smooth",block:"nearest"})):e==="analytics"?(J?.classList.remove("hidden"),Ee(),J?.scrollIntoView({behavior:"smooth",block:"nearest"})):e==="email-marketing"?(V?.classList.remove("hidden"),we(),V?.scrollIntoView({behavior:"smooth",block:"nearest"})):(ie?.classList.remove("hidden"),ie?.scrollIntoView({behavior:"smooth",block:"nearest"}))}document.getElementById("quick-contact-enq-btn")?.addEventListener("click",()=>$("contact"));document.getElementById("quick-consult-enq-btn")?.addEventListener("click",()=>$("consult"));document.getElementById("quick-blog-btn")?.addEventListener("click",()=>$("blog"));document.getElementById("quick-analytics-btn")?.addEventListener("click",()=>$("analytics"));document.getElementById("quick-email-mkt-btn")?.addEventListener("click",()=>$("email-marketing"));document.getElementById("close-analytics-panel-btn")?.addEventListener("click",()=>$("blog"));document.getElementById("close-email-mkt-panel-btn")?.addEventListener("click",()=>$("blog"));["tab-btn-articles","tab-btn-courses","tab-btn-students","tab-btn-inquiries"].forEach(e=>{document.getElementById(e)?.addEventListener("click",()=>{H?.classList.add("hidden"),F?.classList.add("hidden"),O?.classList.add("hidden"),J?.classList.add("hidden"),V?.classList.add("hidden")})});const le="rkmidigi_daily_analytics_v1";function Ve(){return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"})}function Ee(){const e=Ve(),t=document.getElementById("an-today-date");t&&(t.textContent=e);let n={};try{n=JSON.parse(localStorage.getItem(le)||"{}")}catch{}const o=n[e]||{visitors:0,pageViews:0,clicks:0,enquiries:0,pages:{}},i=b(k).length,a=b(B).length,s=Math.max(o.enquiries||0,0),l=document.getElementById("an-visitors-today"),r=document.getElementById("an-pages-clicked"),m=document.getElementById("an-views-clicks-detail"),p=document.getElementById("an-enquiries-today");l&&(l.textContent=String(o.visitors||0)),r&&(r.textContent=String((o.pageViews||0)+(o.clicks||0))),m&&(m.textContent=`${o.pageViews||0} views • ${o.clicks||0} clicks today (Saved total: ${i+a} enquiries)`),p&&(p.textContent=String(s));const g=document.getElementById("an-pages-tbody");if(!g)return;const c=Object.entries(o.pages||{}).sort((h,I)=>I[1].views+I[1].clicks-(h[1].views+h[1].clicks));if(c.length===0){g.innerHTML='<tr><td colspan="3" class="py-6 text-center text-slate-500">No page activity recorded yet today in this browser. Visit public pages to see live counts.</td></tr>';return}g.innerHTML=c.map(([h,I])=>`
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-4 font-mono font-bold text-[#041133]">${h}</td>
        <td class="py-2.5 px-4 text-right font-mono">${I.views||0}</td>
        <td class="py-2.5 px-4 text-right font-mono">${I.clicks||0}</td>
      </tr>
    `).join("")}document.getElementById("an-refresh-btn")?.addEventListener("click",Ee);document.getElementById("an-reset-btn")?.addEventListener("click",()=>{if(confirm("Reset today's local analytics counts?"))try{const e=JSON.parse(localStorage.getItem(le)||"{}");delete e[Ve()],localStorage.setItem(le,JSON.stringify(e)),Ee(),d("Today's local analytics reset.")}catch{}});const T="rkmidigi_email_campaigns_v1",Ge="rkmidigi_email_provider_v1",Rt={zoom:{subject:"Free Live Cybersecurity Awareness Zoom Session — RKMIDIGILABS",body:`Hello,

You are invited to our Free Live Cybersecurity & Digital Defense Zoom Session.

We will cover practical protection against banking frauds, phishing, and ransomware threats.

Register or reply here:
Email: rkmvedant@gmail.com
WhatsApp: +91 8421801742
Website: https://rkmidigilabs.vercel.app/

Warm regards,
RKMIDIGILABS`},alert:{subject:"Cybersecurity Alert Briefing — Protect Yourself & Your Team",body:`Hello,

Read our latest cyber threat briefing on https://rkmidigilabs.vercel.app/blog

Today, digital defense is essential for every individual and organization. Connect with RKMIDIGILABS for free guidance.

Email: rkmvedant@gmail.com
WhatsApp: +91 8421801742

Regards,
RKMIDIGILABS`},batch:{subject:"Upcoming Training Cohorts — Cybersecurity, SOC, GRC, AIGP & ERP",body:`Hello,

New training batches are open across Cybersecurity, SOC, ServiceNow GRC, RMF, AIGP, CISSP, CISM, SAP PP & Odoo ERP.

Explore: https://rkmidigilabs.vercel.app/training
Contact: rkmvedant@gmail.com | +91 8421801742

Best regards,
RKMIDIGILABS`}};document.getElementById("em-template")?.addEventListener("change",e=>{const t=e.target.value,n=Rt[t];n&&(document.getElementById("em-subject").value=n.subject,document.getElementById("em-body").value=n.body)});function Ke(e){const t=document.getElementById("em-recipients");if(!t)return;const n=t.value.split(/[,\n;]+/).map(i=>i.trim()).filter(Boolean),o=Array.from(new Set([...n,...e.map(i=>i.trim()).filter(Boolean)]));t.value=o.join(", "),d(`Loaded ${o.length} unique recipient email(s).`)}document.getElementById("em-load-contact-btn")?.addEventListener("click",()=>{Ke(b(k).map(e=>e.email).filter(Boolean))});document.getElementById("em-load-consult-btn")?.addEventListener("click",()=>{Ke(b(B).map(e=>e.email).filter(Boolean))});document.getElementById("em-clear-recipients-btn")?.addEventListener("click",()=>{document.getElementById("em-recipients").value=""});document.getElementById("em-export-csv-btn")?.addEventListener("click",()=>{const e=document.getElementById("em-recipients").value.split(/[,\n;]+/).map(o=>o.trim()).filter(Boolean);if(!e.length){d("No recipients to export.",!0);return}const t=["email",...e].join(`
`),n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t],{type:"text/csv;charset=utf-8;"})),n.download="rkmidigilabs-email-recipients.csv",n.click()});document.getElementById("em-open-gmail-btn")?.addEventListener("click",()=>{const e=document.getElementById("em-recipients").value.trim(),t=document.getElementById("em-subject").value.trim(),n=document.getElementById("em-body").value.trim();window.open(`https://mail.google.com/mail/?view=cm&fs=1&bcc=${encodeURIComponent(e)}&su=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`,"_blank","noopener")});document.getElementById("em-open-mailto-btn")?.addEventListener("click",()=>{const e=document.getElementById("em-recipients").value.trim(),t=document.getElementById("em-subject").value.trim(),n=document.getElementById("em-body").value.trim();window.location.href=`mailto:rkmvedant@gmail.com?bcc=${encodeURIComponent(e)}&subject=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`});document.getElementById("em-save-provider-btn")?.addEventListener("click",()=>{const e=document.getElementById("em-provider-name").value.trim(),t=document.getElementById("em-provider-webhook").value.trim();localStorage.setItem(Ge,JSON.stringify({name:e,webhook:t})),d("Email provider config saved locally.")});function we(){try{const n=JSON.parse(localStorage.getItem(Ge)||"{}");n.name&&(document.getElementById("em-provider-name").value=n.name),n.webhook&&(document.getElementById("em-provider-webhook").value=n.webhook)}catch{}const e=b(T),t=document.getElementById("em-campaigns-tbody");if(t){if(!e.length){t.innerHTML='<tr><td colspan="4" class="py-6 text-center text-slate-500">No saved campaigns yet.</td></tr>';return}t.innerHTML=e.map(n=>`
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-4 font-mono text-slate-600">${n.date||""}</td>
        <td class="py-2.5 px-4 font-bold text-[#041133]">${n.subject||"-"}</td>
        <td class="py-2.5 px-4 font-mono">${n.count||0}</td>
        <td class="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
          <button type="button" data-em-load="${n.id}" class="px-2 py-1 rounded bg-sky-50 border border-sky-200 text-sky-900 font-bold cursor-pointer">Load</button>
          <button type="button" data-em-del="${n.id}" class="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-700 font-bold cursor-pointer">Delete</button>
        </td>
      </tr>
    `).join("")}}document.getElementById("em-campaign-form")?.addEventListener("submit",e=>{e.preventDefault();const t=document.getElementById("em-subject").value.trim(),n=document.getElementById("em-recipients").value.trim(),o=document.getElementById("em-body").value.trim(),i=n?n.split(/[,\n;]+/).map(s=>s.trim()).filter(Boolean).length:0,a=b(T);a.unshift({id:`EM-${Date.now().toString().slice(-6)}`,date:new Date().toLocaleDateString("en-IN"),subject:t,recipients:n,body:o,count:i}),q(T,a),we(),d("Email campaign draft saved.")});document.addEventListener("click",e=>{const t=e.target?.closest("[data-em-load]");if(t){const o=b(T).find(i=>i.id===t.dataset.emLoad);o&&(document.getElementById("em-subject").value=o.subject||"",document.getElementById("em-recipients").value=o.recipients||"",document.getElementById("em-body").value=o.body||"",d("Campaign loaded into editor."));return}const n=e.target?.closest("[data-em-del]");n&&confirm("Delete this saved campaign?")&&(q(T,b(T).filter(o=>o.id!==n.dataset.emDel)),we(),d("Campaign deleted."))});document.getElementById("close-contact-panel-btn")?.addEventListener("click",()=>$("blog"));document.getElementById("close-consult-panel-btn")?.addEventListener("click",()=>$("blog"));document.getElementById("add-sample-contact-btn")?.addEventListener("click",()=>xe("contact",null));document.getElementById("add-sample-consult-btn")?.addEventListener("click",()=>xe("consult",null));document.getElementById("enq-modal-close")?.addEventListener("click",()=>document.getElementById("enq-crud-modal")?.classList.add("hidden"));document.getElementById("enq-modal-cancel")?.addEventListener("click",()=>document.getElementById("enq-crud-modal")?.classList.add("hidden"));document.addEventListener("click",e=>{const t=e.target?.closest("[data-enq-action]");if(!t)return;const n=t.dataset.enqAction,o=t.dataset.enqType,i=t.dataset.enqId||"";if(n==="edit")xe(o,i);else if(n==="delete"){if(!confirm("Delete this enquiry permanently?"))return;const a=o==="contact"?k:B;q(a,b(a).filter(s=>s.id!==i)),L(o),d("Enquiry deleted.")}});document.getElementById("enq-modal-form")?.addEventListener("submit",e=>{e.preventDefault();const t=document.getElementById("enq-type").value,n=document.getElementById("enq-id").value,o=t==="contact"?k:B,i=b(o),a={id:n||`${t==="contact"?"RKMI":"CONS"}-${Date.now().toString().slice(-6)}`,timestamp:new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),name:document.getElementById("enq-name").value.trim(),phone:document.getElementById("enq-phone").value.trim(),email:document.getElementById("enq-email").value.trim(),status:document.getElementById("enq-status").value};t==="contact"?(a.topic=document.getElementById("enq-topic").value.trim(),a.company=document.getElementById("enq-extra").value.trim(),a.message=document.getElementById("enq-message").value.trim()):(a.track=document.getElementById("enq-topic").value.trim(),a.country=document.getElementById("enq-extra").value.trim(),a.notes=document.getElementById("enq-message").value.trim());const s=i.findIndex(l=>l.id===a.id);s>=0?(a.timestamp=i[s].timestamp||a.timestamp,i[s]=a):i.unshift(a),q(o,i),L(t),document.getElementById("enq-crud-modal")?.classList.add("hidden"),d("Enquiry saved.")});L("contact");L("consult");function Ie(){const e=document.querySelectorAll(".blog-row-check:checked").length,t=document.getElementById("blogs-selected-count");t&&(t.textContent=String(e))}document.getElementById("select-all-blogs")?.addEventListener("change",e=>{const t=e.target.checked;document.querySelectorAll(".blog-row-check").forEach(n=>{n.checked=t}),Ie()});document.addEventListener("change",e=>{if(e.target?.classList.contains("blog-row-check")){const t=document.querySelectorAll(".blog-row-check").length,n=document.querySelectorAll(".blog-row-check:checked").length,o=document.getElementById("select-all-blogs");o&&(o.checked=t>0&&n===t),Ie()}});document.getElementById("bulk-delete-blogs-btn")?.addEventListener("click",async()=>{const e=Array.from(document.querySelectorAll(".blog-row-check:checked")).map(t=>t.dataset.slug||"").filter(Boolean);if(e.length===0){d("Select at least one blog post first.",!0);return}if(confirm(`Delete ${e.length} selected blog post(s)?`))try{const t=JSON.parse(localStorage.getItem("rkmidigi_deleted_posts")||"[]");e.forEach(i=>{t.includes(i)||t.push(i)}),localStorage.setItem("rkmidigi_deleted_posts",JSON.stringify(t));const n=JSON.parse(localStorage.getItem("rkmidigi_custom_posts")||"[]");localStorage.setItem("rkmidigi_custom_posts",JSON.stringify(n.filter(i=>!e.includes(i.slug))));try{const i=new BroadcastChannel("rkmidigi_blog_channel");i.postMessage({type:"bulk_delete",slugs:e}),i.close()}catch{}const o=document.getElementById("select-all-blogs");o&&(o.checked=!1),await re(),Ie(),d(`Deleted ${e.length} blog post(s).`)}catch(t){d(t.message||"Bulk delete failed",!0)}});
