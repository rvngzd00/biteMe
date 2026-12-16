import {chromium,webkit} from 'playwright'
import {writeFileSync} from 'node:fs'
const matrix=[[320,700],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080],[2560,1080]]
const result=[]
for(const engine of [chromium,webkit]){
 const b=await engine.launch()
 const p=await b.newPage({reducedMotion:'reduce'})
 for(const lang of ['lv','en','ru']){
   await p.goto('http://127.0.0.1:4197/?lang='+lang)
   await p.evaluate(()=>document.fonts.ready)
   for(const [width,height] of matrix){
     await p.setViewportSize({width,height})
     const errors=await p.evaluate(async()=>{
       const errors=[]
       const box=s=>document.querySelector(s).getBoundingClientRect()
       const check=(s,err)=>{if(!s)errors.push(err)}
       const intersects=(a,b)=>a.top<b.bottom && a.bottom>b.top && a.left<b.right && a.right>b.left
       const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
       for(let i=0;i<7;i++){
         await frame()
         const id=document.querySelector('.stage').dataset.product
         const panel=box('.panel')
         const food=box('.scene')
         check(document.documentElement.scrollWidth<=innerWidth,'overflow')
         check(food.left>=0 && food.right<=innerWidth && food.top>=box('header').height-1 && food.bottom<=panel.top,id+' sandwich')
         check(!intersects(box('.selection'),box('.explore')),id+' menu')
         check(!intersects(box('.selection'),box('.location')),id+' address')
         check(!intersects(box('.selection'),box('.switcher button:last-child')),id+' next')
         check(!intersects(box('.selection h2'),box('.price')),id+' price')
         document.querySelector('.reveal').click()
         await frame()
         const zoom=box('.scene'), info=box('.ingredients'),close=box('.reveal')
         check(zoom.top>=box('header').height-1 && zoom.left>=0 && zoom.right<=innerWidth,id+' cut zoom')
         check(!intersects(zoom,info),id+' zoom text')
         check(!intersects(info,close),id+' close text')
         check(close.bottom<=panel.top+1,id+' controls')
         document.querySelector('.switcher button:last-child').click()
       }
       return [...new Set(errors)]
     })
     result.push({engine:engine.name(),lang,width,errors})
     if(errors.length)console.log(engine.name(),lang,width,errors)
   }
 }
 await b.close()
}
writeFileSync('reports/bounds.json',JSON.stringify(result,null,2))
if(result.some(r=>r.errors.length))process.exitCode=1
