<template>
	<view class="content">
		<image :src="imgurl" mode="aspectFit" style="width: 100%;height: 100%;"></image>
		<view class="btn">
			<view class="wrap">
				<button class="save-btn" @click="saveFn">
					<uni-icons type="download-filled" size="16" color="#ffffff" />保存本地
				</button>
				<button class="share-btn" open-type="share">
					<uni-icons type="redo-filled" size="16" color="#ffffff" />分享好友
				</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgurl: ''
			}
		},
		onShow() {

		},
		onLoad(option) {
			this.imgurl = option.imgurl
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