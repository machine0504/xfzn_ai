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
<!-- 					<uni-forms-item name="khzh" required>
						<view class="custom-input-wrapper">
							<uni-data-select @change="yhChange" v-model="baseFormData.khzh" :localdata="khyhitems" placeholder="请选择开户银行" style="font-size: 16px;" :clear="false"></uni-data-select>
						</view>
					</uni-forms-item>
					<uni-forms-item name="khyh" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.khyh" placeholder="请输入关键词,点击搜索支行名称,支持模糊搜索" type="textarea" placeholderStyle="font-size:14px" suffixIcon="search" @iconClick="onClick"></uni-easyinput>
						</view>
					</uni-forms-item> -->
					<uni-forms-item name="yhzh" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yhzh" type="number"
								placeholder="请输入银行卡号" />
						</view>
					</uni-forms-item>
					<uni-forms-item name="yhkxzqh" required>
						<pick-regions @getRegion="handleGetRegion">
							<view class="custom-input-wrapper custom-input-wrapper-picker">
								<uni-easyinput v-model="regionName" placeholder="点击选择银行卡所在省/市/区" disabled />
							</view>
						</pick-regions>
					</uni-forms-item>
				</uni-forms>
				<view class="mask" v-if="iconClickShow">
					<view class="mask-wrap">
						<view class="mask-btn">
							<button size="mini" @click="btnClick">重新搜索</button>
						</view>
						<view class="mask-content">
							<cus-selects placeholder="点击选择支行名称" :filterable='true' :searchType='1' :size="300" :closeSelect.sync='close' :data="selectList" v-model="value" @change='change' :clearable='true' :valueType="alias"></cus-selects>
						</view>
					</view>
				</view>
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
import pickRegions from '../components/pick-regions/pick-regions.vue';
import cusSelects from '@/components/cus-selects-fan/cus-selects-fan.vue'
export default {
	components: {
		pickRegions,cusSelects
	},
	data() {
		return {
			checked:false,
			baseFormData: {
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				dlzh: '',
				wxh:'',
				//
				khzh:'',//开户总行，数据库无此字段
				khzhxh:'',
				//
				khyh:'',
				yhzh:'',
				yhkxzqh:'',
				dlmm: '',
				zjyxqlx: '0',
				zjsxrq: '',
				zjsxrq2: '',
			},
			zjitems: [],
			khyhitems:[],
			zjyxqlxArr: [
				{
					value: "0",
					text: "非长期有效"
				},{
					value: "1",
					text: "长期有效"
				},
			],
			region: [],
			//
			  value:'',
			  selectList:[ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
			  ],
			  alias:{ //别名来代指一下
				label:'zdz',
				value:'xh'
			  },
			close:false,
			iconClickShow:false,
		};
	},
	computed: {
		regionName() {
			// 转为字符串
			console.log(23, this.region);
			return this.region.map(item => item.dickey).join(' ');
		}
	},
	onLoad() {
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
	async onShow() {
		if (this.$store.getters['moduleLogin/getTempSelectList']) {
			this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
			this.khyhitems = this.$store.getters['moduleLogin/getTempSelectList'].khyh;
		} else {
			await this.$http.get('/dictionary/bzzdzAll').then(async res => {
				let tempSelectList = {}
				res.forEach(val => {
					if (val.sfyx === '有效') {
						if (tempSelectList[val.zddm]) {
							tempSelectList[val.zddm].push(val)
						} else {
							tempSelectList[val.zddm] = [];
							tempSelectList[val.zddm].push(val);
						}
		
					}
				})
				console.log(159, tempSelectList)
				this.zjitems = tempSelectList.jyzzjmc
				this.khyhitems = tempSelectList.khyh
			})
		}
		if (this.zjitems) {
			let copyData = [];
			this.zjitems.forEach((v, m) => {
				copyData.push({
					value: v.zdz,
					text: v.zdz
				});
			});
			this.zjitems = copyData;
			this.baseFormData.zjlb = this.zjitems[0].value;
		}
		if (this.khyhitems) {
			let copyData = [];
			this.khyhitems.forEach((v, m) => {
				copyData.push({
					value: v.zdz,
					text: v.zdz,
					xh:v.xh
				});
			});
			this.khyhitems = copyData;
			this.baseFormData.khzh = this.khyhitems[0].value;
			this.baseFormData.khzhxh = this.khyhitems[0].xh;
		}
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
			khyh: this.$util.rules({
				label: '开户银行',
				rules: ['required']
			}),
			yhzh: this.$util.rules({
				label: '银行卡号',
				rules: ['required']
			}),
			yhkxzqh: this.$util.rules({
				label: '银行卡所在省/市/区',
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
		async onClick(){
			if(this.baseFormData.khyh){
				await this.$http.post('/zt/bank/list/zh',{
					bankName:this.baseFormData.khzh,
					fjxh:this.baseFormData.khzhxh,
					zhName:this.baseFormData.khyh
				}).then(res=>{
					console.log(res)
					if(res&&res.length>0){
						this.iconClickShow=true
						this.selectList=res
					}
				})
			}else{
				uni.showToast({
					title:'搜索内容为空',
					icon:'error',
					duration:2000
				})
			}
		},
		btnClick(){
			this.iconClickShow=false
		},
		change(e) {
		  this.selectList.forEach(v=>{
			  if(v.xh==e){
				  this.baseFormData.khyh=v.zdz
				  this.iconClickShow=false
			  }
		  })
		},
		yhChange(e){
			console.log(127,e)
			this.khyhitems.forEach(v=>{
				if(v.text==e){
					this.baseFormData.khzh=v.text
					this.baseFormData.khzhxh=v.xh
				}
			})
		},
		// 获取选择的地区
		handleGetRegion(region) {
			console.log(12, region);
			if (String(region[2].dicvalue).length == 6) {
				this.baseFormData.yhkxzqh = region[2].dicvalue;
			}
			this.region = region;
		},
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
					yhkxzqh:this.baseFormData.yhkxzqh,
					zjyxqlx: this.baseFormData.zjyxqlx,
					zjsxrq: this.baseFormData.zjsxrq,
					zjsxrq2: this.baseFormData.zjsxrq2,
					khyh:this.baseFormData.khyh,
					yhzh:this.baseFormData.yhzh,
					zcfs:'wx_xcx'
				}).then(async res1 => {
					await this.$api.login({ openid: this.$store.getters['moduleLogin/getOpenid'] }).then(async res2 => {
						//保存token
						await this.$store.commit('moduleLogin/setToken', res2.token);
						await this.$store.commit('moduleLogin/setLogin', true);
						await this.$api.getLoginedUserInfo().then(async res3 => {
							res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
							await this.$store.commit('moduleGrInfo/setGrInfo', res3);
							await this.$http.post('/model/application/saveShareProfitInfo',{}).then(async res4=>{
								await this.$api.getLoginedUserInfo().then(async res5 => {
									res5.userinfo.dqdwlb = res5.dwinfo.dwlb;
									await this.$store.commit('moduleGrInfo/setGrInfo', res5);
									await uni.switchTab({
										url: '/pages/index/index'
									});
								})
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
/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
.custom-input-wrapper /deep/ input {
	font-size: 16px;
	/* 设置为需要的字体大小 */
}
.custom-input-wrapper-picker /deep/ input {
	background-color: #fff;
}
.mask{
	width: 100vw;
	height: 100vh;
	overflow: hidden;
	background: rgba(0, 0, 0, 0.2);
	z-index: 900;
	position: fixed;
	top: 0;
	left: 0;
	.mask-wrap{
		padding: 16px;
		width: 90%;
		max-width: 350px;
		height: auto;
		background-color: #fff;
		position: absolute;
		z-index: 1;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		border-radius: 5px;
		.mask-btn{
			display: flex;
			justify-content: center;
			width: 100%;
			margin: 16px 0;
		}
		.mask-content{
			display: flex;
			justify-content: center;
			width: 100%;
			margin: 16px 0;
		}
	}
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
