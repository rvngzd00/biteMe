import {chromium} from 'playwright'
const b=await chromium.launch()
for (const [width,height] of [[1440,900],[390,844]]){
 const p=await b.newPage({viewport:{width,height}})
 await p.goto('http://127.0.0.1:5175/'+(process.argv[3]||''))
 await p.waitForTimeout(1000)
 const shot=async n=>p.screenshot({path:'reports/screenshots/'+process.argv[2]+width+n+'.jpg',quality:90})
 await shot('')
 if(process.argv[2]!=='before'){await p.locator('.reveal').click();await p.waitForTimeout(1100);await shot('-open')}
}
await b.close()
