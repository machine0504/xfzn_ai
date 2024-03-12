export default{
	changeFile : (filetype,urlstr,tourl)=>{
		return new Promise(res=>{
			if(filetype=='img'){
				let filList = []
				uni.chooseImage({
					sourceType: ['album', 'camera'],//从相册、相机
					count:9,
					success: (chooseImageRes) => {
					    chooseImageRes.tempFilePaths.forEach(file=>{
						let extensionMatch = file.match(/(\.[^.]+)$/); 
						   filList.push({
							   filecontent:file,
							   filetype: extensionMatch ? extensionMatch[0].slice(1) : ''
						   })
					    })
					    
						let base64List = []
						filList.forEach(item=>{
							uni.getFileSystemManager().readFile({
								filePath:item.filecontent,
								encoding: 'base64',
								success: (base64Res) => {
									base64List.push({
										filecontent:base64Res.data,
										filetype:item.filetype
									})
									if(filList.length == base64List.length){
										res(base64List)
									}
								}
							})
						})
						
					}
				});
			}
			if(filetype=='sound'){
				uni.navigateTo({url:'/pages/subPackages/myModel/soundView?'+urlstr+'&tourl='+tourl})
			}
		})
	},
	
	httpUpFile : (method,url,data,config)=>{
		return new Promise((resolve,reject)=>{
			if(config&&!config.noLoad){
				uni.showLoading({
					title: '加载中'
				});
			}
		    // #ifdef MP-WEIXIN
		    	const accountInfo = uni.getAccountInfoSync();
		    	//var baseUrl='https://u113409-b670-67c3285d.westx.seetacloud.com:8443'
		    	 //var baseUrl='https://www.fangwinwin.com.cn:30999/aii'
		    	var baseUrl='https://www.fangwinwin.com.cn:30999/aii'
		    	if(accountInfo.miniProgram.envVersion=='release'){
		    		//小程序正式版
		    		baseUrl = 'https://u113409-ac76-d25f80c2.westx.seetacloud.com:8443';
		    	}
		    // #endif
		    let config={}
		    let obj = {...data}
		    uni.request({
		    	url:(baseUrl+url),
		    	method:method,
		    	data:obj,
		    	// 设置超时时间为60秒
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
		    	
		    })
		})
		
	}
}



