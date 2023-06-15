<!-- 用户资料页 -->
<template>
	<view class="uni-content">
<!-- 		<view class="avatar">
			<uni-id-pages-avatar width="260rpx" height="260rpx"></uni-id-pages-avatar>
		</view> -->
		<uni-list>
			<uni-list-item class="item" @click="setGrqch('')" title="姓名" :rightText="userInfo.grInfo&&userInfo.grInfo.grqch||'未设置'" link>
			</uni-list-item>
			<uni-list-item class="item" @click="setZjhm('')" title="证件号码" :rightText="userInfo.grInfo&&userInfo.grInfo.zjhm||'未设置'" link>
			</uni-list-item>
			<uni-list-item class="item" @click="bindMobile" title="手机号" :rightText="userInfo.grInfo&&userInfo.grInfo.lxdh||'未绑定'" link>
			</uni-list-item>
			<uni-list-item class="item" @click="setKhyh('')" title="开户银行" :rightText="userInfo.grInfo&&userInfo.grInfo.khyh||'未绑定'" link>
			</uni-list-item>
			<uni-list-item class="item" @click="setYhzh('')" title="银行账号" :rightText="userInfo.grInfo&&userInfo.grInfo.yhzh||'未绑定'" link>
			</uni-list-item>
      <!-- 如未开通实人认证服务，可以将实名认证入口注释 -->
			<uni-list-item v-if="false" class="item" @click="realNameVerify" title="实名认证" :rightText="realNameStatus !== 2 ? '未认证': '已认证'" link>
			</uni-list-item>
			<uni-list-item v-if="hasPwd" class="item" @click="changePassword" title="修改密码" link>
			</uni-list-item>
		</uni-list>
		<uni-list class="mt10" v-if="false">
			<uni-list-item @click="deactivate" title="注销账号" link="navigateTo"></uni-list-item>
		</uni-list>
		<uni-popup ref="dialog" v-if="userInfo.grInfo">
			<uni-popup-dialog mode="input" :value="userInfo.grInfo.grqch" @confirm="setGrqch"
				title="设置姓名" placeholder="请输入姓名">
			</uni-popup-dialog>
		</uni-popup>
		<uni-popup ref="dialog1" type="dialog" v-if="userInfo.grInfo">
			<uni-popup-dialog mode="input"  :value="userInfo.grInfo.zjhm" @confirm="setZjhm"
				title="设置证件号码" placeholder="请输入证件号码">
			</uni-popup-dialog>
		</uni-popup>
		<uni-popup ref="dialog2" type="dialog" v-if="userInfo.grInfo">
			<uni-popup-dialog mode="input"  :value="userInfo.grInfo.khyh" @confirm="setKhyh"
				title="设置开户银行名称" placeholder="请输入开户银行名称">
			</uni-popup-dialog>
		</uni-popup>
		<uni-popup ref="dialog3" type="dialog" v-if="userInfo.grInfo">
			<uni-popup-dialog mode="input"  :value="userInfo.grInfo.yhzh" @confirm="setYhzh"
				title="设置开户银行账号" placeholder="请输入开户银行账号">
			</uni-popup-dialog>
		</uni-popup>
		<uni-id-pages-bind-mobile ref="bind-mobile-by-sms" @success="bindMobileSuccess"></uni-id-pages-bind-mobile>
		<button v-if="userInfo.token" @click="logout" style="background-color: #3B94FF;color: #fff;">退出登录</button>
		<button v-else @click="login" style="background-color: #3B94FF;color:#fff">去登录</button>
		<button @click="navigateBack" style="margin-top: 0;">返回</button>
	</view>
</template>
<script>
  import {
    store,
    mutations
  } from '@/uni_modules/uni-id-pages/common/store.js'
  import rules from '../userinfo/wxbind/validator.js';
	export default {
    computed: {
      userInfo() {
        return store.userInfo
      },
	  realNameStatus () {
		  if (!this.userInfo.realNameAuth) {
			  return 0
		  }

		  return this.userInfo.realNameAuth.authStatus
	  }
    },
		data() {
			return {
				univerifyStyle: {
					authButton: {
						"title": "本机号码一键绑定", // 授权按钮文案
					},
					otherLoginButton: {
						"title": "其他号码绑定",
					}
				},
				// userInfo: {
				// 	mobile:'',
				// 	nickname:''
				// },
				hasPwd: false,
			}
		},
		async onShow() {
			this.univerifyStyle.authButton.title = "本机号码一键绑定"
			this.univerifyStyle.otherLoginButton.title = "其他号码绑定"
		},
		async onLoad(e) {

		},
		methods: {
			login() {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/login/login-withoutpwd',
					complete: (e) => {
						// console.log(e);
					}
				})
			},
			navigateBack() {
				uni.navigateBack()
			},
			async logout() {
				await this.http.get('/user/logout').then(res=>{
					mutations.logout()
				})
			},
			bindMobileSuccess() {
				mutations.updateUserInfo()
			},
			changePassword() {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/userinfo/change_pwd/change_pwd',
					complete: (e) => {
						// console.log(e);
					}
				})
			},
			bindMobile() {
				// #ifdef APP-PLUS
				uni.preLogin({
					provider: 'univerify',
					success: this.univerify(), //预登录成功
					fail: (res) => { // 预登录失败
						// 不显示一键登录选项（或置灰）
						console.log(res)
						this.bindMobileBySmsCode()
					}
				})
				// #endif

				// #ifdef MP-WEIXIN
				this.$refs['bind-mobile-by-sms'].open()
				// #endif

				// #ifdef H5
				//...去用验证码绑定
				this.bindMobileBySmsCode()
				// #endif
			},
			univerify() {
				uni.login({
					"provider": 'univerify',
					"univerifyStyle": this.univerifyStyle,
					success: async e => {

					},
					fail: (err) => {
						console.log(err);
						if (err.code == '30002' || err.code == '30001') {
							this.bindMobileBySmsCode()
						}
					}
				})
			},
			bindMobileBySmsCode() {
				uni.navigateTo({
					url: './bind-mobile/bind-mobile'
				})
			},
			async setGrqch(grqch) {
				if (grqch) {
					await this.http.post('/user/updateLoginedUserInfo',{
						grqch:grqch,
						grxh:uni.getStorageSync('uni-id-pages-userInfo').grInfo.grxh
					}).then(async res=>{
						console.log(res)
						await this.http.post('/user/getLoginedUserInfo').then(res1=>{
							console.log('res1',res1)
							this.$refs.dialog.close()
							mutations.setUserInfo({grInfo:res1,token:uni.getStorageSync('uni-id-pages-userInfo').token},true)
						})
					})
				} else {
					this.$refs.dialog.open()
				}
			},
			async setZjhm(zjhm){
				if (zjhm) {
					if(this.userInfo.grInfo.grqch){
						await this.http.post('/call/adi/common',{
							type:'get',
							param:{
								real_name:this.userInfo.grInfo.grqch,
								id_card:zjhm
							},
							path:'/yzh-sfzsmyz'
						}).then(async res0=>{
							await this.http.post('/user/updateLoginedUserInfo',{
								zjhm:zjhm,
								grxh:uni.getStorageSync('uni-id-pages-userInfo').grInfo.grxh
							}).then(async res=>{
								console.log(res)
								await this.http.post('/user/getLoginedUserInfo').then(res1=>{
									console.log('res1',res1)
									this.$refs.dialog1.close()
									mutations.setUserInfo({grInfo:res1,token:uni.getStorageSync('uni-id-pages-userInfo').token},true)
								})
							})
						})
					}else{
						uni.showToast({
							title:'请先完善姓名',
							icon:'none',
							duration:1500
						})
					}
				} else {
					this.$refs.dialog1.open()
				}
			},
			async setKhyh(khyh) {
				if (khyh) {
					await this.http.put('/user/fill/bank',{
						khyh:khyh,
						yhzh:''
					}).then(async res=>{
						console.log(res)
						await this.http.post('/user/getLoginedUserInfo').then(res1=>{
							console.log('res1',res1)
							this.$refs.dialog.close()
							mutations.setUserInfo({grInfo:res1,token:uni.getStorageSync('uni-id-pages-userInfo').token},true)
						})
					})
				} else {
					this.$refs.dialog2.open()
				}
			},
			async setYhzh(yhzh) {
				if(this.userInfo.grInfo.khyh){
					if (yhzh) {
						await this.http.post('/call/adi/common',{
							type:'get',
							param:{
								real_name:this.userInfo.grInfo.grqch,
								id_card:this.userInfo.grInfo.zjhm,
								card_no:yhzh
							},
							path:'/yzh-yhk3ysyz'
						}).then(async res0=>{
							await this.http.put('/user/fill/bank',{
								yhzh:yhzh,
								khyh:this.userInfo.grInfo.khyh
							}).then(async res=>{
								console.log(res)
								await this.http.post('/user/getLoginedUserInfo').then(res1=>{
									console.log('res1',res1)
									this.$refs.dialog.close()
									mutations.setUserInfo({grInfo:res1,token:uni.getStorageSync('uni-id-pages-userInfo').token},true)
								})
							})
						})
					} else {
						this.$refs.dialog3.open()
					}
				}else{
					uni.showToast({
						title:'请先完善开户银行名称',
						icon:'none',
						duration:1500
					})
				}
			},
			deactivate(){
				uni.navigateTo({
					url:"/uni_modules/uni-id-pages/pages/userinfo/deactivate/deactivate"
				})
			},
			realNameVerify () {
				uni.navigateTo({
					url: "/uni_modules/uni-id-pages/pages/userinfo/realname-verify/realname-verify"
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
	@import "@/uni_modules/uni-id-pages/common/login-page.scss";

	.uni-content {
		padding: 0;
	}

	/* #ifndef APP-NVUE */
	view {
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
	}

	@media screen and (min-width: 690px) {
		.uni-content {
			padding: 0;
			max-width: 690px;
			margin-left: calc(50% - 345px);
			border: none;
			max-height: none;
			border-radius: 0;
			box-shadow: none;
		}
	}

	/* #endif */
	.avatar {
		align-items: center;
		justify-content: center;
		margin: 22px 0;
		width: 100%;
	}

	.item {
		flex: 1;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
	}

	button {
		margin: 10%;
		margin-top: 40px;
		border-radius: 0;
		background-color: #FFFFFF;
		width: 80%;
	}

	.mt10 {
		margin-top: 10px;
	}
</style>
