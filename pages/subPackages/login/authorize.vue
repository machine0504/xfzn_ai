<template>
	<view>
		<!-- 授权 -->
		<view class="code-login-view uni-pa-10">
			<view class="code-login-t uni-mb-10">
				<text class="text-t uni-mb-4 font-20">欢迎使用“幸福智能”</text>
				<view class="text-st font-15">
					<text>为保障您的合法权益以及更好的为您提供服务,请知悉:</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">1.</text>
					<text>首次登录,我们需要获取您的基本信息。</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">2.</text>
					<view><view class="r">点击“一键登录”即表示您已阅读并同意以上内容及《<text style="color:#4baffe;z-index: 1;" @click="goAgreementFn('yhfwxy')">幸福智能用户服务协议</text>》《<text style="color:#4baffe" @click="goAgreementFn('zcfwxy')">幸福智能注册服务协议</text>》《<text style="color:#4baffe" @click="goAgreementFn('yszc')">幸福智能隐私政策</text>》</view></view>		
				</view>
			</view>			
			<view class="btn-view">
				<button class="fww-btn-primary" type="primary" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">一键登录</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	methods: {
		//小程序 获取手机号的code 登录
		async getPhoneNumber(e){
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				this.$http.get('/zt/gr/getPhonenumberByWx',{code:e.detail.code}).then(res=>{
					uni.navigateTo({
						url:`/pages/subPackages/register/register?yddhhm=${res.phoneNumber}`
					})
				})
			}
		},
		//跳转协议
		goAgreementFn(type){
		 uni.navigateTo({
		 	url:`/pages/subPackages/agreement/index?type=${type}`
		 })	
		},
	}
};
</script>

<style lang="scss" scoped>

.code-login-t {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: flex-start;
	.text-t {
		line-height: 30px;
		font-weight: 500;
	}
	.text-st {
		line-height: 24px;
		color: #999;
		display: flex;
		justify-items: flex-start;
		align-items: flex-start;
		letter-spacing: 0.5px;
		.text-xh{
			font-weight: 500;
			display: inline-block;
			min-width: 16px;
			color: #666;
		}
	}
}

.other-view{
	display: flex;
	justify-content: center;
	align-items: center;
	color: $primary;
	.other-text{
		display: inline-block;
		padding: 0 5px;
		line-height: 20px;
		font-size: 16px;
	}
	.other-s{
		border-left: 1px solid #999;
	}
}
</style>
