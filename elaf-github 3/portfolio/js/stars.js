// Twinkling star background drawn on a canvas.
(function(){var c=document.getElementById("stars"),x=c.getContext("2d"),S=[],W,H,col,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function init(){var r=window.devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);col=getComputedStyle(document.documentElement).getPropertyValue("--text").trim()||"#fff";var n=Math.round(W*H/8000);S=[];for(var i=0;i<n;i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.4,a:Math.random()*.55+.3,s:Math.random()*1.6+.4,p:Math.random()*6.28})}
function draw(t){x.clearRect(0,0,W,H);x.fillStyle=col;for(var i=0;i<S.length;i++){var s=S[i];x.globalAlpha=rm?s.a*.7:s.a*(.5+.5*Math.sin(t/1000*s.s+s.p));x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}if(!rm)requestAnimationFrame(draw)}
init();draw(0);window.addEventListener("resize",function(){init();if(rm)draw(0)})})();
