<template>
	<view class="page-view">
		<view class="img-result-view">
			<view class="img-view" @click="previewImage">
				<image :src="imgsrc" mode="aspectFit"></image>
			</view>
			<view class="result-view">
				<view class="result-item">
					<text class="t">识别结果</text>
				</view>
				<view class="result-item">
					<view class="l" style="font-weight: 500;">菜品名称</view>
					<view class="r" style="font-weight: 500;">热量(大卡/100g)</view>
				</view>
				<view class="result-item">
					<view class="l">佳肴</view>
					<view class="r">500 <image src="@/static/kll.png" mode="scaleToFill"></image></view>
				</view>
			</view>
		</view>
		<view class="btns-view">
			<button class="fww-btn-primary btn-item" type="primary" @click="chooseImage">
				<uni-icons type="upload" size="18" color="#ffffff" style="margin-right: 2px;"/> 上传菜品
			</button>
			<button class="fww-btn-success btn-item" type="success">
				<uni-icons type="redo" size="18" color="#ffffff" style="margin-right: 2px;"/> 分享好友
			</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			imgsrc:'https://img.zcool.cn/community/01c26957a43b820000012e7e8a9e2d.jpg@1280w_1l_2o_100sh.jpg',
		};
	},
	methods:{
		chooseImage(){
			console.log(123)
			uni.chooseImage({
				count:1,
				extension:['jpg','png','bmp'],
				success:(res)=>{
					if(res.tempFiles&&res.tempFiles[0]){
						let file = res.tempFiles[0];
						if(file.size>4194304){
							console.log(file.size,4194304,file.size>4194304)
							this.$com.showToast('图片大小不能超过4M')
							return false
						}
						this.imgsrc = file.path;
					}
				}
			})
		},
		previewImage(){
			uni.previewImage({
				urls:[this.imgsrc]
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.page-view {
	width: 100%;
	height: 100vh;
	position: relative;
	overflow: hidden;
	padding:10px;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
}
.img-result-view{
	width: 100%;
	flex: 1;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	.img-view{
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		flex: 1;
		max-height: 600px;
		image{
			width: 100%;
			height: 100%;
			border-radius: 4px;
		}
	}
	.result-view{
		width: 100%;
		padding: 10px;
		background-color: #fff;
		border-radius: 4px;
		box-sizing: border-box;
		min-height: 140px;
		margin-top: 20px;
		.result-item{
			display: flex;
			justify-content: space-between;
			align-items: center;
			.t{
				font-size: 18px;
				color: $primary;
				line-height: 40px;
			}
			.l{
				flex: 1;
				margin-right: 8px;
				display: flex;
				justify-content: center;
				align-items: center;
				min-height: 40px;
			}
			.r{
				flex: 1;
				margin-left: 8px;
				display: flex;
				justify-content: center;
				align-items: center;
				min-height: 40px;
				flex-wrap: nowrap;
				image{
					width: 20px;
					height: 20px;
					margin-left: 6px;
				}
			}
		}
	}
}
.btns-view{
	width: 100%;
	padding-top: 10px;
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 15px;
	.btn-item{
		flex: 1;
		margin: 0 10px;
	}
}
</style>
