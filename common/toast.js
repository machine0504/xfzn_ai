//toast
export default {
	/**
	 * 显示toast
	 * @author 王小天
	 * @param {String} str 显示的文字
	 * @param {Object} config 配置object
	 */
	showToast:(str="",config={})=>{
		uni.showToast({
			title: str,
			icon:config.icon||'none',
			duration:config.duration||1800,
			success:()=>{config.success&&config.success()},
			fail:()=>{config.fail&&config.fail()},
			complete:()=>{config.complete&&config.complete()},
		});
	}
} 