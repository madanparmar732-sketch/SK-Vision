// Classic worker so the MediaPipe WASM loader can use importScripts.
let model;
async function boot(){
  const {FilesetResolver,HandLandmarker}=await import('./vendor/vision_bundle.mjs');
  const files=await FilesetResolver.forVisionTasks(new URL('./vendor',location.href).href);
  model=await HandLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:new URL('./vendor/hand_landmarker.task',location.href).href,delegate:'CPU'},
    runningMode:'VIDEO',numHands:2,minTrackingConfidence:.55
  });
  postMessage({ready:true});
}
onmessage=({data:{bitmap,time}})=>{
  try{
    const {landmarks,handednesses}=model.detectForVideo(bitmap,time);
    postMessage({landmarks,handednesses,time});
  }catch(e){postMessage({error:String(e)})}
  finally{bitmap.close()}
};
boot().catch(e=>postMessage({error:String(e)}));
