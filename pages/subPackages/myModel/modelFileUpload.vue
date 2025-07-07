<template>
	<view>
		<view v-if="!showmark" class='model-page'>
			<scroll-view scroll-y="true" class="scroll-Y" @scroll="onScrollToLower">
				<view class='model-title'>{{zgmc}}</view>
				<view v-if="ywxlxh == '30010121'" class='video-image'>
					<view class='video-image-file'>
						<view v-for='(item,index) in imglist' :key='item.wjmc' class='imgage-list-item'>
							<view v-if="" @click='deleteimage(index)' class='deleteimage'><uni-icons type="closeempty"
									size="16" color="#ffffff" /></view>

							<image @click="viewMarkdown(item)" v-if="item.zjlj.indexOf('markdown')>=0"
								src="../../../static/file-markdown-fill.svg" mode="scaleToFill"></image>
							<image v-else @click='viewImage(index)' :src="item.zjlj" mode="scaleToFill"></image>
						</view>
					</view>

				</view>
				<view v-if="ywxlxh == '30010122'" class='sound'>
					<view v-for='(item,index) in imglist' :key='item.wjmc'>
						<free-audio :audioId='item.wjmc' :audio='item.zjlj'></free-audio>
					</view>
					<view v-if='LoadNumber>0' class='add-but' @click="addDataList">待加载音频数量{{LoadNumber}}</view>
				</view>

				<view class='video-bottom-button'>
					<button @click='addData'>添加{{type}}</button>
				</view>
			</scroll-view>
		</view>
		<view class='model-page' v-if="showmark">
			<scroll-view scroll-y="true" class="scroll-Y">
				<zero-markdown-view :markdown="markContent"></zero-markdown-view>
			</scroll-view>
			<view class='Mark-bottom-button'>
				<button @click='closeMark'>关闭预览</button>
			</view>
		</view>
	</view>

</template>

<script>
	import newUploadList from '../../../common/newUploadList.js';
	import freeAudio from '@/components/chengpeng-audio/free-audio.vue'
	export default {
		components: {
			freeAudio
		},
		data() {
			return {
				imglist: [],
				ywbh: null,
				zgxh: null,
				zgmc: null,
				pageNum: 1,
				pageSize: 30,
				ToLower: true,
				ywxlxh: null,
				type: '图片',
				LoadNumber: 0,
				showmark: false,
				markContent: ''
			}
		},
		onLoad(option) {
			if (option.ywbh && option.ywbh != null) {
				this.ywbh = option.ywbh
				this.zgxh = option.zgxh
				this.zgmc = option.zgmc
				this.ywxlxh = option.ywxlxh
				if (this.ywxlxh == '30010121') {
					this.type = '图片'
				}
				if (this.ywxlxh == '30010120') {
					this.type = '文本'
				}
				if (this.ywxlxh == '30010122') {
					this.type = '声音'
				}
				if (this.ywxlxh == '30010123') {
					this.type = '视频'
				}
				this.init()
			}
		},
		onShow() {
			if (this.ywxlxh != null) {
				if (this.ywxlxh == '30010121') {
					this.type = '图片'
				}
				if (this.ywxlxh == '30010120') {
					this.type = '文本'
				}
				if (this.ywxlxh == '30010122') {
					this.type = '声音'
				}
				if (this.ywxlxh == '30010123') {
					this.type = '视频'
				}
			}
		},

		methods: {
			init() {
				this.pageNum = 1
				this.$http.post('/iinew/file/queryFile', {
					pageNum: this.pageNum,
					pageSize: this.pageSize,
					ywbh: this.ywbh,
					shm: this.zgxh
				}).then(res => {
					if (this.type == '图片') {
						this.imglist = res
					}
					if (this.type == '声音') {
						this.downFileList(res)
					}
				})
			},
			closeMark() {
				this.showmark = false
				this.markContent = ''
			},
			viewMarkdown(item) {
			
				this.$com.showLoading()
				uni.request({
					url: item.zjlj,
					method:"get",
					success: res =>{
						this.$com.hideLoading()
						this.markContent = res.data
						this.showmark =true
					}
				})
			},
			viewImage(index) {
				uni.previewImage({
					urls: [this.imglist[index].zjlj],
					current: 0
				})
			},
			onScrollToLower(e) {
				if (this.ToLower) {
					uni.showLoading({})
					this.ToLower = false
					this.pageNum = this.pageNum + 1
					this.$http.post('/iinew/file/queryFile', {
						pageNum: this.pageNum,
						pageSize: this.pageSize,
						ywbh: this.ywbh,
						shm: this.zgxh
					}).then(res => {
						this.ToLower = true
						if (this.type == '声音') {
							this.downFileList(res)
						}
						if (this.type == '图片') {
							this.imglist = [...this.imglist, ...res]
						}
						if (res.length < 1) {
							this.ToLower = false
						}
					})

				}
			},
			async addData() {
				if (this.ywxlxh == '30010122') {
					await newUploadList.changeFile('sound',
						`zgxh=${this.zgxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}&ywxlxh=${this.ywxlxh}&type=file`, 9)
					return false
				}
				if (this.ywxlxh == '30010121') {
					await newUploadList.changeFile('img', '', 9).then(async res => {
						let Base64List = res

						await this.$api.uploadFile4ModelList({
							classification: this.zgxh + '',
							ywbh: this.ywbh,
							files: Base64List
						})
						this.init()
						this.$com.hideLoading()
					}).catch(e => {
						this.$com.hideLoading()
					})
				}


			},
			async deleteimage(index) {
				uni.showLoading({})

				await this.$api.DeleteModelList({
					classification: this.zgxh + '',
					ywbh: this.ywbh,
					filenames: [{
						filename: this.imglist[index].wjmc,
						filetype: this.imglist[index].wjlb
					}]
				})
				this.imglist.splice(index, 1)
			},
			downFileList(list) {
				let that = this
				this.LoadNumber = list.length
				list.forEach(item => {
					uni.downloadFile({
						url: item.zjlj,
						header: {
							"X-Requested-With": "XMLHttpRequest",
							Accept: "audio/mp3"
						},

						success(res) {
							that.imglist.push({
								zjlj: res.tempFilePath
							})
							that.LoadNumber = that.LoadNumber - 1

						},

						fail(e) {
							console.log("downloadFile failed", e);
							uni.showToast({
								title: "下载失败",
								duration: 1000
							});
						}
					})

				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.model-page {
		padding-left: 30rpx;
		padding-right: 30rpx;
		background: #ffffff;
		height: 100vh;

		overflow: hidden;
	}

	.model-title {
		padding-left: 22rpx;
		font-size: 32rpx;
		color: #0b0b0b;
		display: flex;
		justify-content: flex-start;


	}

	.view-mark {
		height: 100%;
		overflow-y: auot;
	}

	.video-image {
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;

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

			video {
				width: 100%;
				height: 100%;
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
			background: #568dea;
			border-radius: 20rpx;
			color: #ffffff;
			font-size: 28rpx;
			line-height: 80rpx;
			letter-spacing: 2rpx;
		}
	}

	.scroll-Y {
		height: 95vh;
		padding-bottom: 130rpx;
	}

	.sound {
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;
		padding-bottom: 130rpx;
	}

	.add-but {
		font-size: 32rpx;

		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #3b86fd;
	}

	.Mark-bottom-button {
		position: fixed;
		bottom: 100rpx;
		height: 80rpx;
		padding-left: 60rpx;
		padding-right: 60rpx;
		width: 100%;
		box-sizing: border-box;
		z-index: 100;

		button {
			height: 100%;
			width: 100%;
			text-align: center;
			background: #568dea;
			border-radius: 20rpx;
			color: #ffffff;
			font-size: 28rpx;
			line-height: 80rpx;
			letter-spacing: 2rpx;
		}
	}
</style>