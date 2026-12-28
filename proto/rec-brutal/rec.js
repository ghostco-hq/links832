
(()=>{
 const m=document.querySelector(".mascot"),links=document.querySelector(".links");
 const stage=m.parentElement,rows=[...links.querySelectorAll(".link")],SIZE=64;
 const st=()=>stage.getBoundingClientRect();
 const sizeFor=(row)=>{const soc=document.querySelector(".socials");const f=rows[0];
   const band=f.getBoundingClientRect().top-(soc?soc.getBoundingClientRect().bottom:links.getBoundingClientRect().top);
   return Math.max(36,Math.min(SIZE,Math.round(band-12)));};
 const glyph=(el,fallback)=>{if(!el)return fallback;const r=document.createRange();r.selectNodeContents(el);const b=r.getBoundingClientRect();return b.width?b.left:fallback;};
 const idlePos=(f)=>{const l=links.getBoundingClientRect(),s=st(),soc=document.querySelector(".socials");
   const S=sizeFor();m.style.width=S+"px";m.style.height=S+"px";
   const first=rows[0].getBoundingClientRect();
   const yMax=first.top-s.top-S-6, yMin=soc?soc.getBoundingClientRect().bottom-s.top+6:-1e9;
   return {x:l.left-s.left+l.width*f-S/2,y:yMax>=yMin?yMax:yMin,S};};
 const rowPos=(i,f)=>{const r=rows[i].getBoundingClientRect(),s=st();const p=idlePos(0.5);const S=p.S;
   const ic=rows[i].querySelector(".link__icon"),lab=rows[i].querySelector(".link__label"),sub=rows[i].querySelector(".link__sub");
   const icR=ic?ic.getBoundingClientRect().right:r.left+12;
   const tl=Math.min(glyph(lab,r.right),glyph(sub,r.right));
   const minX=icR-s.left+12, maxX=Math.max(minX,tl-s.left-S-12);
   const x=minX+(maxX-minX)*(f===undefined?0.5:f);
   return {x:x,y:r.top-s.top+Math.max(6,r.height-S-8),S,minX,maxX};};
 const put=(p)=>{m.style.setProperty("--mx",Math.round(p.x)+"px");m.style.setProperty("--my",Math.round(p.y)+"px");};
 const ease=(k)=>k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 window.__rec=(t)=>{
   m.classList.remove("is-hands","is-walk","is-sleep");
   if(t<1200){put(idlePos(0.12));}
   else if(t<2200){const a=idlePos(0.12),b=idlePos(0.88),k=ease((t-1200)/1000);put({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});}
   else if(t<3000){const a=idlePos(0.88),b=rowPos(0,0.1),k=ease((t-2200)/800);put({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});}
   else if(t<4200){m.classList.add("is-walk");const f=(Math.sin((t-3000)/520)+1)/2;put(rowPos(0,f));}
   else if(t<6200){m.classList.add("is-sleep");put(rowPos(0,0.5));}
   else if(t<7000){m.classList.add("is-hands");put(rowPos(0,0.5));}
   else if(t<8200){m.classList.add("is-walk");const f=(Math.sin((t-7000)/520)+1)/2;put(rowPos(0,f));}
   else if(t<9200){const a=rowPos(0,0.5),b=idlePos(0.12),k=ease((t-8200)/1000);put({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});}
   else {put(idlePos(0.12));}
 };
})();
