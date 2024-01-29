<template>
	<view class="content">
		<uni-section title="请上传图片进行分析" type="line">
			<view class="example-body">
				<uni-file-picker ref="uploadimg" limit="1" file-mediatype="image" @select="selectImg"></uni-file-picker>
			</view>
		</uni-section>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tempFilePaths: '',
				ywbh:''
			};
		},
		onLoad() {

		},
		onShow() {

		},
		methods: {
			selectImg(e) {
				console.log(e)
				if (e.tempFiles[0].size<(1024*1024*10)) {
					if(e.tempFiles[0].image.width>=15&&e.tempFiles[0].image.width<=8192&&e.tempFiles[0].image.height>=15&&e.tempFiles[0].image.height<=8192){
						this.tempFilePaths = e.tempFilePaths[0]
					}else{
						uni.showToast({
							title:'图片宽高应在15-8192之间',
							icon:'error',
							duration:3000
						})
						this.$refs.uploadimg.clearFiles()
					}
				} else {
					uni.showToast({
						title:'图片大小应小于10M',
						icon:'error',
						duration:3000
					})
					this.$refs.uploadimg.clearFiles()
				}
			},
		}
	};
</script>

<style lang="scss" scoped>
	.example-body {
		padding: 10px;
		padding-top: 0;
	}
</style>