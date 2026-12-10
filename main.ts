F=require('fs'),d='/input/',i=F.readdirSync(d)[0],o='/output/'+i.slice(0,-2)+'out',s=F.readFileSync(d+i)+''
F.writeFileSync(o,s.replace(/.*\n/,'').replace(/([A-Z])\1*/g,(a,b)=>a.length+b)),F.chmodSync(o,420)
