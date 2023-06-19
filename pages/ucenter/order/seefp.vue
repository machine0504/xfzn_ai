<template>
  <view class="container">
	  <text style="margin-bottom: 16px;display: block;">长按复制,并粘贴到浏览器中打开</text>
	  <text :user-select="true" style="margin-bottom: 16px;display: block;">{{imageurl}}</text>
<!-- 	  <view class="" @click="previewImage">
	  	  	<image :src="imageurl" mode="widthFix" class="image" />
	  </view>
	  <button @click="imageFn" type="primary">保存图片</button> -->
	  <button @longpress.stop="copy" type="primary">长按复制</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      imageList: [],
	  ywbh:'',
	  imageurl:'',
	  imagebase64:''
    };
  },
  onShow() {
  	this.http.get('/get/invoice',{
  		ywbh:this.ywbh
  	}).then(res=>{
		console.log(res)
  		if(res){
			this.imageurl=res
  		}
  	})
  },
  onLoad(opt) {
  	if(opt.ywbh){
		this.ywbh=opt.ywbh
	}else{
		uni.showModal({
			title:'提示',
			content:'ywbh不存在!',
			showCancel:false,
			success: (res) => {
				if(res.confirm){
					uni.navigateBack()
				}
			}
		})
	}
  },
  methods: {
	copy(){
		uni.setClipboardData({
			data:this.imageurl,
			success: () => {
				uni.showModal({
					title:'提示',
					content:'复制成功',
					showCancel:false,
					success: (res) => {
						if(res.confirm){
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
	//保存图片
	imageFn(){
		// const base64 = uni.arrayBufferToBase64(this.imagebase64);
		uni.getSetting({
			success: (res2) => {
				if(res2.authSetting['scope.writePhotosAlbum']){
					const tempFilePath = `${uni.env.USER_DATA_PATH}/temp_image.png`;
					uni.getFileSystemManager().writeFile({
						filePath:tempFilePath,
						data:this.imagebase64,
						encoding:'base64',
						success:(res3)=>{
							uni.saveImageToPhotosAlbum({
								filePath:tempFilePath,
								success: (res4) => {
									uni.showToast({
										title:'保存成功',
										icon:'none',
										duration:3000
									})
								},
								fail: (err) => {
									uni.showToast({
										title:'保存失败',
										icon:'none'
									})
								}
							})
						}
					})
				}else{
					uni.authorize({
						scope:'scope.writePhotosAlbum',
						success: () => {
							
						},
						fail: () => {
							uni.showToast({
								title:"请打开保存相册权限,再点击保存图片",
								icon:"none",
								duration:1500
							});
							setTimeout(()=>{
								uni.openSetting({//调起客户端小程序设置界面,让用户开启访问相册
									success:(respnse)=> {
										// console.log(res2.authSetting)
									}
								});
							},3000);
							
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

