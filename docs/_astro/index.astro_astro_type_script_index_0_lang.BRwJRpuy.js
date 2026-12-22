var e=document.getElementById(`iq-data`),t=document.getElementById(`iq-list`),n=document.getElementById(`iq-empty`),r=document.getElementById(`iq-pagination`),i=document.getElementById(`iq-summary`),a=document.getElementById(`iq-page-indicator`),o=document.getElementById(`iq-search`),s=document.getElementById(`iq-difficulty`),c=document.getElementById(`iq-per-page`),l=document.getElementById(`iq-toggle-all`),u=document.getElementById(`iq-reset`),d=document.getElementById(`questions-top`),f=Array.from(document.querySelectorAll(`.iq-cat-btn`));if(e&&t&&r&&i&&a){let p=JSON.parse(e.textContent||`[]`),m=new URLSearchParams(window.location.search),h=Math.max(1,parseInt(m.get(`page`)||`1`,10)||1),g=[5,10,20].includes(parseInt(m.get(`perPage`)||`10`,10))?parseInt(m.get(`perPage`)||`10`,10):10,_=m.get(`category`)||`all`,v=m.get(`difficulty`)||`all`,y=m.get(`q`)||``,b=!1;o&&(o.value=y),s&&(s.value=v),c&&(c.value=String(g));function x(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function S(e){return x(e).replace(/`([^`]+)`/g,`<code class="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-700 dark:text-indigo-300">$1</code>`)}function C(e){return e===`Beginner`?`border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400`:e===`Advanced`?`border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-400`:`border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400`}function w(){for(let e of f)e.className=e.dataset.category===_?`iq-cat-btn rounded-lg border border-indigo-500 bg-indigo-600 text-white px-3 py-1 text-xs font-medium transition-all cursor-pointer shadow-sm`:`iq-cat-btn rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-white px-3 py-1 text-xs text-slate-600 dark:text-slate-300 transition-all cursor-pointer shadow-sm`}function T(){let e=y.trim().toLowerCase();return p.filter(t=>!(_!==`all`&&t.category!==_||v!==`all`&&t.difficulty!==v||e&&!`${t.question} ${t.answer} ${t.category} ${t.topic||``}`.toLowerCase().includes(e)))}function E(){let e=new URLSearchParams;h>1&&e.set(`page`,String(h)),g!==10&&e.set(`perPage`,String(g)),_!==`all`&&e.set(`category`,_),v!==`all`&&e.set(`difficulty`,v),y.trim()&&e.set(`q`,y.trim());let t=e.toString(),n=t?`${window.location.pathname}?${t}`:window.location.pathname;window.history.replaceState({},``,n)}function D(e,t){if(t<=7)return Array.from({length:t},(e,t)=>t+1);let n=[1];e>3&&n.push(`...`);let r=Math.max(2,e-1),i=Math.min(t-1,e+1);for(let e=r;e<=i;e++)n.push(e);return e<t-2&&n.push(`...`),n.push(t),n}function O(e=!1){let o=T(),s=o.length,c=Math.max(1,Math.ceil(s/g));h>c&&(h=c);let l=(h-1)*g,u=Math.min(l+g,s),f=o.slice(l,u);if(w(),E(),s===0){t.innerHTML=``,n&&n.classList.remove(`hidden`),i.textContent=`Showing 0 questions`,a.textContent=``,r.innerHTML=``;return}if(n&&n.classList.add(`hidden`),i.textContent=`Showing ${l+1}–${u} of ${s} question${s===1?``:`s`}`,a.textContent=`Page ${h} of ${c}`,t.innerHTML=f.map(e=>`
          <details ${b?`open`:``} class="iq-card group rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#131B2A] open:border-indigo-500/50 open:shadow-lg open:shadow-indigo-500/5 transition-all">
            <summary class="list-none cursor-pointer p-5 sm:p-6 flex flex-col gap-3 select-none">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                    Q#${e.id}
                  </span>
                  <span class="rounded-md border px-2 py-0.5 text-xs font-mono font-semibold uppercase tracking-wider ${C(e.difficulty)}">
                    ${x(e.difficulty)}
                  </span>
                  <span class="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    ${x(e.category)}
                  </span>
                </div>
                <time datetime="${x(e.date)}" class="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  ${x(e.date)}
                </time>
              </div>
              <div class="flex items-start justify-between gap-4">
                <h2 class="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  ${S(e.question)}
                </h2>
                <span class="flex-shrink-0 mt-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  <span class="group-open:hidden">Show</span>
                  <span class="hidden group-open:inline">Hide</span>
                  <svg class="h-4 w-4 transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </span>
              </div>
            </summary>
            <div class="border-t border-slate-100 dark:border-slate-800/80 px-5 sm:px-6 py-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div class="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
                Recommended Answer
              </div>
              <p>${S(e.answer)}</p>
            </div>
          </details>
        `).join(``),c<=1)r.innerHTML=``;else{let e=D(h,c),t=`inline-flex items-center justify-center min-w-[2.25rem] h-9 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer`,n=`border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2A] text-slate-700 dark:text-slate-200 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400`,i=`border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed`,a=`<button type="button" data-page="${h-1}" ${h===1?`disabled`:``} class="${t} ${h===1?i:n}">&larr; Prev</button>`,o=`<button type="button" data-page="${h+1}" ${h===c?`disabled`:``} class="${t} ${h===c?i:n}">Next &rarr;</button>`;r.innerHTML=`${a}${e.map(e=>e===`...`?`<span class="px-1.5 text-xs text-slate-400 font-mono">...</span>`:`<button type="button" data-page="${e}" ${e===h?`aria-current="page"`:``} class="${t} ${e===h?`border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-600/20`:n}">${e}</button>`).join(``)}${o}`}e&&d&&d.scrollIntoView({behavior:`smooth`,block:`start`})}r.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-page]`);if(!t||t.disabled)return;let n=parseInt(t.dataset.page||`1`,10);n&&n!==h&&(h=n,O(!0))});for(let e of f)e.addEventListener(`click`,()=>{_=e.dataset.category||`all`,h=1,O(!1)});o?.addEventListener(`input`,()=>{y=o.value,h=1,O(!1)}),s?.addEventListener(`change`,()=>{v=s.value,h=1,O(!1)}),c?.addEventListener(`change`,()=>{g=parseInt(c.value,10)||10,h=1,O(!1)}),l?.addEventListener(`click`,()=>{b=!b,t.querySelectorAll(`details.iq-card`).forEach(e=>e.open=b),l.textContent=b?`Collapse All Answers`:`Expand All Answers`}),u?.addEventListener(`click`,()=>{_=`all`,v=`all`,y=``,h=1,o&&(o.value=``),s&&(s.value=`all`),O(!1)}),O(!1)}