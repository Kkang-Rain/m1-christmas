# 专属m1 · Merry Christmas

[打开圣诞树](https://kkang-rain.github.io/m1-christmas/)

放大任意一张照片，读一封只写了一句话的小情书。

用手机浏览器打开网址，允许前置摄像头权限。画面检测由本机完成，无需上传摄像头影像。未授权时可继续滑动或点按。

| 单手操作 | 效果 |
|---|---|
| 张开手掌，短暂停留 | 展开相册 |
| 伸出食指 | 移动光标，金框指示选中的照片 |
| 拇指与食指捏合 | 放大已选照片，松开后再次捏合可关闭 |
| 伸出食指和中指，比 V 左右移动 | 旋转 |
| 握拳，短暂停留 | 回到圣诞树 |

照片为个人内容，请勿转载。手势识别使用 MediaPipe Tasks Vision 及 Hand Landmarker 模型，字体使用 Great Vibes。相关许可见 [MediaPipe](mediapipe-license.txt) 和 [字体许可](font-license.txt)。

网络慢时可向右挥手展开、向左挥手收拢，完整识别就绪后会自动恢复上面的手势。

移动版采用 MediaPipe Lite 手掌检测和手部关键点模型，补充输入输出元数据及标签后分段压缩。支持 SIMD 及兼容版本的 WebAssembly。
