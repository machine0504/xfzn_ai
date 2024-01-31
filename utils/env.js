import Vue from 'vue';
const _this = Vue.prototype;

/**
 * 环境
 * @author 王小天
 */
const ENV = {
	appVersion:'1.0.6',
	is_APP:false,
	is_Ios:false,
	is_Android:false,
	is_Pc:false,
	is_Mobile:false,
	is_H5:false,
	is_Wx:false,
	is_Wxmp:false,
	safeTop:0,
	safeBottom:0,
	safeHeight:0,
	envVersion:'',
}
const initEnv = ()=>{
	// #ifdef APP-PLUS
	ENV.is_APP = true;
	// #endif
	// #ifdef MP-WEIXIN
	ENV.is_Wxmp = true;
	ENV.envVersion = uni.getAccountInfoSync().miniProgram.envVersion;
	// #endif
	// #ifdef H5
	ENV.is_H5 = true;
	// #endif
	if(uni.getSystemInfoSync().platform==='android'){
		ENV.is_Android = true;
	}
	if(uni.getSystemInfoSync().platform==='ios'){
		ENV.is_Ios = true;
	}
	if(uni.getSystemInfoSync().deviceType==='phone'){
		ENV.is_Mobile = true;
	}
	if(uni.getSystemInfoSync().deviceType==='pc'){
		ENV.is_Pc = true;
	}
	ENV.safeTop = uni.getWindowInfo().safeAreaInsets.top;
	ENV.safeBottom = uni.getWindowInfo().safeAreaInsets.bottom;
	ENV.safeHeight = uni.getWindowInfo().safeArea.height;
	
	console.log(ENV,uni.getWindowInfo())
}
export default {
	initEnv,
	ENV
}