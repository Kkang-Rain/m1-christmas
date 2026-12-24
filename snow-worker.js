let landmarker
self.onmessage=async({data})=>{
 try{
  if(data.init){
   const {HandLandmarker}=await import('./vision_bundle.js')
   landmarker=await HandLandmarker.createFromOptions(data.files,{baseOptions:{modelAssetBuffer:data.task,delegate:'CPU'},runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.53,minHandPresenceConfidence:.54,minTrackingConfidence:.52})
   self.postMessage({ready:true})
  }else{
   const points=landmarker.detectForVideo(data.frame,data.time).landmarks[0]
   self.postMessage({points})
  }
 }catch(e){self.postMessage({error:String(e)})}finally{data.frame?.close()}
}
