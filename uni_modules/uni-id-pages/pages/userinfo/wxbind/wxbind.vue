<!-- 账号注册页 -->
<template>
	<view class="uni-content">
		<!-- 顶部文字 -->
		<text class="title">完善个人信息</text>
		<text class="tip">微信首次登录将需要完善个人基本信息</text>
		<uni-forms ref="form" :value="formData" :rules="rules" validate-trigger="submit" err-show-type="toast">
			<view class="wxphone">
				<button class="wxbtn" type="primary" @click="ocrSfz">证照识别</button>
			</view>
			<uni-forms-item name="grqch" required>
				<uni-easyinput :inputBorder="false" :focus="focusgrqch" @blur="focusgrqch = false"
					class="input-box" placeholder="请输入姓名" v-model="formData.grqch" trim="both"/>
			</uni-forms-item>
			<uni-forms-item name="zjhm" required>
				<uni-easyinput :inputBorder="false" :focus="focuszjhm" @blur="focuszjhm = false"
					class="input-box" placeholder="请输入居民身份证号码" v-model="formData.zjhm" trim="both" />
			</uni-forms-item>
			<view class="wxphone" style="margin-top: -16px;">
				<button class="wxbtn" type="primary" open-type="getPhoneNumber" @getphonenumber="bindMobileByMpWeixin">一键获取</button>
			</view>
			<uni-forms-item name="lxdh" required>
				<uni-easyinput :inputBorder="false" :focus="focuslxdh" @blur="focuslxdh = false"
					class="input-box" placeholder="请输入手机号码" v-model="formData.lxdh" trim="both" />
			</uni-forms-item>
			<button class="uni-btn" type="primary" @click="submit">绑定</button>
			<button @click="navigateBack" class="uni-btn" type="warn">返回</button>
		</uni-forms>
	</view>
</template>

<script>
	import rules from './validator.js';
	import mixin from '@/uni_modules/uni-id-pages/common/login-page.mixin.js';
	import config from '@/uni_modules/uni-id-pages/config.js'
	import {
		store,
		mutations
	} from '@/uni_modules/uni-id-pages/common/store.js'
	export default {
		mixins: [mixin],
		data() {
			return {
				formData: {
					grqch: "",
					zjhm: "",
					zjlb:"居民身份证",
					openid:"",
					lxdh:'',
					invitationCode:''
				},
				rules,
				focusgrqch: false,
				focuszjhm: false,
				focuslxdh:false
			}
		},
		onLoad(option) {
			this.formData.openid=option.openid
			if(option.invitationCode){
				this.formData.invitationCode=option.invitationCode
			}
		},
		onReady() {
			this.$refs.form.setRules(this.rules)
		},
		onShow() {
			// #ifdef H5
			document.onkeydown = event => {
				var e = event || window.event;
				if (e && e.keyCode == 13) { //回车键的键值为13
					this.submit()
				}
			};
			// #endif
		},
		methods: {
			/**
			 * 触发表单提交
			 */
			ocrSfz(){
				uni.chooseImage({
					count: 1, // 选择图片的数量，默认为1
					sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
					success: (res) => {
					  // tempFilePath可以作为img标签的src属性显示图片
					  const tempFilePath = res.tempFilePaths[0];
						// 使用uni.getFileSystemManager().readFile将图片转为Base64
						/*仅小程序能用*/
						uni.getFileSystemManager().readFile({
						  filePath: tempFilePath,
						  encoding: 'base64',
						  success: (base64Res) => {
							const base64Data = 'data:image/jpeg;base64,' + base64Res.data;
							console.log('图片的Base64:', base64Data);
							// 如果需要将Base64格式的图片显示在页面上，可以将imgPath替换为Base64数据
							// this.imgPath = base64Data;
							this.http.post('/textorc/idcardOrc',{
								idcardstr:base64Res.data
							},{
								//不加密
								noencry:true
							}).then(res=>{
								this.formData.grqch=res.name.result
								this.formData.zjhm=res.idcard_number.result
							})
						  },
						  fail: (err) => {
							uni.showToast({
								title:'转换Base64失败',
								icon:'none',
								duration:3000
							})
						  },
						});
					},
				})
			},
			async bindMobileByMpWeixin(e) {
				console.log(e)
				if (e.detail.errMsg == "getPhoneNumber:ok") {
					await this.http.get('/user/get/phone/code',{
						code:e.detail.code
					}).then(res=>{
						this.formData.lxdh=res
					})
				}
			},
			async submit() {
				if(this.$refs.form.validate()){
					await this.http.post('/call/adi/common',{
						type:'get',
						param:{
							real_name:this.formData.grqch,
							id_card:this.formData.zjhm
						},
						path:'/yzh-sfzsmyz'
					}).then(async res=>{
						await this.http.post('/user/assignWxUserToLxdh',this.formData,{noencry:true}).then(async res1=>{
							await this.http.post('/user/login',{openid:this.formData.openid}).then(async res2=>{
								await mutations.loginSuccess(res2)
								await this.http.get('/user/get/vip/info').then(res3=>{
									if(!res3.isVip){
										uni.navigateTo({
											url:'/pages/ucenter/user-plus/user-plus'
										})
									}
								})
							})
						})
					})
				}
			},
			navigateBack() {
				uni.navigateBack()
			},
		}
	}
</script>

<style lang="scss">
	@import "@/uni_modules/uni-id-pages/common/login-page.scss";

	@media screen and (max-width: 690px) {
		.uni-content {
			margin-top: 15px;
			height: 100%;
			background-color: #fff;
		}
	}

	@media screen and (min-width: 690px) {
		.uni-content {
			padding: 30px 40px 60px;
			max-height: 100%;
		}

		.link-box {
			/* #ifndef APP-NVUE */
			display: flex;
			/* #endif */
			flex-direction: row;
			justify-content: space-between;
			margin-top: 10px;
		}

		.link {
			font-size: 12px;
		}
	}

	.uni-content ::v-deep .uni-forms-item__label {
		position: absolute;
		left: -15px;
	}

	button {
		margin-top: 15px;
	}
	.tip {
		margin-top: -15px;
		margin-bottom: 20px;
	}
	.wxphone{
		position: relative;
		width: 100%;
		height: 50px;
		.wxbtn{
			position: absolute;
			min-width: 80px;
			right: 0;
			top: 0;
			width:25%;
			height: 30px;
			font-size: 12px;
			// margin-bottom: 12px;
		}
	}
</style>
