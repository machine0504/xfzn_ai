import JSEncrypt from 'jsencrypt';
const encryptData=(data, publicKey='MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDLMA6e6aTFt6aMjiJXnzJAtmx/I83cCjt/I/h9sH0YFaMK5JDc8QfrK4xf2y/ti0P1Un4DkQhPr2gKmENj815oA6cGZvRRYWGslzCRqyr2t+sop3GsA6MVts72d6S6+cE4qYLYHhLCNcOuUsEZQchOBvzzgNAV5Hae4zCZ3fGfMwIDAQAB')=>{			
	  const encrypt = new JSEncrypt();
	  encrypt.setPublicKey(publicKey);
	  if(typeof data =='object'){
		  console.log(123,data)
		  let jsonStr=JSON.stringify(data)
		  const encryptedData = encrypt.encrypt(jsonStr);
		  return encryptedData;
	  }else{
		  return data
	  }
}
function requestFn(method,url,data,config){
	return new Promise((resolve,reject)=>{
		const accountInfo = uni.getAccountInfoSync();
		var baseUrl='https://www.fangwinwin.com.cn:30999/fww-ui'
		if(accountInfo.miniProgram.envVersion=='release'){
			//小程序正式版
			baseUrl = 'https://www.fangwinwin.com.cn/fww-ui';
		}
		uni.showLoading({
			title: '加载中'
		});
		uni.request({
			url: (url.indexOf('http')==0)?url:(baseUrl+url),
			method:method,
			// data: data?method=='GET'||config.noencry?data:{
			// 	encBody:encryptData(data)
			// }:{},
			data:data?data:{},
			timeout:config.notime?60000:6000,// 设置超时时间为6秒
			...config,
			success: res => {
				uni.hideLoading();
				if(res.data.type=='success'){
					resolve(res.data.data?res.data.data:res);
				}else if(res.data.code == 401){
					uni.showModal({
						title:'提示',
						content:'未登录或登录已过期!',
						showCancel:false,
						success: (e) => {
							if(e.confirm){
								uni.clearStorageSync()
								uni.redirectTo({
									url:'/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
								})
							}
						}
					})
				}
				else{
					if(res.data.msg){
						uni.showModal({
							title:'提示',
							content:res.data.msg,
							showCancel:false,
							success: (response) => {
								if(response.confirm){
									if(config.handerEvent&&config.handerEvent=='wxbind'){
										uni.navigateTo({
											url:'/uni_modules/uni-id-pages/pages/userinfo/wxbind/wxbind?openid='+config.handerData+'&invitationCode='+config.handerCode
										})
									}
								}
							}
						})
					}else if(res.data.content){
						uni.showModal({
							title:'提示',
							content:res.data.content,
							showCancel:false,
							success: () => {}
						})
					}else if(res.data.message){
						uni.showModal({
							title:'提示',
							content:res.data.message,
							showCancel:false,
							success: () => {}
						})
					}else{
						uni.showModal({
							title:'提示',
							content:JSON.stringify(res.data),
							showCancel:false,
							success: () => {}
						})
					}
				}
			},
			fail: err => {
				uni.hideLoading();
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
			},
			complete: e => {}
		});
	})
}
export default {
	/**
	 * post/put/delete请求
	 * @author 
	 * @param {String} url 请求的path 以http开头不添加baseUrl
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	post:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('POST',url,data,config).then(res=>{
				resolve(res)
			})
		})
	},
	put:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('PUT',url,data,config).then(res=>{
				resolve(res)
			})
		})
	},
	delete:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('DELETE',url,data,config).then(res=>{
				resolve(res)
			})
		})
	},
	/**
	 * get请求
	 * @author 
	 * @param {String} url 请求的path 以http开头不添加baseUrl
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	get:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('GET',url,data,config).then(res=>{
				resolve(res)
			})
		})
	},
	all:(requestArr,config)=>{
		console.log('all')
	}
}

uni.addInterceptor('request',{
	invoke(e){//拦截前触发
		//请求头
		e.header = {
			AITTUSERTOKEN:uni.getStorageSync('uni-id-pages-userInfo')?uni.getStorageSync('uni-id-pages-userInfo').token:'',
			...e.header
		}
		//超时 6秒
		e.timeout =e.notime? 60000:6000;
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