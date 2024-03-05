


	 const unloadlistfn = (filetype,fileMaxLength,url,that,fzxh,ywbh)=>{
		 console.log(filetype)
		if(filetype=='img'){
			uni.chooseImage({
				sourceType: ['album', 'camera'],//从相册、相机
				count:fileMaxLength,
				success: (chooseImageRes) => {
				   console.log(chooseImageRes)
				   let filList = chooseImageRes.tempFilePaths
				   let fileListBase64 = []
				   filList.forEach(item=>{
					   uni.getFileSystemManager().readFile({
							filePath:item,
							encoding: 'base64',
							success: (base64Res) => {
								fileListBase64.push(base64Res.data)
								if(filList.length == fileListBase64.length){
									base64Http(fileListBase64,url,that,fzxh,ywbh)
								}
							},
							fail: (err) => {
								uni.showToast({
									title: '转换Base64失败',
									icon: 'none',
									duration: 3000
								})
							},
					   })
				   })
				   
					
			
				}
			});
		}
		if(filetype=='video'){
			
		}
		if(filetype=='sound'){
			console.log('333333')
			uni.chooseVideo({
			  sourceType: ['album', 'camera'],
			  compressed: true,
			  maxDuration: 60,
			  camera: 'back',
			  success: function(res) {
			    
			  }
			});
			
		}
	}
const base64Http = (filelist,url,that,fzxh,ywbh)=>{
	
	let obj = {classification:fzxh+'', ywbh:ywbh,files:filelist}
	console.log(obj)
	// #ifdef MP-WEIXIN
		const accountInfo = uni.getAccountInfoSync();
		var baseUrl='https://u113409-8015-ff46004b.westx.seetacloud.com:8443'
		// var baseUrl='https://3415001g53.goho.co/iinew-ui'
		//var baseUrl='http://192.168.1.2:8081/iinew-ui'
		if(accountInfo.miniProgram.envVersion=='release'){
			//小程序正式版
			baseUrl = 'https://u113409-ac76-d25f80c2.westx.seetacloud.com:8443';
		}
	// #endif
	let config={}
	uni.request({
		url:(baseUrl+url),
		method:'post',
		data:obj,
		// 设置超时时间为60秒
		success: res => {
			if(res.data.type=='success'){
				if(!config.noLoad){
					uni.hideLoading();
				}
				
			}else if(config.noHandle){
				if(!config.noLoad){
					uni.hideLoading();
				}
				reject()
			}else if(res.data.code == 401){
				if(!config.noLoad){
					uni.hideLoading();
				}
				uni.showModal({
					title:'提示',
					content:'登录已过期!',
					showCancel:false,
					confirmText:'刷新登录',
					success: (e) => {
						if(e.confirm){
							//自动调取openid登录 存token
							store.commit('moduleLogin/setToken','')
							_this.$com.wxLogin(null,false);
						}
					}
				})
				reject()
			}else{
				if(!config.noLoad){
					uni.hideLoading();
				}
				if(res.data.msg){
					uni.showModal({
						title:'提示',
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
						title:'提示',
						content:res.data.content,
						showCancel:false,
						success: () => {}
					})
					reject()
				}else if(res.data.message){
					uni.showModal({
						title:'提示',
						content:res.data.message,
						showCancel:false,
						success: () => {}
					})
					reject()
				}else{
					uni.showModal({
						title:'提示',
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
		
	})
}
const httpQuest = (method,url,data,config)=>{
	return new Promise((resolve,reject)=>{
		if(!config.noLoad){
			uni.showLoading({
				title: '加载中'
			});
		}
		// #ifdef MP-WEIXIN
			const accountInfo = uni.getAccountInfoSync();
			var baseUrl='https://u113409-8015-ff46004b.westx.seetacloud.com:8443/'
			// var baseUrl='https://3415001g53.goho.co/iinew-ui'
			//var baseUrl='http://192.168.1.2:8081/iinew-ui'
			if(accountInfo.miniProgram.envVersion=='release'){
				//小程序正式版
				baseUrl = 'https://u113409-ac76-d25f80c2.westx.seetacloud.com:8443/';
			}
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
				}else if(res.data.code == 401){
					if(!config.noLoad){
						uni.hideLoading();
					}
					uni.showModal({
						title:'提示',
						content:'登录已过期!',
						showCancel:false,
						confirmText:'刷新登录',
						success: (e) => {
							if(e.confirm){
								//自动调取openid登录 存token
								store.commit('moduleLogin/setToken','')
								_this.$com.wxLogin(null,false);
							}
						}
					})
					reject()
				}else{
					if(!config.noLoad){
						uni.hideLoading();
					}
					if(res.data.msg){
						uni.showModal({
							title:'提示',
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
							title:'提示',
							content:res.data.content,
							showCancel:false,
							success: () => {}
						})
						reject()
					}else if(res.data.message){
						uni.showModal({
							title:'提示',
							content:res.data.message,
							showCancel:false,
							success: () => {}
						})
						reject()
					}else{
						uni.showModal({
							title:'提示',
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

export default unloadlistfn