//loading
export default {
	/**
	 * 显示Loading
	 * @author 王小天
	 * @param {String} str 显示的文字
	 * @param {Object} config 配置object
	 */
	showLoading:async (str="",config={})=>{
		await uni.hideLoading();
		await uni.showLoading({
			title: str,
			mask: config.mask===undefined?true:false
		});
	},
	/**
	 * 隐藏Loading
	 * @author 王小天
	 */
	hideLoading:()=>{
		uni.hideLoading();
	}
} 