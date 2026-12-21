import json,base64,numpy as np
from pathlib import Path as P
from scipy.fft import dctn
from playwright.sync_api import sync_playwright
import csv,os
D=P(__file__).resolve().parents[1]
names=[i['source'].removeprefix('media/') for i in csv.DictReader(open(D/'src/placements.csv')) if i['source'].endswith('.svg')]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
 p=b.new_page();data=[]
 for n in range(0,len(names),45):
  s=p.evaluate("""async src=>Promise.all(src.map(async u=>{let i=new Image();i.src=u;await i.decode();let c=document.createElement('canvas');c.height=64;c.width=96;let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,96,64);ctx.drawImage(i,0,0,96,64);let d=ctx.getImageData(0,0,96,64).data;return btoa(String.fromCharCode(...d.filter((_,n)=>n%4===1)))}))""",["data:image/svg+xml;base64,"+base64.b64encode((D/'media'/f).read_bytes()).decode() for f in names[n:n+45]])
  data.extend([np.frombuffer(base64.b64decode(i),dtype=np.uint8).reshape(64,96).astype(float) for i in s])
 a=np.array(data);center=a-a.mean((1,2),keepdims=True);c=center.reshape(len(a),-1);c/=np.maximum(1,np.linalg.norm(c,axis=1)[:,None]);m=c@c.T
 ids=np.array(np.where(np.tril(m,-1)>.95)).T
 print('very similar',len(ids),'flat',[f for f,arr in zip(names,a) if arr.std()<1])
 for i,j in sorted(ids,key=lambda x:-m[tuple(x)])[:30]:print(round(m[i,j],4),names[i][:44],names[j][:44])

 if len(ids) or any(arr.std()<1 for arr in a):raise SystemExit(1)
