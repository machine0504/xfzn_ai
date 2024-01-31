<template>
	<view class="content">
			<canvas style="width: 100vw; height: 100vh;" canvas-id="firstCanvas" id="firstCanvas"></canvas>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgurl: '',
				zgmc:''
			}
		},
		onShow() {
			uni.getSystemInfo({
				success: (res)=> {
					let width=res.windowWidth
					let height=res.windowHeight
					let that =this
					uni.getImageInfo({
						src:that.imgurl,
						success: (res) => {
							console.log(res)
							var ctx = uni.createCanvasContext("firstCanvas") // 使用画布创建上下文 图片
							ctx.drawImage(res.path, (width-res.width)/2, (height-res.height)/2, res.width,res.height) // 设置图片坐标及大小，括号里面的分别是（图片路径，x坐标，y坐标，width，height）
							ctx.setFontSize(12) //设置字体大小，默认10
							ctx.setFillStyle('#fff') //文字颜色：默认黑色
							ctx.setTextAlign('center')//文本水平居中
							ctx.fillText(that.zgmc, 68, 170); //文字内容、x坐标，y坐标
							// ctx.setFontSize(8) //设置字体大小，默认10
							// ctx.fillText('2022-08-26').format("YYYY"), 190, 352); //文字内容、x坐标，y坐标
							ctx.save(); //保存
							ctx.draw() //绘制
							uni.canvasToTempFilePath({
								destWidth:300,
								destHeight:423,
								canvasId:'firstCanvas',
								success: (res1) => {
									console.log(res1)
								},
								fail: (err1) => {
									console.log(err1)
								}
							})
						}
					})
				}
			})
		},
		onLoad(option) {
			this.imgurl = option.imgurl
			this.zgmc= option.zgmc
		},
		methods:{
			saveFn(){
				uni.downloadFile({
					url:this.imgurl,
					success: (res) => {
						console.log(res)
						uni.saveImageToPhotosAlbum({
							filePath:res.tempFilePath,
							success: (res1) => {
								uni.showToast({
									title:'保存成功',
									duration:1500
								})
								uni.navigateBack()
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
			shareFn(){
				uni.downloadFile({
					url:this.imgurl,
					success: (res) => {
						console.log(res)
						wx.showShareImageMenu({
							path:res.tempFilePath,
							success: (res1) => {
								uni.showToast({
									title:'分享成功',
									duration:1500
								})
								uni.navigateBack()
							},
							fail: (err1) => {
								uni.showToast({
									title:'分享失败',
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
			}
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
					width: 150px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4baffe;
					color: #fff;
					font-weight: 400;
				}
				.share-btn{
					width: 150px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4cd964;
					color: #fff;
					font-weight: 400;
				}
			}
		}
	}
</style>