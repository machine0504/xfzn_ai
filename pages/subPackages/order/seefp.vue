<template>
	<view class="container">
		<text style="margin-bottom: 16px;display: block;">如需下载发票,请长按复制,并粘贴到浏览器中打开</text>
		<!-- 	  <text :user-select="true" style="margin-bottom: 16px;">{{imageurl}}</text> -->
<!-- 		<textarea style="margin-bottom: 16px;border: 1px dashed #ccc;width: 100%;padding: 8px;"
			v-model="imageurl"></textarea> -->
<!-- 		<text style="word-wrap: break-word;display: block;width: 90%;margin-left: 5%;">{{imageurl}}</text> -->
		<!-- 	  <view class="" @click="previewImage">
	  	  	<image :src="imageurl" mode="widthFix" class="image" />
	  </view>
	  <button @click="imageFn" type="primary">保存图片</button> -->
	  	<button @longpress.stop="copy" class="fww-btn-primary" type="primary" style="margin-bottom: 16px;">长按复制</button>
		<button @click="previewPdf" class="fww-btn-primary" type="primary">预览发票</button>
<!-- 		<button @click="downloadPdf" class="fww-btn-primary" type="primary">下载发票</button> -->
		<!-- 	  <web-view :src="imageurl"></web-view> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imageList: [],
				ywbh: '',
				imageurl: '',
				imagebase64: ''
			};
		},
		onShow() {
			this.$http.post('/invoice/info', {
				ywbh: this.ywbh
			}).then(res => {
				console.log(res)
				if (res) {
					this.imageurl = res.zjlj
				}
			})
		},
		onLoad(opt) {
			if (opt.ywbh) {
				this.ywbh = opt.ywbh
			} else {
				uni.showModal({
					title: '提示',
					content: 'ywbh不存在!',
					showCancel: false,
					success: (res) => {
						if (res.confirm) {
							uni.navigateBack()
						}
					}
				})
			}
		},
		methods: {
			copy() {
				uni.setClipboardData({
					data: this.imageurl,
					success: () => {
						uni.showModal({
							title: '提示',
							content: '复制成功',
							showCancel: false,
							success: (res) => {
								if (res.confirm) {
									uni.navigateBack()
								}
							}
						})
					}
				})
			},
			previewImage() {
				uni.previewImage({
					urls: this.imageList, // 需要预览的图片链接列表
				});
			},
			downloadPdf(){
				uni.downloadFile({
					url:this.imageurl,
					success: (res) => {
						uni.saveFile({
							tempFilePath:res.tempFilePath,
							success: (res1) => {
								uni.showToast({
									title:'下载成功',
									duration:1500
								})
							},
							fail: (err1) => {
								uni.showToast({
									title:'文件保存失败',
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
			previewPdf() {
				uni.downloadFile({
					url: this.imageurl,
					success: res => {
						var filePath = res.tempFilePath;
						uni.openDocument({
							filePath: filePath,
							success: res1 => {
								uni.showToast({
									title: res1,
									duration: 3000
								})
							},
							fail: err1 => {
								uni.showToast({
									title: err1,
									icon: 'error',
									duration: 3000
								})
							}
						});
					},
					fail: err => {
						uni.showToast({
							title: err,
							icon: 'error',
							duration: 3000
						})
					}
				});
			},
			//保存图片
			imageFn() {
				// const base64 = uni.arrayBufferToBase64(this.imagebase64);
				uni.getSetting({
					success: (res2) => {
						if (res2.authSetting['scope.writePhotosAlbum']) {
							const tempFilePath = `${uni.env.USER_DATA_PATH}/temp_image.png`;
							uni.getFileSystemManager().writeFile({
								filePath: tempFilePath,
								data: this.imagebase64,
								encoding: 'base64',
								success: (res3) => {
									uni.saveImageToPhotosAlbum({
										filePath: tempFilePath,
										success: (res4) => {
											uni.showToast({
												title: '保存成功',
												icon: 'none',
												duration: 3000
											})
										},
										fail: (err) => {
											uni.showToast({
												title: '保存失败',
												icon: 'none'
											})
										}
									})
								}
							})
						} else {
							uni.authorize({
								scope: 'scope.writePhotosAlbum',
								success: () => {

								},
								fail: () => {
									uni.showToast({
										title: "请打开保存相册权限,再点击保存图片",
										icon: "none",
										duration: 1500
									});
									setTimeout(() => {
										uni.openSetting({ //调起客户端小程序设置界面,让用户开启访问相册
											success: (respnse) => {
												// console.log(res2.authSetting)
											}
										});
									}, 3000);

								}
							})
						}
					}
				})
			},
		},
	};
</script>

<style>
	.container {
		padding: 16px;
	}
</style>