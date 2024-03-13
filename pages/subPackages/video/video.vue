<template>
	<view class='video-page'>
		<!-- <view class='video-title'>
			<view class='video-title-btn'>贺卡成片</view>
		</view> -->
		<view class='video-input'>
			<button class="save-btn" @click="addstr">
				<uni-icons type="plusempty" size="16" color="#ffffff" />添加台词段落
			</button>
			<view v-for="(item,index) in strList" :key='item.str'>
				<view class='video-input-title'>台词段落{{index+1}}</view>
				<view class='video-input-info'>
					<textarea  v-model='item.str' maxlength='200' placeholder-style="color:#5b5b5b;font-size:22rpx"
						placeholder="请输入视频描述" />
					<view class='video-input-icon'>
						<text>{{item.str.length }}/200</text>
						<text class='video-input-icon-text'>|</text>
						<view @click="strdelete(index)">
							<image src="../../../static/del2.png" mode="scaleToFill"
								style="width: 23rpx;height: 22rpx;"></image>
						</view>
					</view>
				</view>
			</view>

		</view>
		<view class='video-image'>
			<view class='video-image-title'>上传参考图片</view>
			<view class='video-image-file'>
				<view class='video-image-file-add' @click='changefile'>
					<view class='video-image-file-image'>
						<image src="../../../static/add.jpg" mode="scaleToFill" style="width: 39rpx;height: 38rpx;">
						</image>
					</view>
					<view class='video-image-file-text'>
						点击上传图片
					</view>
					
					
				</view>
				<view v-for='(item,index) in imglist' :key='item.uuid' class='imgage-list-item'>
					<view @click='deleteimage(index)' class='deleteimage'><uni-icons type="closeempty" size="16"
							color="#ffffff" /></view>
					<image @click='viewImage(index)' :src="item.zjlj" mode="scaleToFill"></image>
				</view>


			</view>
		</view>
		<view class='video-image'>
			<view class='video-image-title'>上传片头(非必传)</view>
			<view class='video-image-file'>
				<view v-if="videoList.length<1" class='video-image-file-add' @click='changevideo'>
					<view class='video-image-file-image'>
						<image src="../../../static/add.jpg" mode="scaleToFill" style="width: 39rpx;height: 38rpx;">
						</image>
					</view>
					<view class='video-image-file-text'>
						点击上传视频
					</view>
					<view class='video-image-file-text'>
						支持格式:mp4,mov
					</view>
				</view>
				<view v-for='(item,index) in videoList' :key='item.uuid' class='imgage-list-item'>
					<view @click='deletevideo' class='deleteimage'><uni-icons type="closeempty" size="16"
							color="#ffffff" /></view>
					<video class='video' id="myVideo" :src="videoList[0].zjlj"
					     ></video>
				</view>
		
		
			</view>
		</view>
		<view class='video-image'>
			<view class='video-image-title'>
				数字人物选择(非必选)
				<!-- <button class="save-btn" @click="viewNumberPeople">
					放大
				</button> -->
			</view>
			<view class='video-image-file'>
				<view @click=changeImageIndex(0) :class="{'seletedImage':imageIndex==0}" class='video-image-file-add-people' >
					<view class='video-shuzi-text'>
						无
					</view>
				</view>
			<!-- 	<view @click=changeImageIndex(2)  :class="{'seletedImage':imageIndex==2}"  class='imgage-list-item-people'>
					<image src="../../../static/shuzi/chaner.jpeg" mode="scaleToFill"></image>
				</view>
				<view @click=changeImageIndex(4)  :class="{'seletedImage':imageIndex==4}"  class='imgage-list-item-people'>
					<image src="../../../static/shuzi/guanguan.jpeg" mode="scaleToFill"></image>
				</view>
				<view @click=changeImageIndex(5)  :class="{'seletedImage':imageIndex==5}"  class='imgage-list-item-people'>
					<image src="../../../static/shuzi/jiale.jpeg" mode="scaleToFill"></image>
				</view>
				<view @click=changeImageIndex(3)  :class="{'seletedImage':imageIndex==3}"  class='imgage-list-item-people'>
					<image src="../../../static/shuzi/xiaoyao.jpeg" mode="scaleToFill"></image>
				</view> -->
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
				stringlength: 0,
				str: '',
				imglist: [],
				fileinfo: [],
				ywbh: '',
				data: [],
				strList: [{
					str: ''
				}],
				imageIndex:0,
				videoList:[]
			}
		},
		async onLoad() {
			this.$http.post('/iinew/file/getZjlbByYwdyxh', {
				ywdyxh: "30010114"
			}).then(res => {
				this.fileinfo = res
			})
		},
		methods: {
			deletevideo(){
				this.$http.get('/iinew/file/delete?wjxh=' + this.videoList[0].wjxh)
				this.videoList = []
			},
			viewNumberPeople(){
				uni.previewImage({
				    urls: [
						    '../../../static/shuzi/chaner.png',
							'../../../static/shuzi/guanguan.png',
							'../../../static/shuzi/jiale.png',
							'../../../static/shuzi/xiaoyao.png',
						],
				    current: 0
				})
			},
			viewImage(index){
				uni.previewImage({
				    urls: [this.imglist[index].zjlj],
				    current: 0
				})
			},
			changeImageIndex(index){
				this.imageIndex = index
			},
			deleteimage(index) {

				this.$http.get('/iinew/file/delete?wjxh=' + this.imglist[index].wjxh)
				this.imglist.splice(index, 1)
			},
			addstr() {
				this.strList.push({
					str: ''
				})
			},
			strdelete(index) {
				this.strList.splice(index, 1)
			},
			async fileinfoUpload(data,suffix,type) {
				let fileinfo  = {
					ywbh: this.ywbh,
					suffix:suffix ,
					imgdata: data,
					ywdyxh: "30010280",
					ywxlxh: '30010114',
					wjmc: this.fileinfo[0].wjmc
				}
				console.log(fileinfo)
				let res = await this.$http.post('/iinew/file/uploadAndCreateHd', {
					...fileinfo
				})
				this.ywbh = res.ywbh
				if(type=='video'){
					console.log(res)
					this.videoList.push(res)
				}else{
					this.imglist.push(res)
				}
				
			},
			changevideo(){
				let that = this
				let nameList = ['mp4','mov',]
				uni.chooseVideo({
					sourceType: ['album', 'camera'],
					 extension:['mp4','mov'],//从相册、相机
					success: (chooseImageRes) => {
						const tempFilePaths = chooseImageRes.tempFilePath;
						let suffix =  this.getFileName( tempFilePaths)
						if(nameList.indexOf(suffix)<0){
							this.$com.showToast('视频格式仅支持mp4和mov')
							return false
						}
						if(chooseImageRes.size>1024*1024*50){
							this.$com.hideLoading()
							this.$com.showToast('视频片头不能大于50MB')
							return false
							return false
						}
					
						uni.getFileSystemManager().readFile({
							filePath: tempFilePaths,
							encoding: 'base64',
							success: (base64Res) => {
								console.log(base64Res)
								let imgbase64 = base64Res.data;
								that.fileinfoUpload(imgbase64,suffix,'video')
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
			changefile() {
				let that = this
				let nameList = ['jpeg','png','gif','bmp','tiff','jpg']
				uni.chooseImage({
					sourceType: ['album', 'camera'], //从相册、相机
					success: (chooseImageRes) => {
						const tempFilePaths = chooseImageRes.tempFilePaths;
						let suffix =  this.getFileName( tempFilePaths[0])
						if(nameList.indexOf(suffix)<0){
							uni.showToast({
								title: '请上传图片!',
								icon: 'none',
								duration: 3000
							})
							return false
						}
						uni.getFileSystemManager().readFile({
							filePath: tempFilePaths[0],
							encoding: 'base64',
							success: (base64Res) => {
								let imgbase64 = base64Res.data;
								that.fileinfoUpload(imgbase64,suffix,'image')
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
			getFileName(filename){
				var parts = filename.split(".");
				  
				if (parts.length > 1) {
				    return parts[parts.length - 1]; // 返回最后一部分作为后缀名
				} else {
				    return ""; // 如果没有点号或者只有一个点号则表示无后缀名
				}
			},

			createVideo() {
				// uni.navigateTo({
				// 	url:'/pages/subPackages/video/videoedit'
				// })
				// return false
			
				let isstr = true
				let errorinfo
				this.strList.forEach((item, index) => {
					if (item.str.length < 20) {
						isstr = false

					}
				})
				if (!isstr) {
					uni.showModal({
						title: '提示',
						content: '每段台词文本需大于二十个字!',
						showCancel: false,
						success: (response1) => {

						}
					})
					return false
				}
				if (this.imglist.lenght < 1) {
					uni.showModal({
						title: '提示',
						content: '需要至少一张图片!',
						showCancel: false,
						success: (response1) => {

						}
					})
					return false
				}
				let data = {
					ywbh: this.ywbh,
					ywdyxh: 30010280,
					ywxlxh: '30010114',
					source: {
						structs: []
					},
					config: {
						productType: "video",
						duration: -1,
						resolution: [
							720, 1280
						],
						
					}
				}
				if(this.imageIndex!=0||this.imageIndex!='0'){
					 data.config.digitalHumanId  = this.imageIndex
				}
				this.strList.forEach(item => {
					data.source.structs.push({
						type: "text",
						text: item.str
					})
				})
				this.imglist.forEach(item => {
					data.source.structs.push({
						type: "image",
						mediaSource: {
							type: 3,
							url: item.zjlj
						}
					})
				})
				if(this.videoList.length>0){
					data.videoBegin = {
						mediaSource : {
							type:3,
							url:this.videoList[0].zjlj
						}
					}
				}
				this.$http.post('/business/toVideo/createByTextImg', {
					...data
				}).then(res => {
					uni.showModal({
						title: '提示',
						content: '视频正在生成中,请稍等一分钟再查看',
						showCancel: false,
						success: (response1) => {
							if (response1.confirm) {
								uni.redirectTo({
									url: '/pages/subPackages/myAssets/index'
								})
							}
						}
					})
				})

			}
		}
	}
</script>

<style lang="scss" scoped>
.video-page {
	background: #ffffff;
	width: 100vw;
	min-height: 100vh;
	position: relative;
	padding-bottom: 120rpx;
	padding-top: 20rpx;

	.video-title {
		height: 90rpx;
		width: 100vw;
		display: flex;
		align-items: center;

		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 10rpx;

		.video-title-btn {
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

	.video-input {
		padding-left: 22rpx;
		padding-right: 22rpx;
		

		.video-input-title {
			font-size: 22rpx;
			color: #0b0b0b;
			margin-top: 20rpx;
		}

		.video-input-info {
			width: 100%;
			position: relative;

			textarea {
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

			.video-input-icon {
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

			.video-input-icon-text {
				margin-left: 16rpx;
				margin-right: 16rpx;
			}
		}
	}

	.video-bottom-button {
		position: fixed;
		bottom: 100rpx;
		height: 80rpx;
		padding-left: 60rpx;
		padding-right: 60rpx;
		width: 100%;
		box-sizing: border-box;

		button {
			height: 100%;
			width: 100%;
			text-align: center;
			background: #8974ff;
			border-radius: 20rpx;
			color: #ffffff;
			font-size: 28rpx;
			line-height: 80rpx;
			letter-spacing: 2rpx;
		}
	}

	.video-image {
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;

		.video-image-title {
			font-size: 22rpx;
			color: #0b0b0b;
			display: flex;
			justify-content: flex-start;
			button{
				width: 80rpx;
				height: 36rpx;
				background: #8974ff;
				color:#ffffff;
				font-size: 22rpx;
				text-align: center;
				line-height: 36rpx;
				float: left;
				margin-left: 10rpx;
			}
		}

		.video-image-file {
			padding-top: 10rpx;
			padding-bottom: 28rpx;
			width: 100%;
			margin-top: 20rpx;
			border-radius: 10rpx;
			color: #000000;
			font-size: 22rpx;
			display: flex;
			flex-wrap: wrap;

			.imgage-list-item {
				width: 200rpx;
				height: 200rpx;
				background: #f5f6fa;
				margin-right: 10rpx;
				margin-bottom: 10rpx;
				position: relative;
                box-sizing: border-box;
				image {
					width: 100%;
					height: 100%;
				}
				video{
					width: 100%;
					height: 100%;
				}

			}
			.imgage-list-item-people {
				width: 130rpx;
				height: 200rpx;
				background: #f5f6fa;
				margin-right: 10rpx;
				margin-bottom: 10rpx;
				position: relative;
			    box-sizing: border-box;
				image {
					width: 100%;
					height: 100%;
				}
			
			}

			.video-image-file-add {
				padding-top: 50rpx;
				box-sizing: border-box;
				width: 200rpx;
				height: 200rpx;
				background: #f5f6fa;
				border-radius: 10rpx;
				margin-right: 10rpx;


				.video-image-file-image {
					width: 100%;
					height: 50rpx;
					justify-content: center;
					display: flex;
					align-items: center;
				}
  
				.video-image-file-text {
					color: #9a9a99;
					font-size: 20rpx;
					width: 100%;
					text-align: center;
					margin-top: 10rpx;
				}
			}
			.video-image-file-add-people {
				padding-top: 50rpx;
				box-sizing: border-box;
				width: 130rpx;
				height: 200rpx;
				background: #f5f6fa;
				border-radius: 10rpx;
				margin-right: 10rpx;
			
			
				.video-image-file-image {
					width: 100%;
					height: 50rpx;
					justify-content: center;
					display: flex;
					align-items: center;
				}
			  
				.video-image-file-text {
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

.deleteimage {
	width: 40rpx;
	height: 40rpx;
	background: #f56c6c;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	position: absolute;
	right: 0px;
	z-index: 10000;
}
.video-shuzi-text{
	color: #3e3e3e;
	font-size: 40rpx;
	width: 100%;
	text-align: center;
	margin-top: 10rpx;
}
.seletedImage{
	border: 2px solid #8974ff;
}
</style>