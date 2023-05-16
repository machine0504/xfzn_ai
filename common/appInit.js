let config={
	//不需要登录的页面,白名单
	whiteList: [
		"/uni_modules/uni-id-pages/pages/userinfo/realname-verify/realname-verify",
		"/uni_modules/uni-id-pages/pages/userinfo/wxbind/wxbind",
		"/uni_modules/uni-id-pages/pages/login/login-withoutpwd",
		"/uni_modules/uni-id-pages/pages/login/login-withpwd",
		"/uni_modules/uni-id-pages/pages/login/login-smscode",
		"/uni_modules/uni-id-pages/pages/register/register",
		"/uni_modules/uni-id-pages/pages/agreement/agreement"
		//......
	],
	//登录页
	loginPage:"/uni_modules/uni-id-pages/pages/login/login-withoutpwd",
}
export default function initApp() {
	/**
	 * 页面跳转拦截器
	 */
	let list = ["navigateTo", "redirectTo", "reLaunch", "switchTab"];
	list.forEach(item => { //用遍历的方式分别为,uni.navigateTo,uni.redirectTo,uni.reLaunch,uni.switchTab这4个路由方法添加拦截器
		uni.addInterceptor(item, {
			invoke(e) { // 调用前拦截
				//获取用户的token
				const token = uni.getStorageSync('uni-id-pages-userInfo').token,
					//获取要跳转的页面路径（url去掉"?"和"?"后的参数）
					url = e.url.split('?')[0];
				let notNeed = config.whiteList.includes(url)
				// 如果在whiteList里面就不需要登录
				if (notNeed) {
					return e
				} else {
					//需要登录
					if (!token) {
						uni.showToast({
							title: '请先登录',
							icon: 'none',
							duration:3000
						})
						uni.navigateTo({
							url: config.loginPage
						})
						return false
					}else{
						console.log(56623,e)
						return e
					}
				}
				
			},
			fail(err) { // 失败回调拦截 
				console.log(err);
				if (Debug) {
					console.log(err);
					uni.showModal({
						content: JSON.stringify(err),
						showCancel: false
					});
				}
			}
		})
	})
	//添加uniCloud云函数拦截器
	

}

