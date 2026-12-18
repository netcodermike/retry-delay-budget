import { readFileSync } from 'node:fs'

function analyze({retries,initialMs,factor,capMs,attemptMs}) {
 if(!Number.isSafeInteger(retries)||retries<0||retries>1000||![initialMs,factor,capMs,attemptMs].every(Number.isFinite)||initialMs<0||factor<1||capMs<0||attemptMs<0) throw Error('Invalid retry bounds')
 const delaysMs=[];let delay=Math.min(initialMs,capMs)
 for(let i=0;i<retries;i++){delaysMs.push(delay);delay=Math.min(capMs,delay*factor)}
 const totalDelayMs=delaysMs.reduce((a,b)=>a+b,0)
 const worstCaseMs=totalDelayMs+(retries+1)*attemptMs
 if(!Number.isFinite(worstCaseMs))throw Error('Budget exceeds numeric range')
 const attemptStartsMs = [0]
 let waiting = 0
 delaysMs.forEach((delay, i) => {
   waiting += delay
   attemptStartsMs.push(waiting + (i + 1) * attemptMs)
 })
 return {attemptStartsMs,delaysMs,totalDelayMs,worstCaseMs,attempts:retries+1}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
