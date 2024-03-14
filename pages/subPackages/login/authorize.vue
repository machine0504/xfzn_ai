<template>
	<view>
		<!-- 授权 -->
		<view class="code-login-view uni-pa-10">
			<view class="code-login-t uni-mb-10">
				<text class="text-t uni-mb-4 font-20">欢迎使用“幸福智能”</text>
<!-- 				<view class="text-st font-15">
					<text>为保障您的合法权益以及更好的为您提供服务,请知悉:</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">1.</text>
					<text>首次登录,我们需要获取您的基本信息。</text>
				</view> -->
<!-- 				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">2.</text>
					<view><view class="r">点击“一键登录”即表示您已阅读并同意所列内容及协议《<text>幸福智能用户服务协议</text>》《>幸福智能注册服务协议</text>》《<text>幸福智能隐私政策</text>》</view></view>		
				</view> -->
				<image src="../../../static/logo.png" mode="aspectFit"></image>
			</view>			
			<view class="btn-view">
<!-- 				<button class="fww-btn-primary" type="primary" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" v-if="btnZt">快捷登录</button> -->
				<button class="fww-btn-primary" type="primary" style="background-color: 4baffe;" @click="alertFn">快捷登录</button>
			</view>
			<uni-popup ref="popup" @close="closePopup">
			  <view class="popup-content">
				<view class="wrap">
					<text class="wxts">温馨提示</text>
					<text class="gs">感谢您选择幸福智能!</text>
					<view class="ms">我们对您的个人信息处理将严格按照法律法规进行，为了更好地保障您的合法权益，请您在使用我们的服务前，务必审慎阅读并充分理解<view class="link" @click="openWebview">{{signtitle}}</view>内的所有条款。</view>
					<text class="zy">【请您注意】点击“同意”即表示您已充分阅读、理解并同意《<text style="color:#4baffe;z-index: 1;" @click="goAgreementFn('yhfwxy')">幸福智能用户注册服务协议及隐私政策</text>》。</text>
					<view class="btns">
<!-- 						<view class="disagree" @click="closePopup">
							不同意
						</view> -->
						<button class="disagree" @click="closePopup" type="warn">不同意</button>
						<button class="agree" style="background-color: #4baffe;" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">同意</button>
<!-- 						<view class="agree" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">
							同意
						</view> -->
					</view>
				</view>
			  </view>
			</uni-popup>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			btnZt:true,
		};
	},
	onShow() {
		this.$refs.popup.open();
	},
	methods: {
		alertFn(){
			this.$refs.popup.open();
		},
		signFn(){
			this.btnZt=true
			this.$refs.popup.close();
		},
		//小程序 获取手机号的code 登录
		async getPhoneNumber(e){
			this.$refs.popup.close();
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				this.$http.get('/zt/gr/getPhonenumberByWx',{code:e.detail.code}).then(async res=>{
					// uni.navigateTo({
					// 	url:`/pages/subPackages/register/register?yddhhm=${res.phoneNumber}`
					// })
					await this.$http.post('/zt/gr/grxj', {
							grqch: '',
							zjlb: '居民身份证',
							zjhm: '',
							yddhhm: res.phoneNumber,
							dlzh: res.phoneNumber,
							openid:this.$store.getters['moduleLogin/getOpenid'],
							dlmm:'',
							wxh: '',
							lxxxdz:'',
							smrz: 0,
							yzbm: '',
							xzqhxh:''
						}).then(async res1 => {
							await this.$api.login({ openid: this.$store.getters['moduleLogin/getOpenid'] }).then(async res2 => {
								//保存token
								await this.$store.commit('moduleLogin/setToken', res2.token);
								await this.$store.commit('moduleLogin/setLogin', true);
								await this.$api.getLoginedUserInfo().then(async res3 => {
									res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
									await this.$store.commit('moduleGrInfo/setGrInfo', res3);
									uni.switchTab({
										url: '/pages/index/index'
									});
								});
							});
						});
				})
			}
		},
		//跳转协议
		goAgreementFn(type){
		 uni.navigateTo({
		 	url:`/pages/subPackages/agreement/index?type=${type}`
		 })	
		},
		closePopup() {
		  this.$refs.popup.close();
		  this.btnZt=false
		},
	}
};
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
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
		.popup-content {
		  background-color: #fff;
		  width:80%;
		  border-radius: 15px;
		  margin: 0 10%;
		  .wrap{
			  padding: 20px;
			  .wxts{
				  display: block;
				  font-size: 18px;
				  font-weight: bold;
				  height: 36px;
				  line-height: 36px;
				  text-align: center;
			  }
			  .gs{
				  display: block;
				  word-wrap: break-word;
				  word-break: break-all;
				  white-space: pre-wrap;
				  height: 32px;
				  line-height: 32px;
			  }
			  .ms{
				  margin-top: 8px;
				  .link {
					color: #1989fa;
					text-decoration: underline;
					display: inline;
				  }
			  }
			  .zy{
				  display: block;
				  word-wrap: break-word;
				  word-break: break-all;
				  white-space: pre-wrap;
				  margin-top: 16px;
			  }
			  .btns{
				  width: 100%;
				  display: flex;
				  height: auto;
				  margin-top: 32px;
				  .disagree{
					  font-size: 18px;
					  font-weight: bold;
					  text-align: center;
					  height: 32px;
					  line-height: 32px;
					  color: #ffffff;
					  width: 45%;
				  }
				  .agree{
					  font-size: 18px;
					  font-weight: bold;
					  text-align: center;
					  height: 32px;
					  line-height: 32px;
					  color: #ffffff;
					  width: 45%;
					  margin-left: 10%;
				  }
			  }
		  }
		}
</style>
