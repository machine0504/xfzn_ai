<template>
	<view class="content">
		<view class="title">
			<uni-section class="mb-10" title="销售代理协议概述:" type="line" titleFontSize="18px"></uni-section>
			<view style="letter-spacing: 2px;font-weight: bold;">尊敬的用户:</view>
			<view style="text-indent: 32px;letter-spacing: 2px;margin-top: 8px;">本平台提供人工智能产品服务,您成为销售代理之后,可以通过'一键分享'功
能把小程序分享给微信新用户,平台将自动把您视为新用户的推荐人;新用户在本平台
的支付的任何服务费用将会按<text style="color: #4baffe;">一定比例分账到您的银行账户</text>;持续为您产生收益。</view>
		</view>
		<view class="btn">
			<view class="" style="margin-top: 8px;">
				<text style="text-indent: 32px;letter-spacing: 2px;">如需了解本协议详细内容,请点击'预览协议'按钮</text>
			</view>
			<button class="title-btn" @click="previewPdf">预览协议</button>
			<view class="" style="margin-top: 8px;">
				<text style="text-indent: 32px;letter-spacing: 2px;">如需下载本协议,请点击'长按复制'按钮,在浏览器中打开</text>
			</view>
			<button class="title-btn" @longpress.stop="copy">长按复制</button>
		</view>
		<button class="share-btn" @click="signFn" v-if="isdl==0">签字确认</button>
		<button open-type="share" class="share-btn" v-else>一键分享</button>
<!-- 		<button @click="exitMiniProgram">按钮退出测试</button> -->
		<Signature ref="sig" v-model="signval"></Signature>
		<uni-popup ref="popup" :is-mask-click="false">
		  <view class="popup-content">
			<view class="wrap">
				<text class="wxts">温馨提示</text>
				<text class="gs">感谢您选择幸福智能!</text>
				<view class="ms">我们对您的个人信息处理将严格按照法律法规进行，为了更好地保障您的合法权益，请您在使用我们的服务前，务必审慎阅读并充分理解<view class="link" @click="previewPdf">销售代理协议</view>的所有条款。</view>
				<text class="zy">【请您注意】点击“同意”即表示您已充分阅读、理解并接受上述协议的全部内容。</text>
				<view class="btns">
					<view class="disagree" @click="closePopup">
						不同意
					</view>
					<view class="agree" @click="submit">
						同意
					</view>
				</view>
			</view>
		  </view>
		</uni-popup>
	</view>
</template>
<script>
	import Signature from '@/components/sin-signature/sin-signature.vue'
	export default{
		data(){
			return{
				grInfo:null,
				xsdldwxh:'',// 销售代理的单位序号
				xsdlgrxh:'',//  销售代理的个人序号
				xldlname:'',
				isdl:0,
				ywbh:'',
				signval:'',
				xsdlUrl:''
			}
		},
		components:{
			Signature,
		},
		onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if(this.grInfo.grqch != this.grInfo.zjhm){
				//是否开通入驻
				if(this.grInfo.dwinfo.isrz=='1'){
					this.isdl=this.grInfo.dwinfo.isdl
					if(this.grInfo.dwinfo.dwlb=='有房家庭'){
						this.xldlname=this.grInfo.grqch
					}else{
						this.xldlname=this.grInfo.dwinfo.dwqch
					}
					this.xsdldwxh=this.grInfo.dwinfo.dwxh
					this.xsdlgrxh=this.grInfo.grxh
					this.$http.post('/business/dxxy/create',{}).then(res=>{
						this.ywbh=res.ywbh
						this.$http.post('/iinewExport/xswtxy',{
							ywbh:this.ywbh
						}).then(res1=>{
							console.log(res1)
							if(res1.zjlj){
								this.xsdlUrl=res1.zjlj
							}
						})
					})
				}else{
					uni.showModal({
						title:'提示',
						content:'开通销售代理需先开通分账入驻功能',
						cancelText:'取消',
						confirmText:'前往',
						success: (resp) => {
							if(resp.confirm){
								uni.navigateTo({
									url:'/pages/subPackages/grinfo/fzinfo'
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}
			}else{
				uni.showModal({
					title:'提示',
					content:'请先完善个人实名信息',
					showCancel:false,
					success(res) {
						if(res.confirm){
							uni.navigateTo({
								url:'/pages/subPackages/grinfo/idcard'
							})
						}
					}
				})
			}
		},
		onReady() {
			if(this.isdl){
				uni.showShareMenu({
					title:`[${this.xldlname}]邀请您加入幸福智能`,
					path: `/pages/subPackages/login/authorize?xsdldwxh=${this.xsdldwxh}&xsdlgrxh=${this.xsdlgrxh}`,
					imageUrl:'../../../static/logo.png',
					content:'幸福智能,人人都是创新者'
				})
			}
		},
		methods:{
			closePopup(){
				this.$refs.popup.close()
			},
			copy(){
				uni.setClipboardData({
					data: this.xsdlUrl,
					success: () => {
						uni.showToast({
							title:'协议地址已复制',
							icon:'success',
							duration:2000
						})
						// uni.showModal({
						// 	title: '提示',
						// 	content: '协议地址已复制',
						// 	showCancel: false,
						// 	success: (res) => {
						// 		if (res.confirm) {
						// 			uni.navigateBack()
						// 		}
						// 	}
						// })
					}
				})
			},
			previewPdf(){
				uni.downloadFile({
					url: this.xsdlUrl,
					success: res => {
						var filePath = res.tempFilePath;
						uni.openDocument({
							filePath: filePath,
							success: res1 => {
								uni.showToast({
									title: res1,
									duration: 3000
								})
							},
							fail: err1 => {
								uni.showToast({
									title: err1,
									icon: 'error',
									duration: 3000
								})
							}
						});
					},
					fail: err => {
						uni.showToast({
							title: err,
							icon: 'error',
							duration: 3000
						})
					}
				});
			},
			async onShareAppMessage() {
				console.log(12,this.xsdldwxh,this.xsdlgrxh)
				return {
					title:`[${this.xldlname}]邀请您加入幸福智能`,
					path: `/pages/subPackages/login/authorize?xsdldwxh=${this.xsdldwxh}&xsdlgrxh=${this.xsdlgrxh}`,
					imageUrl:'../../../static/logo.png',
					content:'幸福智能,人人都是创新者'
				}
			},
			signFn(){
				this.$refs.popup.open();
			},
			async submit(){
				this.$refs.popup.close();
				// uni.navigateTo({
				// 	url:`/pages/subPackages/xsdl/sign?ywbh=${this.ywbh}`
				// })
				let s = await this.$refs.sig.getSyncSignature();
				console.log('组件版本', this.$refs.sig.VERSION);
				console.log('签名数据', s);
				console.log(this.signval)
				if(s){
					await this.$http.post('/iinew/file/uploadAndCreateHd',{
						imgdata:s.split(',')[1],
						ywbh:this.ywbh,
						wjmc:'电子签名',
						suffix:'svg'
					}).then(async res0=>{
						await this.$http.post('/business/dxxy/saveData',{
							ywbh:this.ywbh
						}).then(async res=>{
							await this.$api.getLoginedUserInfo().then(async res3 => {
								res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
								await this.$store.commit('moduleGrInfo/setGrInfo', res3);
								await uni.showModal({
									title:'提示',
									content:'销售代理开通成功',
									showCancel:false,
									success: (res4) => {
										if(res4.confirm){
											uni.switchTab({
												url:'/pages/index/index'
											})
										}
									}
								})
							});
						})
					})
				}
			},
			exitMiniProgram(){
				uni.exitMiniProgram()
			}
		}
	}
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
	.content{
		.title{
			padding: 16px;
		}
		.btn{
			padding: 16px;
			.title-btn{
				width: 120px;
				height: 40px;
				background-color: #4baffe;
				border-radius: 10px;
				color: white;
				font-size: 16px;
				text-align: center;
				line-height: 40px;
				margin: 16px 0;
				margin-left: calc(50vw - 68px);
			}
		}
		.share-btn{
			// display: flex;
			// justify-content: center;
			// align-items: center;
			width: 200px;
			height: 40px;
			background-color: #4baffe;
			border-radius: 10px;
			color: white;
			font-size: 16px;
			text-align: center;
			line-height: 40px;
			position: fixed;
			bottom: 30px;
			left: calc(50vw - 100px);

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
				  color: #000000;
				  width: 50%;
			  }
			  .agree{
				  font-size: 18px;
				  font-weight: bold;
				  text-align: center;
				  height: 32px;
				  line-height: 32px;
				  color: #1989fa;
				  width: 50%;
			  }
		  }
	  }
	}
</style>