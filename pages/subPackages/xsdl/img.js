// 引入 canvg 库
import canvg from 'canvg';
 
function svgToPng(svgBase64, callback) {
  // 创建canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
 
  // 等比例设置canvas大小
  const svg = atob(svgBase64.split(',')[1]);
  const parser = new DOMParser();
  const svgEl = parser.parseFromString(svg, 'image/svg+xml');
  const viewBox = svgEl.documentElement.getAttribute('viewBox').split(' ');
  const width = parseFloat(viewBox[2]);
  const height = parseFloat(viewBox[3]);
  canvas.width = width;
  canvas.height = height;
 
  // 使用canvg渲染SVG到canvas
  canvg(canvas, svg, {
    ignoreMouse: true,
    ignoreAnimation: true,
    offsetX: 0,
    offsetY: 0,
    scaleWidth: width,
    scaleHeight: height,
    renderCallback: () => {
      // 使用uni.canvasToTempFilePath转换为文件路径
      uni.canvasToTempFilePath({
        canvasId: canvas.id,
        success: (res) => {
          // 转换为PNG的base64
          const pngBase64 = res.tempFilePath;
          callback(pngBase64);
        },
        fail: (err) => {
          console.error(err);
          callback(null);
        }
      }, canvas);
    }
  });
}
export{
	 svgToPng
 }
