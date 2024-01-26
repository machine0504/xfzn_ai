import Vue from 'vue';
import store from '@/store/index.js';
const _this = Vue.prototype;

const hasInit = {};
/**
 * 微信JsSdk初始化
 * @author 王小天
 */
const wxInit = (url)=>{
	if(hasInit[`${_this.$util.sha1(url)}`]){
		console.log('微信已初始化')
		console.log(hasInit)
	}else{
		if(store.getters['moduleLogin/getJsapiTicket']){
			console.log('微信初始化...')
			let signatureObj = {
				jsapi_ticket:store.getters['moduleLogin/getJsapiTicket'],
				noncestr:_this.$util.uuid(),
				timestamp:parseInt(new Date().getTime()/1000),
				url:url
			}
			let signatureStr = `jsapi_ticket=${signatureObj.jsapi_ticket}&noncestr=${signatureObj.noncestr}&timestamp=${signatureObj.timestamp}&url=${signatureObj.url}`;
			let configObj = {
				debug: false,
				appId: 'wxc32639f2557072d1',
				timestamp:signatureObj.timestamp,
				nonceStr: signatureObj.noncestr,
				signature: _this.$util.sha1(signatureStr),
				jsApiList: ['scanQRCode','chooseWXPay','chooseImage','previewImage','updateAppMessageShareData']
			}
			window.fww_wx.config(configObj);
			hasInit[`${_this.$util.sha1(url)}`] = true;
			window.fww_wx.error(()=>{
				delete hasInit[`${_this.$util.sha1(url)}`];
			})
			
		}else{
			console.error('初始化失败!未获取到jsapi_ticket');
		}
	}
}
export default {
	wxInit,
}