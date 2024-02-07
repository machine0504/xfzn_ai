<template>
	<view v-if="webViewSrc">
		<web-view :src="webViewSrc"></web-view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isLogin:false,
			grInfo:{},
			webViewSrc:''
		};
	},
	async onShow() {
		console.log('onShow')
		await this.$com.showLoading();
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if(!this.isLogin){
			if(this.store.getters['moduleLogin/getToken']){
				await this.$com.autoLogin();
			}else if(this.store.getters['moduleLogin/getOpenid']){
				await this.$com.wxLogin();
			}
		}
		this.webViewSrc = `https://open.ys7.com/oauth2/trust/device?client_id=8e2fb1f93a58499f93ae14944f7ad977&state=${this.grInfo.grxh}`
		await this.$com.hideLoading();
	},
	methods:{
		
	}
};
</script>

<style lang="scss" scoped>

</style>
