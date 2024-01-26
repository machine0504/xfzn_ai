<template>
  <view>
    <web-view :src="url" style="width: 100%; height: 100%;" @message="getMessage" allow="camera *;" append="no"></web-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      url: '',
	  imageData:null
    };
  },
  onLoad(options) {
	uni.showShareMenu()
    if (options.url) {
      this.url = decodeURIComponent(options.url);
    }
  },
  methods:{
	  getMessage(e){
		console.log('webview',e)
		if(e.detail.data[0].data.type=='saveImg'){
			// this.imageData = e.detail.data[e.detail.data.length-1].imgData
			this.imageData = e.detail.data[0].data.imgData
			uni.getSetting({
				success: (res2) => {
					if(res2.authSetting['scope.writePhotosAlbum']){
						const tempFilePath = `${uni.env.USER_DATA_PATH}/qrcode.jpeg`;
						uni.getFileSystemManager().writeFile({
							filePath:tempFilePath,
							data:this.imageData.split(',')[1],
							encoding:'base64',
							success:(res3)=>{
								uni.saveImageToPhotosAlbum({
									filePath:tempFilePath,
									success: (res4) => {
										uni.showToast({
											title:'保存成功,请在相册查看',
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
		}else if(e.detail.data[0].data.type=='wxPay'){
			//创建订单
			this.$http.post('/sfzj/member/topup',{
				openid:e.detail.data[0].data.openid,
				payType: e.detail.data[0].data.payType,
				vipLevel:e.detail.data[0].data.vipLevel,
				yx: e.detail.data[0].data.yx
			}).then(order=>{
				//拉起支付
				this.$util.pay(order).then(async res=>{
					
				})	
			})
		}
	  },
  }
};
</script>
