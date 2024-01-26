import Vue from 'vue';
const _this = Vue.prototype;

/**
 * 二维码扫描
 * @author 王小天
 */
const scan = ()=>{
	return new Promise((resolve,reject)=>{
		window.fww_wx.scanQRCode({
		  needResult: 1, 
		  scanType: ["qrCode","barCode"],
		  success: res=> {
		    resolve(res)
		  }
		});
	})
}
export default {
	scan
}