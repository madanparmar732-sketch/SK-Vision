// Classic worker so the MediaPipe WASM loader can use importScripts.
let model;
const config=new URLSearchParams(location.search);
const engine=config.get('gpu')==='1'?'GPU':'CPU';
async function boot(){
  const {FilesetResolver,HandLandmarker}=await import('./vendor/vision_bundle.mjs');
  const files=await FilesetResolver.forVisionTasks(new URL('./vendor',location.href).href);
  model=await HandLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL('./vendor/hand_landmarker.task',location.href).href,delegate:engine},
    runningMode:'VIDEO',numHands:config.get('hands')==='2'?2:1,minTrackingConfidence:.55
  });
  postMessage({ready:true,engine});
}
let surface,ctx;
onmessage=({data:{bitmap,frame,time,width,height}})=>{
  if(frame){
    try{
      if(!surface||surface.width!==width||surface.height!==height){
        surface=new OffscreenCanvas(width,height);
        ctx=surface.getContext('2d',{alpha:false});
      }
      ctx.drawImage(frame,0,0,width,height);
      bitmap=surface.transferToImageBitmap();
    }catch{postMessage({retryBitmap:true});return}
    finally{frame.close()}
  }
  try{
    const {landmarks,handednesses}=model.detectForVideo(bitmap,time);
    postMessage({landmarks,handednesses,time});
  }catch(e){postMessage({error:String(e)})}
  finally{bitmap.close()}
};
boot().catch(e=>postMessage({error:String(e)}));
