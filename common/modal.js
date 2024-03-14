//modal
export default {
	/**
	 * 显示modal
	 * @author 王小天
	 * @param {String} str 显示的文字
	 * @param {Array} btnConfig 配置按钮  最大支持2个 按钮颜色部分平台无效
	 * @param {Object} config 配置object
	 * @return {object} btnIndex 返回点击的按钮下标
	 */
	showModal:(content="",btnConfig=['我知道啦'],config={})=>{
		return new Promise((resolve,reject)=>{
			//配置
			let btnObj = {
				cancelText: btnConfig.length==2?btnConfig[0]:'',
				cancelColor:config.cancelColor?config.cancelColor:'#ff5252',
				confirmText: btnConfig.length==2?btnConfig[1]:btnConfig[0],
				confirmColor:config.confirmColor?config.confirmColor:'#4baffe',
				success: res => {
					if(res.cancel){
						resolve({btnIndex:0});
					}else if(res.confirm){
						resolve({btnIndex:btnConfig.length==2?1:0});
					}else{
						reject('调用失败!');
					}
				},
			};
			//APP 安卓
			//#ifdef APP-PLUS
				if(uni.getSystemInfoSync().platform==='android'){
					btnObj = {
						cancelText: btnConfig.length==2?btnConfig[1]:btnConfig[0],
						confirmText: btnConfig[0],
						success: res => {
							if(res.cancel){
								resolve({btnIndex:1});
							}else if(res.confirm){
								resolve({btnIndex:btnConfig.length==2?0:1});
							}else{
								reject('调用失败!');
							}
						},
					}
				}else{
					btnObj = {
						cancelText: btnConfig.length==2?btnConfig[0]:'',
						cancelColor:config.cancelColor?config.cancelColor:'#ff5252',
						confirmText: btnConfig.length==2?btnConfig[1]:btnConfig[0],
						confirmColor:config.confirmColor?config.confirmColor:'#4baffe',
						success: res => {
							if(res.cancel){
								resolve({btnIndex:0});
							}else if(res.confirm){
								resolve({btnIndex:btnConfig.length==2?1:0});
							}else{
								reject('调用失败!');
							}
						},
					}
				}
			//#endif
			uni.showModal({
				title: config.title?config.title:'温馨提示',
				content: content,
				showCancel: btnConfig.length==2,
				...btnObj,
				fail: () => {reject('调用失败!')},
				complete: () => {return false}
			});	
		})
	},
	showInputModal:(title="",content="",placeholderText="",config={})=>{
		return new Promise((resolve,reject)=>{
			//配置
			let btnObj = {
				cancelText: '取消',
				cancelColor:'#ff5252',
				confirmText: '确定',
				confirmColor:'#4baffe',
				success: res => {
					if(res.cancel){
						reject('');
					}else if(res.confirm){
						resolve(res.content);
					}else{
						reject('调用失败!');
					}
				},
			};
			uni.showModal({
				title: title,
				content: content,
				showCancel: true,
				editable:true,
				placeholderText:placeholderText,
				...btnObj,
				fail: () => {reject('调用失败!')},
				complete: () => {return false}
			});	
		})
	}
} 