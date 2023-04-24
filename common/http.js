// import store from '@/store/index.js'
const baseUrl = 'https://www.fangwinwin.com.cn/fww-ui';
function requestFn(method,url,data,config){
	return new Promise((resolve,reject)=>{
		uni.showLoading({
			title: '加载中'
		});
		uni.request({
			url: (url.indexOf('http')==0)?url:(baseUrl+url),
			method:method,
			data: data?data:{},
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
						console.log(5652,config)
						uni.showModal({
							title:'提示',
							content:res.data.msg,
							showCancel:false,
							success: (response) => {
								if(response.confirm){
									if(config.handerEvent&&config.handerEvent=='wxbind'){
										uni.navigateTo({
											url:'/uni_modules/uni-id-pages/pages/userinfo/wxbind/wxbind?openid='+config.handerData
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
				uni.showToast({
					title:err,
					icon:'error',
					duration:3000
				})
			},
			complete: e => {}
		});
	})
}
export default {
	/**
	 * post请求
	 * @author 王小天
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
		// return new Promise((resolve,reject)=>{
		// 	uni.request({
		// 		url: (url.indexOf('http')==0)?url:(baseUrl+url),
		// 		method:'POST',
		// 		data: data?data:{},
		// 		...config,
		// 		success: res => {
		// 			if(res.data.type=='success'){
		// 				resolve(res.data.data?res.data.data:res);
		// 			}else{
		// 				reject(res.data.msg);
		// 			}
		// 		},
		// 		fail: err => {
		// 			reject(err);
		// 		},
		// 		complete: e => {}
		// 	});
		// })
	},
	put:(url,data={},config={})=>{
		return new Promise((resolve,reject)=>{
			requestFn('PUT',url,data,config).then(res=>{
				resolve(res)
			})
		})
		// return new Promise((resolve,reject)=>{
		// 	uni.request({
		// 		url: (url.indexOf('http')==0)?url:(baseUrl+url),
		// 		method:'PUT',
		// 		data: data?data:{},
		// 		...config,
		// 		success: res => {
		// 			if(res.data.type=='success'){
		// 				resolve(res.data.data?res.data.data:res);
		// 			}else{
		// 				reject(res.data.msg);
		// 			}
		// 		},
		// 		fail: err => {
		// 			reject(err);
		// 		},
		// 		complete: e => {}
		// 	});
		// })
	},
	/**
	 * get请求
	 * @author 王小天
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
		// return new Promise((resolve,reject)=>{
		// 	uni.request({
		// 		url: (url.indexOf('http')==0)?url:(baseUrl+url),
		// 		method:'GET',
		// 		data: data?data:{},
		// 		...config,
		// 		success: res => {
		// 			if(res.data.type=='success'){
		// 				resolve(res.data.data?res.data.data:res);
		// 			}else{
		// 				reject(res.data.msg);
		// 			}
		// 		},
		// 		fail: err => {
		// 			reject(err);
		// 		},
		// 		complete: e => {}
		// 	});
		// })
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
		//超时 10分钟
		e.timeout = 600000;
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