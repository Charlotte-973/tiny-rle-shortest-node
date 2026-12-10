a=require('fs'),u='/input/',o='/output/'
i=a.readdirSync(u)[0]
a.mkdirSync(o,{recursive:!0})
a.writeFileSync(o+i.slice(0,-2)+'out',(''+a.readFileSync(u+i)).replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
