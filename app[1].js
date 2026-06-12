
const c=document.getElementById('particles');
if(c){const x=c.getContext('2d');function r(){c.width=innerWidth;c.height=innerHeight;x.clearRect(0,0,c.width,c.height);for(let i=0;i<60;i++){x.fillStyle='cyan';x.fillRect(Math.random()*c.width,Math.random()*c.height,2,2)}};addEventListener('resize',r);r();}
