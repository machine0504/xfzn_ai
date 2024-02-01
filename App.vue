<script>
	import routingIntercept from '@/router/router.js'
	export default {
		onLaunch: async function(opt) {
			this.$util.initEnv();
			routingIntercept();
			//#ifdef MP-WEIXIN
			await uni.login({
			  onlyAuthorize:true,
			  provider: 'weixin', //使用微信登录
			  success: async(loginRes)=>{
					if(loginRes.errMsg==='login:ok'&&loginRes.code){
						//openid存在则不调用接口
						await this.$http.post('/zt/gr/getOpenidByJscode',{code:loginRes.code}).then(async res=>{
							this.$store.commit('moduleLogin/setOpenid',res.openid);
							await this.$com.wxLogin();
							this.$isResolve()
						})	
					}
			  },
				fail:async()=>{
					await this.$com.hideLoading();
				}
			});
			// #endif
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import '@/uni_modules/uni-scss/index.scss';
	/* #ifndef APP-NVUE */
	@import '@/static/customicons.css';
	// 设置整个项目的背景色
	page {
		background-color: #f5f5f5;
	}

	/* #endif */
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}
</style>
