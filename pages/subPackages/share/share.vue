<template>
	<view class="main" style="padding: 0 12px;">
		<button open-type="share" class="share-btn">一键分享</button>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				grInfo:null,
				xsdldwxh:'',// 销售代理的单位序号
				xsdlgrxh:'',//  销售代理的个人序号
				xldlname:'',
			}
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
		methods:{
			async onShareAppMessage() {
				return {
					title:`[${this.xldlname}]邀请您加入${this.$com.xcxName()}`,
					path: `/pages/subPackages/login/authorize?xsdldwxh=${this.xsdldwxh}&xsdlgrxh=${this.xsdlgrxh}`,
					imageUrl:'../../../static/logo.png',
					content:`${this.$com.xcxName()},人人都是创新者`
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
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
</style>