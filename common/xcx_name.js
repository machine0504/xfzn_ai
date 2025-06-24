
export default{
	/**
	 * 判断小程序名称
	 * @author 缪代旭
	 */
	xcxName:()=>{
		// #ifdef MP-WEIXIN
		const accountInfo = uni.getAccountInfoSync();
		if (accountInfo.miniProgram) {
		  const appId = accountInfo.miniProgram.appId;
		  if (appId === 'wxf4b71bacc76c4783') {
			return '幸福智能'
		  } else if (appId === 'wxa09454445f61d8f3') {
		    return '胡撸萌宠'
		  }
		  // ... 其他小程序判断
		}
		// #endif
		// #ifdef H5|APP
			 return '智慧云平台'
		// #endif
	}
}
