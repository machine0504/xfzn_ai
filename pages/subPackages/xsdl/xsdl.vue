<template>
	<view class="content">
		<button class="share-btn" @click="submit" v-if="isdl==0">签字确认</button>
		<button open-type="share" class="share-btn" v-else>邀请微信好友</button>
<!-- 		<button @click="exitMiniProgram">按钮退出测试</button> -->
		<Signature ref="sig" v-model="signval"></Signature>
	</view>
</template>
<script>
	import Signature from '@/components/sin-signature/sin-signature.vue'
	import {svgToPng} from './img.js'
	export default{
		data(){
			return{
				grInfo:null,
				xsdldwxh:'',// 销售代理的单位序号
				xsdlgrxh:'',//  销售代理的个人序号
				xldlname:'',
				isdl:0,
				ywbh:'',
				signval:''
			}
		},
		components:{
			Signature,
		},
		onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if(this.grInfo.grqch != this.grInfo.zjhm){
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
					})
				})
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
			async onShareAppMessage() {
				return {
					title:`[${this.xldlname}]邀请您加入幸福智能`,
					path: `/pages/subPackages/login/authorize?xsdldwxh=${this.xsdldwxh}&xsdlgrxh=${this.xsdlgrxh}`,
					imageUrl:'../../../static/logo.png',
					content:'幸福智能,人人都是创新者'
				}
			},
			async submit(){
				// uni.navigateTo({
				// 	url:`/pages/subPackages/xsdl/sign?ywbh=${this.ywbh}`
				// })
				let s = await this.$refs.sig.getSyncSignature();
				console.log('组件版本', this.$refs.sig.VERSION);
				console.log('签名数据', s);
				console.log(this.signval)
				// svgToPng(s, (pngBase64) => {
				//   if (pngBase64) {
				// 	console.log('转换成功，PNG的base64：', pngBase64);
				//   } else {
				// 	console.error('转换失败');
				//   }
				// });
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
<style lang="scss" scoped>
	.content{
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
</style>