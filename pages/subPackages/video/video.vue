<template>
	<view class='video-page'>
		<view class='video-title'>
			<view class='video-title-btn'>贺卡成片</view>
		</view>
		<view class='video-input'>
			<view class='video-input-title'>视频文本描述</view>
			<view  class='video-input-info'>
				<textarea  v-model='str' maxlength='200' placeholder-style="color:#5b5b5b;font-size:22rpx" placeholder="请输入视频描述" />
				<view class='video-input-icon'>
					<text >{{str.length }}/200</text>
					<text  class='video-input-icon-text'>|</text>
					<view @click="strdelete"><image   src="../../../static/laji.jpg" mode="scaleToFill" style="width: 23rpx;height: 22rpx;"></image></view>
					
				</view>
			</view>
		</view>
		<view class='video-image'>
			<view class='video-input-title'>上传视频参考图</view>
			<view class='video-input-file' >
				<view class='video-input-file-add' @click='changefile'>
					<view class='video-input-file-image'>
						<image src="../../../static/add.jpg" mode="scaleToFill" style="width: 39rpx;height: 38rpx;"></image>
					</view>
					<view class='video-input-file-text'>
						点击上传参考图
					</view>
				</view>
				<view v-for='item in imglist' :key='item.uuid' class='imgage-list-item'></view>
				
				
			</view>
		</view>
		<view class='video-bottom-button'>
			<button @click='createVideo'>生成视频</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				stringlength:0,
				str:'',
				imglist:[],
				fileinfo:[]
			}
		},
		async onLoad() {
			  this.$http.post('/iinew/file/getZjlbByYwdyxh',{ywdyxh:"30010114"}).then(res=>{
				  this.fileinfo = res
			  })
		},
		methods: {
			strdelete(){
				this.str = ''
			},
			
			changefile(){
				let that = this
				uni.chooseImage({
					sourceType: ['album', 'camera'], //从相册、相机
					success: (chooseImageRes) => {
						console.log(chooseImageRes)
						const tempFilePaths = chooseImageRes.tempFilePaths;
						uni.getFileSystemManager().readFile({
							filePath: tempFilePaths[0],
							encoding: 'base64',
							success: (base64Res) => {
								let imgbase64 = 'data:image/jpeg;base64,' + base64Res.data;
								console.log('图片的Base64:', this.imgbase64);
								that.$http.post('/iinew/file/uploadAndCreateHd',{imgdata:imgbase64,ywdyxh:"30010114",ywxlxh:'30010280',wjmc:this.fileinfo[0].wjmc})
							},
							fail: (err) => {
								uni.showToast({
									title: '转换Base64失败',
									icon: 'none',
									duration: 3000
								})
							},
						})
					
					}
				});
				
			},
			select(e){
				console.log(e)
			},
			createVideo(){
				uni.redirectTo({
					url:'/pages/subPackages/video/videoedit'
				})
				if(this.str.length == 0 ){
					uni.showToast({
						title:'请先填写视频文本描述!',
						icon:'error',
						duration:3000
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
.video-page{
	background: #ffffff;
	height: 100vh;
	width: 100vw;
	position: relative;
	.video-title{
		height: 90rpx;
		width: 100vw;
		display: flex;
		align-items: center;
		 box-shadow: 0px -5px 10px rgba(0, 0, 0, 0.3);
		 padding-left: 22rpx;
		 padding-right: 22rpx;
		.video-title-btn{
			width: 124rpx;
			height: 49rpx;
			background: #f2f2f2;
			color: #333333;
			border-radius: 20rpx;
			font-size: 22rpx;
			text-align: center;
			line-height: 49rpx;
		
			
		}
	}
	.video-input{
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;
		.video-input-title{
			font-size:22rpx;
			color: #0b0b0b;
		}
		.video-input-info{
			width: 100%;
			position: relative;
			textarea{
				padding-left: 20rpx;
				padding-right: 20rpx;
				padding-top: 28rpx;
				padding-bottom: 28rpx;
				box-sizing: border-box;
				height: 252rpx;
				width: 100%;
				background: #f5f6fa;
				margin-top: 20rpx;
				border-radius: 10rpx;
				color: #000000;
				font-size: 22rpx;
			}
			.video-input-icon{
				position: absolute;
				bottom: 28rpx;
				right: 20rpx;
				font-size: 20rpx;
				height: 30rpx;
				display: flex;
				align-items: center;
				color: #5b5b5b;
				z-index: 10000;
			}
			.video-input-icon-text{
				margin-left: 16rpx;
				margin-right: 16rpx;
			}
		}
	}
    .video-bottom-button{
		 position: absolute;
		 bottom: 245rpx;
		 height: 80rpx;
		 padding-left: 60rpx;
		 padding-right: 60rpx;
		 width: 100%;
		 box-sizing: border-box;
		 button{
			height: 100%;
			 width: 100%;
			 text-align: center;
			 background: #8974ff;
			 border-radius: 20rpx;
			 color:#ffffff;
			 font-size: 28rpx;
			 line-height: 80rpx;
			 letter-spacing: 2rpx;
		 }
	 }
    .video-image{
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;
		.video-input-title{
			font-size:22rpx;
			color: #0b0b0b;
		}
		.video-input-file{
			padding-top: 10rpx;
			padding-bottom: 28rpx;
			width: 100%;
			margin-top: 20rpx;
			border-radius: 10rpx;
			color: #000000;
			font-size: 22rpx;
			display: flex;
			flex-wrap: wrap;
			.imgage-list-item{
				width: 200rpx;
				height: 200rpx;
				background: #f5f6fa ;
				margin-right: 10rpx;
				margin-bottom: 10rpx;
				
			}
			.video-input-file-add{
				padding-top: 50rpx;
				box-sizing: border-box;
				width: 200rpx;
				height: 200rpx;
				background: #f5f6fa ;
				border-radius: 10rpx;
				margin-right: 10rpx;
				
				
				.video-input-file-image{
					width: 100%;
					height:50rpx;
					justify-content: center;
					display: flex;
					align-items: center;
				}
				.video-input-file-text{
					color: #9a9a99;
					font-size: 20rpx;
					width: 100%;
					text-align: center;
					margin-top: 10rpx;
				}
			}
		}
	}
}


</style>
