let model
onmessage=async({data})=>{
 try{
 if(data.init){
 const {HandLandmarker}=await import('./vision_bundle.js')
 const url=name=>new URL('./'+name,self.location.href).href
 model=await HandLandmarker.createFromOptions({wasmLoaderPath:url('vision_wasm_internal.js'),wasmBinaryPath:url('vision_wasm_internal.wasm')},{baseOptions:{modelAssetPath:url('hand.task')},runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.65,minHandPresenceConfidence:.65,minTrackingConfidence:.6})
 postMessage({ready:true})
 }else{
 const points=model.detectForVideo(data.frame,data.time).landmarks[0]
 postMessage({points})
 }
 }catch(e){postMessage({error:String(e)})}finally{data.frame?.close()}
}
