//返回订阅状态
export default {
	/**
	 * 显示modal
	 * @author 王小天
	 * @param {Array} tmplIds 需要校验的订阅模版ID
	 * @return {object} data 返回结果
	 * @return {Array} data.noSubscribeIds 返回未订阅的模版ID
	 * @return {Array} data.noAcceptIds 返回已拒收的模版ID
	 */
	subscribeStates:(tmplIds)=>{
		let returnData ={
			noSubscribeIds:[],
			noAcceptIds:[]
		}
		return new Promise((resolve,reject)=>{
			if(tmplIds&&tmplIds.length>0){
				uni.getSetting({
					withSubscriptions:true,
					success:async res=>{
						let subscriptionsSetting = res.subscriptionsSetting;
						console.log('已订阅消息:',subscriptionsSetting);
						tmplIds.forEach(val=>{
							if(!subscriptionsSetting[`${val}`]){
								returnData.noSubscribeIds.push(val);
							}else if(subscriptionsSetting[`${val}`]!='accept'){
								returnData.noAcceptIds.push(val)
							}
						})
						console.log('订阅结果:',returnData)
						resolve(returnData);
					},
					fail:async err=>{
						reject('获取订阅信息失败,请稍后再试!');
					}
				})
			}else{
				resolve(returnData)
			}
		})
	}
} 