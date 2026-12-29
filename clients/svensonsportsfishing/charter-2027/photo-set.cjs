// Only published, web-size derivatives are copied. Never bundle originals or account credentials.
const fs=require('node:fs'), path=require('node:path'), {createHash}=require('node:crypto');
const sources={
  "sv-ktn-binoculars.webp": "865a6da4e7fed9f2c13781b0432b4fbdf8d97919e96abcd1e23ebefd92eee7c2",
  "sv-ktn-creek.webp": "cafa27463758c9d7c801a468f734d63187da00ed9325deece1bb60035a176785",
  "sv-ktn-eagle.webp": "15cd2b6a5fe31d5751d52d62daec8cf205fa856449d5137bffa02c93692ef198",
  "sv-ktn-floatplane.webp": "9779307bc896048955146b94b5954e4bc3773c5c9248575f05d5bfa9ff484a3e",
  "sv-ktn-harbor.webp": "996e0478c7d0ed7a379be9d287d13d70b8a950ac2638a36a098e28cf77bcaeb3",
  "sv-ktn-port.webp": "9ab9a1107493165ce160a22184654c76e82e21591fefc5bca05553bd7319af64",
  "sv-ktn-valley.webp": "9ca3836ba87d4ba17eb0fff54bea21f4ef0e74b88a6f8c677efe88a4c0adbd89"
};
const origin=process.env.SVENSON_PHOTO_BASE;
module.exports=async function preparePhotos(out){
  const dir=path.join(out,'assets');
  fs.mkdirSync(dir,{recursive:true});
  await Promise.all(Object.entries(sources).map(async ([name,expected])=>{
    const match=b=>b && createHash('sha256').update(b).digest('hex')===expected;
    const target=path.join(dir,name);
    if(fs.existsSync(target)&&match(fs.readFileSync(target)))return;
    let bytes;
    if(process.env.SVENSON_WEB_PHOTOS){
      bytes=fs.readFileSync(path.join(process.env.SVENSON_WEB_PHOTOS,name));
    }else{
      if(!origin || new URL(origin).protocol!=="https:")throw Error("Set the HTTPS photo base or SVENSON_WEB_PHOTOS");
      for(let i=0;i<3;i++){
        try{
          const response=await fetch(origin+name,{redirect:'error',signal:AbortSignal.timeout(14000)});
          if(!response.ok)throw Error('HTTP '+response.status);
          bytes=Buffer.from(await response.arrayBuffer());
          if(match(bytes))break;
        }catch(err){console.warn('Photo staging',name,err.message)}
        if(i<2)await new Promise(done=>setTimeout(done,1200*(1+i)));
      }
    }
    if(!match(bytes))throw Error('Could not verify '+name+' for the website');
    fs.writeFileSync(target,bytes);
  }));
};
