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
					<text>获取您的手机号。</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">2.</text>
					<text>未注册过的手机号将自动注册。</text>			
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">3.</text>
					<text>需要完成实名认证。</text>			
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">4.</text>
					<text>“幸福智能”为有偿服务。</text>			
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">5.</text>
					<view><view class="r">点击“去认证”即表示您已阅读并同意以上内容及《<text style="color:#4baffe;z-index: 1;" @click="goAgreementFn('yhfwxy')">幸福智能用户服务协议</text>》《<text style="color:#4baffe" @click="goAgreementFn('zcfwxy')">幸福智能注册服务协议</text>》《<text style="color:#4baffe" @click="goAgreementFn('yszc')">幸福智能隐私政策</text>》</view></view>		
				</view>
			</view>			
			<view class="btn-view">
				<button class="fww-btn-primary" type="primary" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">去认证</button>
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
			await this.$com.showLoading();
			console.log(e)
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				await this.$http.get('/user/login/with/code',{code:e.detail.code}).then(async res=>{
					//绑定openid
					let current_openid = this.$store.getters['moduleLogin/getOpenid'];
					if(current_openid){
						//判断是否已绑定微信
						if(res.grInfo.dlzh&&res.grInfo.dlzh!=current_openid){
							await this.$com.hideLoading();
							this.$com.showModal('该帐号已绑定其他微信，是否更换为当前微信？',['不更换','更换']).then(async btn=>{
								//更换
								if(btn.btnIndex===1){
									await this.$com.showLoading();
									await this.updateOpenidFn({grxh:res.grInfo.grxh,dlzh:current_openid},res.token,async ()=>{
										await this.$com.showToast('更换成功!');
										this.loginFn(res);
									})
								}
							})
						}else{
							await this.updateOpenidFn({grxh:res.grInfo.grxh,dlzh:current_openid},res.token,async ()=>{
								this.loginFn(res);
							})
						}
					}else{
						//直接登录
						this.loginFn(res);
					}
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showToast(`${err}`);
				})
			}else{
				await this.$com.hideLoading();
				await this.$com.showToast(`获取手机号失败`);
			}
		},
		//登录
		loginFn(res){
			//保存token
			this.$store.commit('moduleLogin/setToken',res.token);
			this.$store.commit('moduleGrInfo/setGrInfo',{
				grxh:res.grInfo.grxh,
				grqch:res.grInfo.grqch,
				zjhm:res.grInfo.zjhm,
				lxdh:res.grInfo.lxdh,
				openid:res.grInfo.dlzh,
				smrz:res.grInfo.smrz,
			});
			//判断是否已实名认证
			if(res.grInfo.smrz!='1'){
				this.$com.hideLoading();
				uni.navigateTo({
					url: '/pages/subPackages/face/index'
				});
			}else{
				//登录成功
				this.$store.commit('moduleLogin/setLogin',true);
				this.$com.hideLoading();
				uni.navigateBack();
			}
		},
		//更新信息openid
		async updateOpenidFn(data,token,callBack){
			await this.$api.updateLoginedUserInfo(data,{header:{AITTUSERTOKEN:token}}).then(async ()=>{
				if(callBack){
					callBack();
				}
			}).catch(async err=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`绑定失败，请重试！`);
			})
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
