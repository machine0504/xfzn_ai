import Vue from 'vue';
import store from '@/store/index.js';


const _this = Vue.prototype;
//请求加密
// import JSEncrypt from 'jsencrypt';
// const encryptData=(data, publicKey='MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDLMA6e6aTFt6aMjiJXnzJAtmx/I83cCjt/I/h9sH0YFaMK5JDc8QfrK4xf2y/ti0P1Un4DkQhPr2gKmENj815oA6cGZvRRYWGslzCRqyr2t+sop3GsA6MVts72d6S6+cE4qYLYHhLCNcOuUsEZQchOBvzzgNAV5Hae4zCZ3fGfMwIDAQAB')=>{			
// 	  const encrypt = new JSEncrypt();
// 	  encrypt.setPublicKey(publicKey);
// 	  if(typeof data =='object'){
// 		  console.log(123,data)
// 		  let jsonStr=JSON.stringify(data)
// 		  const encryptedData = encrypt.encrypt(jsonStr);
// 		  return encryptedData;
// 	  }else{
// 		  return data
// 	  }
// }
function requestFn(method,url,data,config){
	return new Promise((resolve,reject)=>{
		if(!config.noLoad){
			uni.showLoading({
				title: store.getters['moduleLogin/getToken']?'加载中':'登录中'
			});
		}
		// #ifdef MP-WEIXIN
			const accountInfo = uni.getAccountInfoSync();
			var baseUrl='https://www.fangwinwin.com.cn:30999/iinew-ui'
			console.log(5232,_this.$com.xcxName(),accountInfo)
			if(_this.$com.xcxName()=='幸福智能'){
				baseUrl='https://www.fangwinwin.com.cn:30999/iinew-ui'
			}else if(_this.$com.xcxName()=='胡撸萌宠'){
				baseUrl='https://www.fangwinwin.com.cn:30999/hlmc-ui'
			}		
			if(accountInfo.miniProgram.envVersion != 'release'){
				//小程序正式版
				if(_this.$com.xcxName()=='幸福智能'){
					baseUrl='https://www.fangwinwin.com.cn/iinew-ui'
				}else if(_this.$com.xcxName()=='胡撸萌宠'){
					baseUrl='https://www.fangwinwin.com.cn/hlmc-ui'
				}
			}
		// #endif
		// #ifdef H5|APP
			var baseUrl='https://www.fangwinwin.com.cn/iinew-ui'
		// #endif
		uni.request({
			url: (url.indexOf('http')==0)?url:(baseUrl+url),
			method:method,
			// data: data?method=='GET'||config.noencry?data:{
			// 	encBody:encryptData(data)
			// }:{},
			data:data?data:{},
			timeout:config.notime?config.notime:60000,// 设置超时时间为60秒
			...config,
			success: res => {
				if(res.data.type=='success'){
					if(!config.noLoad){
						uni.hideLoading();
					}
					resolve(res.data.data?res.data.data:res);
				}else if(config.noHandle){
					if(!config.noLoad){
						uni.hideLoading();
					}
					reject()
				}else if(res.statusCode == 401){
					if(!config.noLoad){
						uni.hideLoading();
					}
						uni.login({
						  onlyAuthorize:true,
						  provider: 'weixin', //使用微信登录
						  success: async(loginRes)=>{
								if(loginRes.errMsg==='login:ok'&&loginRes.code){
									//openid存在则不调用接口
									await _this.$http.post('/zt/gr/getOpenidByJscode',{code:loginRes.code}).then(async res=>{
										_this.$store.commit('moduleLogin/setOpenid',res.openid);
										_this.$store.commit('moduleLogin/setToken','')
										await _this.$com.wxLogin();
									})	
								}
						  },
							fail:async()=>{
								await _this.$com.hideLoading();
							}
						});
					reject()
				}else{
					if(!config.noLoad){
						uni.hideLoading();
					}
					if(res.data.msg){
						uni.showModal({
							title:'温馨提示',
							confirmText:'我知道啦',
							confirmColor:'#4baffe',
							content:res.data.msg,
							showCancel:false,
							success: (response) => {
								if(response.confirm){
									// if(config.handerEvent&&config.handerEvent=='wxbind'){
									// 	uni.navigateTo({
									// 		url:'/uni_modules/uni-id-pages/pages/userinfo/wxbind/wxbind?openid='+config.handerData+'&invitationCode='+config.handerCode
									// 	})
									// }
								}
							}
						})
						reject()
					}else if(res.data.content){
						uni.showModal({
							title:'温馨提示',
							confirmText:'我知道啦',
							confirmColor:'#4baffe',
							content:res.data.content,
							showCancel:false,
							success: () => {}
						})
						reject()
					}else if(res.data.message){
						uni.showModal({
							title:'温馨提示',
							confirmText:'我知道啦',
							confirmColor:'#4baffe',
							content:res.data.message,
							showCancel:false,
							success: () => {}
						})
						reject()
					}else{
						uni.showModal({
							title:'温馨提示',
							confirmText:'我知道啦',
							confirmColor:'#4baffe',
							content:JSON.stringify(res.data),
							showCancel:false,
							success: () => {}
						})
						reject()
					}
				}
			},
			fail: err => {
				if(!config.noLoad){
					uni.hideLoading();
				}
				if(config.noHandle){
					reject()
				}else{
					if(err.errMsg.includes('timeout')){
						  uni.showModal({
							title:'提示',
							content:`${url}接口请求超时,请检查网络或稍后重试`,
							showCancel:false,
							success: () => {}
						  });
					}else{
						uni.showToast({
							title:err,
							icon:'error',
							duration:1500
						})
					}
					reject()
				}
			},
			complete: e => {}
		});
	})
}
export default {
	/**
	 * post/put/delete请求
	 * @author 缪代旭
	 * @param {String} url 请求的path 以http开头不添加baseUrl
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	post:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('POST',url,data,config).then(res=>{
				resolve(res)
			}).catch(err=>{
				reject(err)
			})
		})
	},
	put:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('PUT',url,data,config).then(res=>{
				resolve(res)
			}).catch(err=>{
				reject(err)
			})
		})
	},
	delete:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('DELETE',url,data,config).then(res=>{
				resolve(res)
			}).catch(err=>{
				reject(err)
			})
		})
	},
	/**
	 * get请求
	 * @author 缪代旭
	 * @param {String} url 请求的path 以http开头不添加baseUrl
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	get:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('GET',url,data,config).then(res=>{
				resolve(res)
			}).catch(err=>{
				reject(err)
			})
		})
	},
	all:(requestArr,config)=>{
		let resolveArr = [];
		let rejectArr = [];
		let requestLen = requestArr.length;
		let okCount = 0;
		let failCount = 0;
		return new Promise((resolve,reject)=>{
			requestArr.forEach((val,index)=>{
				val().then(res=>{
					resolveArr[index] = res;
					okCount++;
					if(okCount==requestLen){
						resolve(resolveArr);
					}
				}).catch(err=>{
					rejectArr[index] = err;
					failCount++;
					if(okCount+failCount==requestLen){
						reject(resolveArr);
					}
				});
			})
		})
	}
}

uni.addInterceptor('request',{
	invoke(e){//拦截前触发
		//请求头
		e.header = {
			AITTUSERTOKEN:store.getters['moduleLogin/getToken'],
			// #ifdef H5
				bitfrom:'PC',
			// #endif
			// #ifdef APP
				bitfrom:'Mobile',
			// #endif
			// #ifdef MP
				bitfrom:'dsf',
			// #endif
			...e.header
		}
		//超时 10分钟
		e.timeout =e.notime? e.notime:60000;
		return e;
	},
	returnValue(e){//方法调用后触发，处理返回值
		return e;
	},
	success(e){//成功回调拦截
		return e;
	},
	fail(e){//失败回调拦截
		return e;
	},
	complete(e){//完成回调拦截
		return e;
	}
})