<template>
	<view>
		<!-- 验证码登录 -->
		<view class="code-login-view uni-pa-10">
			<view class="code-login-tr" @click="cs">
				<text></text>
			</view>
			<view class="code-login-t uni-mb-10">
				<text class="text-t font-20">手机验证码快捷登录</text>
				<text class="text-st font-14">温馨提示：未注册过的手机号将自动注册</text>
			</view>
			<view class="fww-forms-1 uni-px-2">
				<uni-forms ref="form1" :modelValue="formData">
					<uni-forms-item name="lxdh">
						<uni-easyinput focus trim :inputBorder="false" type="number" v-model="formData.lxdh" placeholder="请输入手机号" :clearSize="26" placeholderStyle="font-size:16px"></uni-easyinput>
					</uni-forms-item>
				</uni-forms>
				<uni-forms ref="form2" :modelValue="formData">
					<uni-forms-item name="verifycode">
						<uni-easyinput trim :inputBorder="false" type="text" v-model="formData.verifycode" placeholder="请输入验证码" :clearSize="26" placeholderStyle="font-size:16px"></uni-easyinput>
						<template v-if="timer">
							<view class="code-btn disable">
								{{timeStr}}秒后可重试
							</view>
						</template>
						<template v-else>
							<view class="code-btn" @click="getCodeFn">
								获取验证码 
							</view>
							<button type="default" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">获取手机号</button>
						</template>
					</uni-forms-item>
				</uni-forms>
				<view class="xy-view uni-mt-5 uni-mb-10">
					<checkbox-group style="margin-top: -3px;" @change="xyChangFn">
						<checkbox class="l" value="1" color="#1E83FF"/>
					</checkbox-group>
					<text class="r">打勾表示您已阅读并同意以下协议《<text style="color:#4baffe">{{$com.xcxName()}}用户服务协议</text>》、《<text style="color:#4baffe">{{$com.xcxName()}}注册服务协议</text>》以及《<text style="color:#4baffe">{{$com.xcxName()}}隐私政策</text>》</text>
				</view>
				<view class="btn-view">
					<button class="fww-btn-primary" type="primary" @click="loginFn">立即登录</button>
				</view>
				<view class="other-view uni-mt-15">
					<text class="other-text">忘记密码→</text>
					<!-- <text class="other-text other-s">忘记密码?</text> -->
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			formData: {
				lxdh: '',
				verifycode: '',
			},
			timer:null,
			time:30,
			timeStr:'',
			xy:null,			
		};
	},
	onReady() {
		this.$refs.form1.setRules(
			{
				lxdh:{
					label:'手机号',
					rules:[
						{
							required: true,
							errorMessage: '请填写手机号!',
						},
						{
							validateFunction:(rule,value,data,callback)=>{
								if (/^1[3456789]\d{9}$/.test( value )) {
									return true;
								}else{
									callback(`手机号格式不正确!`);
								}	
							}
						}
					]
				}
			}
		)
		this.$refs.form2.setRules(
			{
				verifycode:{
					label:'验证码',
					rules:[
						{
							required: true,
							errorMessage: '请填写验证码!',
						}
					]
				}
			}
		)
	},
	onShow() {
		//自动登录
		this.$com.autoLogin(()=>{
			uni.navigateBack();
		});
	},
	methods: {
		//勾选协议
		xyChangFn(e){
			this.xy = e.detail.value[0]
		},
		//小程序 获取手机号
		getPhoneNumber(e){
			console.log(e)
		},
		//获取验证码
		async getCodeFn(){
			//只验证手机号
			await this.$refs.form1.validate();
			await this.$com.showLoading();
			await this.$api.sendUserVerifyCode({lxdh:this.formData.lxdh}).then(async res=>{
				//获取验证码
				if(this.timer){
					clearInterval(this.timer);
					this.timer = null;
				}
				this.timeStr = this.time+'';
				this.timer = setInterval(()=>{
					if(+this.timeStr===1){
						clearInterval(this.timer);
						this.timer = null;
					}
					this.timeStr = (this.timeStr - 1>9)?((+this.timeStr - 1)+''):('0'+(this.timeStr - 1));
				},1000)
				await this.$com.hideLoading();
				await this.$com.showToast('验证码已发送!');
			}).catch(async err=>{
				await this.$com.hideLoading();
				await this.$com.showToast('验证码发送失败,请重试!');
			})
		},
		//登录判断
		async loginFn() {
			await this.$refs.form1.validate();
			await this.$refs.form2.validate();
			//验证是否勾选协议
			if(this.xy==1){
				await this.$com.showLoading();
				await this.$api.login(this.formData).then(async res=>{
					let current_openid = this.$store.getters['moduleLogin/getOpenid'];
					await this.$com.hideLoading();
					if(current_openid){
						//判断是否已绑定微信
						if(res.grInfo.dlzh&&res.grInfo.dlzh!=current_openid){
							this.$com.showModal('该帐号已绑定其他微信，是否更换为当前微信？',['不更换','更换']).then(async btn=>{
								//更换
								if(btn.btnIndex===1){
									await this.updateOpenidFn({grxh:res.grInfo.grxh,dlzh:current_openid},res.token,async ()=>{
										await this.$com.showToast('更换成功!');
										this.loginFn1(res);
									})
								}
							})
						}else{
							await this.updateOpenidFn({grxh:res.grInfo.grxh,dlzh:current_openid},res.token,async ()=>{
								this.loginFn1(res);
							})
						}
					}else{
						//直接登录
						this.loginFn1(res);
					}
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showToast(`${err}`);
				})
			}else{
				await this.$com.showToast('请先阅读并同意相关协议!');
			}
		},
		//登录
		loginFn1(res){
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
				this.$com.showModal('为了保障您的合法权益，使用本系统需要进行实名认证！',['去认证']).then(async ()=>{
					uni.navigateTo({
						url: '/pages/subPackages/face/index'
					});
				})
			}else{
				//登录成功
				this.$store.commit('moduleLogin/setLogin',true);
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
		}
	}
};
</script>

<style lang="scss" scoped>
.code-login-tr{
	display: flex;
	justify-content: flex-end;
	align-items: center;
	color: $primary;
	font-size: 16px;
	margin-top: -15px;
	line-height: 22px;
	height: 22px;
}
.code-login-t {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: flex-start;
	margin-top: -10px;
	.text-t {
		line-height: 30px;
		font-weight: 500;
	}
	.text-st {
		line-height: 20px;
		color: #999;
	}
}
.code-btn{
	box-sizing: border-box;
	text-align: center;
	font-size: 16px;
	padding: 0 12px;
	letter-spacing: 1px;
	color:$primary;
	min-width: 110px;
	&.disable{
		padding: 0;
		color: #999;
		letter-spacing:0;
	}
}
.xy-view{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	.l{
		transform:scale(0.75);
	}
	.r{
		font-size: 14px;
		color: #999;
		line-height: 18px;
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
