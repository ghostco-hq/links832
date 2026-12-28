window.__rec=(()=>{
  const m=document.querySelector(".mascot"),links=document.querySelector(".links");
  if(!m||!links) return ()=> "no";
  const stage=m.parentElement,rows=[...links.querySelectorAll(".link")],SIZE=64;
  const st=()=>stage.getBoundingClientRect();
  const idlePos=(f)=>{const l=links.getBoundingClientRect(),s=st(),first=rows[0].getBoundingClientRect(),soc=document.querySelector(".socials");
    const floor=soc?soc.getBoundingClientRect().bottom+6:l.top;
    return {x:l.left-s.left+l.width*f-SIZE/2,y:Math.max(first.top,floor)-s.top-SIZE-4};};
  const rowPos=(i)=>{const r=rows[i].getBoundingClientRect(),s=st();return {x:r.left-s.left+r.width/2-SIZE/2,y:r.top-s.top-SIZE-4};};
  const bob=(p,t)=>({x:p.x,y:p.y+Math.sin(t/540)*3});
  const ease=t=>1-Math.pow(1-t,3);
  const put=(p)=>{m.style.setProperty("--mx",Math.round(p.x)+"px");m.style.setProperty("--my",Math.round(p.y)+"px");};
  m.style.transition="none";
  m.querySelector(".mascot__bob").style.animation="none";
  return (t)=>{
    let a,b,k;
    if(t<1600){put(bob(idlePos(0.12+0.76*(t/1600)),t));m.classList.remove("is-hands");}
    else if(t<2300){a=bob(idlePos(0.88),t);b=rowPos(2);k=ease((t-1600)/700);put({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});m.classList.remove("is-hands");}
    else if(t<4200){put(rowPos(2));m.classList.add("is-hands");}
    else if(t<4900){a=rowPos(2);b=idlePos(0.12);k=ease((t-4200)/700);put({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});m.classList.add("is-hands");}
    else {put(bob(idlePos(0.12),t));m.classList.remove("is-hands");}
    return "ok";
  };
})();