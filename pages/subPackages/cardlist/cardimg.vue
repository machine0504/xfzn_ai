<template>
	<view class="content" v-if="isShow">
		<image :src="imgurl" mode="aspectFit" style="width: 100%;height: 100vh;"></image>
		<view class="btn">
			<view class="wrap">
				<button class="save-btn" @click="saveFn">
					<uni-icons type="download-filled" size="16" color="#ffffff" />保存本地
				</button>
				<button class="edit-btn" @click="canvasFn">
					<uni-icons type="checkbox-filled" size="16" color="#ffffff" />编辑文字
				</button>
				<button class="share-btn" open-type="share">
					<uni-icons type="redo-filled" size="16" color="#ffffff" />分享好友
				</button>
			</view>
			<!-- <canvas style="width: 100vw; height: 100vh;" canvas-id="firstCanvas" id="firstCanvas"></canvas> -->
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isShow:false,
				imgurl: '',
				zgmc:'',
				ywbh:''
			}
		},
		onShow() {
			console.log(11)
		},
		onShareAppMessage() {
			return{
				title:`${this.$com.xcxName()}-贺卡生图`,
				path:`/pages/subPackages/cardlist/cardimg?ywbh=${this.ywbh}`
			}
		},
		async onLoad(option) {
			await this.$onLaunched
			//获取详情
			await this.$http.post('/iinew/business/queryAiBusinessInfo',{ywbh:option.ywbh}).then(async res=>{
				this.ywbh=option.ywbh
				this.imgurl = res.zjlj;
				this.zgmc = res.zgmc;
				this.isShow = true;
			})
			// this.imgurl = option.imgurl
			// console.log(this.imgurl)
			// this.zgmc=option.zgmc
		},
		methods:{
			canvasFn(){
				uni.navigateTo({
					url:`/pages/subPackages/cardlist/canvasset?imgurl=${this.imgurl}&zgmc=${this.zgmc}`
				})
			},
			saveFn(){
				// let that =this
				// uni.getImageInfo({
				// 	src:that.imgurl,
				// 	success: (res) => {
				// 		console.log(res)
				// 		var ctx = uni.createCanvasContext("firstCanvas") // 使用画布创建上下文 图片
				// 		ctx.drawImage(res.path, 0, 0, 300,423) // 设置图片坐标及大小，括号里面的分别是（图片路径，x坐标，y坐标，width，height）
				// 		ctx.setFontSize(12) //设置字体大小，默认10
				// 		ctx.setFillStyle('#fff') //文字颜色：默认黑色
				// 		ctx.setTextAlign('center')//文本水平居中
				// 		ctx.fillText('名字', 68, 170); //文字内容、x坐标，y坐标
				// 		// ctx.setFontSize(8) //设置字体大小，默认10
				// 		// ctx.fillText('2022-08-26').format("YYYY"), 190, 352); //文字内容、x坐标，y坐标
				// 		ctx.save(); //保存
				// 		ctx.draw() //绘制
				// 		uni.canvasToTempFilePath({
				// 			destWidth:300,
				// 			destHeight:423,
				// 			canvasId:'firstCanvas',
				// 			success: (res1) => {
				// 				console.log(res1)
				// 			},
				// 			fail: (err1) => {
				// 				console.log(err1)
				// 			}
				// 		})
				// 	}
				// })
				uni.downloadFile({
					url:this.imgurl,
					success: (res) => {
						console.log(res)
						uni.saveImageToPhotosAlbum({
							filePath:res.tempFilePath,
							success: (res1) => {
								uni.showModal({
									title:'温馨提示',
									content:'保存成功,请在相册查看',
									showCancel:false,
									success: (response) => {
										if(response.confirm){
											uni.navigateBack()
										}
									}
								})
							},
							fail: (err1) => {
								uni.showToast({
									title:'保存失败',
									icon:'error',
									duration:1500
								})
							}
						})
					},
					fail: (err) => {
						uni.showToast({
							title:'下载失败',
							icon:'error',
							duration:1500
						})
					}
				})
			},
			// shareFn(){
			// 	uni.downloadFile({
			// 		url:this.imgurl,
			// 		success: (res) => {
			// 			console.log(res)
			// 			wx.showShareImageMenu({
			// 				path:res.tempFilePath,
			// 				success: (res1) => {
			// 					uni.showToast({
			// 						title:'分享成功',
			// 						duration:1500
			// 					})
			// 					uni.navigateBack()
			// 				},
			// 				fail: (err1) => {
			// 					uni.showToast({
			// 						title:'分享失败',
			// 						icon:'error',
			// 						duration:1500
			// 					})
			// 				}
			// 			})
			// 		},
			// 		fail: (err) => {
			// 			uni.showToast({
			// 				title:'下载失败',
			// 				icon:'error',
			// 				duration:1500
			// 			})
			// 		}
			// 	})
			// }
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		width: 100vw;
		height: 100vh;
		background-color: #000;
		.btn{
			position: fixed;
			bottom: 36px;
			width: 100%;
			.wrap{
				display: flex;
				justify-content: space-around;
				width: 100%;
				.save-btn{
					width: 100px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4baffe;
					color: #fff;
					font-weight: 400;
					font-size: 14px;
				}
				.edit-btn{
					width: 100px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #f0ad4e;
					color: #fff;
					font-weight: 400;
					font-size: 14px;
				}
				.share-btn{
					width: 100px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4cd964;
					color: #fff;
					font-weight: 400;
					font-size: 14px;
				}
			}
		}
	}
</style>