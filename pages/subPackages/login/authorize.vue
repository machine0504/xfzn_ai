<template>
	<view>
		<!-- 授权 -->
		<view class="code-login-view" style="padding: 0 20px 20px 20px;">
			<view class="code-login-t uni-mb-10">
<!-- 				<text class="text-t uni-mb-4 font-20 iconfont1">欢迎使用“幸福智能”</text> -->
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
				<!-- <image src="../../../static/logo.png" mode="aspectFit"></image> -->
			</view>	
			<view class="" style="width: 100%;display: flex;justify-content: center;align-items: center;flex-wrap: wrap;">
				<image style="width: 160px;height: 120px;" src="../../../static/logo.png"></image>
<!-- 				<view class="iconfont1" style="color: #000;font-weight: bold;font-size: 22px;margin-top: 8px;width: 100%;height: 44px;line-height: 44px;text-align: center;">
					幸福智能
				</view> -->
				<view class="iconfont"  style="color: #000;font-weight: bold;font-size: 26px;width: 100%;height: 40px;line-height: 40px;text-align: center;">
					人人都是创新者
				</view>
			</view>
			<view>
				<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
					<uni-forms-item name="dlzh" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.dlzh" placeholder="请输入联系电话" />
						</view>
					</uni-forms-item>
					<uni-forms-item name="wxh" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.wxh" placeholder="请输入微信号" />
						</view>
					</uni-forms-item>
					<uni-forms-item name="dlmm" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.dlmm" placeholder="请输入登陆密码" type="password"/>
						</view>
					</uni-forms-item>
					<uni-forms-item name="grqch" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.grqch" placeholder="请输入个人全称" />
						</view>
					</uni-forms-item>
<!-- 					<uni-forms-item label="证件类别" name="zjlb" required>
						<uni-data-select v-model="baseFormData.zjlb" :localdata="zjitems" style="font-size: 16px;" :clear="false"></uni-data-select>
					</uni-forms-item> -->
					<uni-forms-item name="idzjhm" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.zjhm" type="idcard" placeholder="请输入居民身份证号码" />
						</view>
					</uni-forms-item>
					<uni-forms-item name="zjyxqlx" required>
						<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr"
							placeholder="请选择证件有效期类型"></uni-data-select>
					</uni-forms-item>
					<uni-forms-item name="zjsxrq" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.zjsxrq" type="number"
								placeholder="证件生效日期,例19960801" />
						</view>
					</uni-forms-item>
					<template v-if="baseFormData.zjyxqlx=='0'">
						<uni-forms-item name="zjsxrq2" required>
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjsxrq2" type="number"
									placeholder="证件失效日期,例20220801" />
							</view>
						</uni-forms-item>
					</template>
				</uni-forms>
			</view>
			<view class="btn-view">
				<button  class="fww-btn-primary" type="primary" style="background-color: 4baffe;height: 42px;font-size: 16px;" v-if="!checked" @click="alertFn">注册/登录</button>
				<button  class="fww-btn-primary" type="primary" style="background-color: 4baffe;height: 42px;font-size: 16px;" @click="loginFn" v-else>注册/登录</button>
			</view>
			<view class="" style="margin-top: 12px;">
				<checkbox-group @change="checkChange">
					<label>
						<checkbox color="#4baffe" value="cb"/>打勾表示您已阅读并同意<text style="color:#4baffe;z-index: 1;" @click="goAgreementFn('yhfwxy')">《用户注册服务协议及隐私政策》</text>
					</label>
				</checkbox-group>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			checked:false,
			baseFormData: {
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				dlzh: '',
				wxh:'',
				dlmm: '',
				zjyxqlx: '0',
				zjsxrq: '',
				zjsxrq2: '',
			},
			zjitems: [],
			zjyxqlxArr: [
				{
					value: "0",
					text: "非长期有效"
				},{
					value: "1",
					text: "长期有效"
				},
			],
		};
	},
	async onShow() {
		// if (this.$store.getters['moduleLogin/getTempSelectList']) {
		// 	this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
		// } else {
		// 	await this.$http.get('/dictionary/bzzdzAll').then(async res => {
		// 		let tempSelectList = {}
		// 		res.forEach(val => {
		// 			if (val.sfyx === '有效') {
		// 				if (tempSelectList[val.zddm]) {
		// 					tempSelectList[val.zddm].push(val)
		// 				} else {
		// 					tempSelectList[val.zddm] = [];
		// 					tempSelectList[val.zddm].push(val);
		// 				}
		
		// 			}
		// 		})
		// 		console.log(159, tempSelectList)
		// 		this.zjitems = tempSelectList.jyzzjmc
		// 	})
		// }
		// if (this.zjitems) {
		// 	let copyData = [];
		// 	this.zjitems.forEach((v, m) => {
		// 		copyData.push({
		// 			value: m,
		// 			text: v.zdz
		// 		});
		// 	});
		// 	this.zjitems = copyData;
		// 	this.baseFormData.zjlb = this.zjitems[0].value;
		// }
		uni.showModal({
			title:'提示',
			content:'首次注册/登录,需要获取您的基本信息,用于验证是否已经在HAI应用其他平台(如PC/APP端)注册登录,以用于进行账号关联',
			showCancel:false,
			confirmText:'我已知晓',
			success(res) {
				if(res.confirm){
					
				}
			}
		})
	},
	onReady(){
		this.$refs.form.setRules({
			grqch: this.$util.rules({
				label: '个人全称',
				rules: ['required', 'minLength:2']
			}),
			wxh: this.$util.rules({
				label: '个人全称',
				rules: ['required']
			}),
			zjlb: this.$util.rules({
				label: '证件类别',
				rules: ['required']
			}),
			idzjhm: this.$util.rules({
				label: '证件号码',
				rules: ['length:18||15', 'idRules']
			}),
			dlmm: this.$util.rules({
				label: '登录密码',
				rules: ['required','minLength:8','maxLength:15','pasRules']
			}),
			dlzh: this.$util.rules({
				label: '联系电话',
				rules: ['required', 'length:11', 'phoneRules']
			}),
			zjyxqlx: this.$util.rules({
				label: '证件有效期类型',
				rules: ['required']
			}),
			zjsxrq: this.$util.rules({
				label: '证件生效日期',
				rules: ['required']
			}),
			zjsxrq2: this.$util.rules({
				label: '证件失效日期',
				rules: ['required']
			}),
		});
	},
	methods: {
		checkChange(e){
			if(e.detail.value[0]=='cb'){
				this.checked=true
			}else{
				this.checked=false
			}
		},
		alertFn(){
			uni.showToast({
				title:'请勾选用户协议',
				icon:'none',
				duration:1500
			})
		},
		async loginFn(){
			await this.$http.post('/zt/gr/grxj', {
					grqch: this.baseFormData.grqch,
					zjlb: this.baseFormData.zjlb,
					zjhm: this.baseFormData.zjhm,
					yddhhm: this.baseFormData.dlzh,
					dlzh: this.baseFormData.dlzh,
					openid:this.$store.getters['moduleLogin/getOpenid'],
					dlmm:this.baseFormData.dlmm,
					wxh: this.baseFormData.wxh,
					lxxxdz:'',
					smrz: 0,
					yzbm: '',
					xzqhxh:'',
					zjyxqlx: this.baseFormData.zjyxqlx,
					zjsxrq: this.baseFormData.zjsxrq,
					zjsxrq2: this.baseFormData.zjsxrq2,
				}).then(async res1 => {
					await this.$api.login({ openid: this.$store.getters['moduleLogin/getOpenid'] }).then(async res2 => {
						//保存token
						await this.$store.commit('moduleLogin/setToken', res2.token);
						await this.$store.commit('moduleLogin/setLogin', true);
						await this.$api.getLoginedUserInfo().then(async res3 => {
							res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
							await this.$store.commit('moduleGrInfo/setGrInfo', res3);
							await this.$http.post('/model/application/saveShareProfitInfo',{}).then(res4=>{
								uni.switchTab({
									url: '/pages/index/index'
								});
							})
						});
					});
				});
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
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
@font-face {
  font-family: "阿里妈妈刀隶体 Regular";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/PRurvjudiO7M.woff2") format("woff2"),
  url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/p0G7DiOd32qM.woff") format("woff");
  font-display: swap;
}
/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
@font-face {
  font-family: "仓耳渔阳体 W02";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/zawUqkPYt63v.woff2") format("woff2"),
  url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/DRJ3qSO7L05V.woff") format("woff");
  font-display: swap;
}
.iconfont{
	font-family: "阿里妈妈刀隶体 Regular";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/PRurvjudiO7M.woff2") format("woff2");
}
.iconfont1{
	font-family: "仓耳渔阳体 W02";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/zawUqkPYt63v.woff2") format("woff2");
}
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
