<template>
	<view></view>
</template>

<script>
	export default {
		data() {
			return {
				ywbh: '',
				dwxh: '',
				grxh: ''
			}
		},
		onLoad(option) {
			console.log(366455,option)
			//通过dwxh grxh ywbh合并查询订单详情信息
			if (option.ywbh) {
				this.ywbh = option.ywbh
				this.dwxh = option.dwxh
				this.grxh = option.grxh
			}
		},
		onShow() {
			uni.login({
				onlyAuthorize: true,
				provider: 'weixin', //使用微信登录
				success: async (loginRes) => {
					if (loginRes.errMsg === 'login:ok' && loginRes.code) {
						await this.$http.post('/zt/gr/getOpenidByJscode', {
							code: loginRes.code
						}).then(async res => {
							console.log(1234567)
							this.$http.post('/sfzj/member/payOrd', {
								ywbh: this.ywbh,
								zffs: 'wx',
								openId: res.openid,
								dwxh: this.dwxh,
								grxh: this.grxh
							}).then(res1 => {
								uni.requestPayment({
									provider: 'wxpay',
									timeStamp: res1.extendInfo.tiemStamp,
									nonceStr: res1.extendInfo.randomStr,
									package: `prepay_id=${res1.extendInfo.prepay_id}`,
									signType: 'MD5',
									paySign: res1.extendInfo.paySign,
									success: async ok => {
										uni.showToast({
											title: '支付成功',
											icon: 'success',
											success() {
												uni.switchTab({
													url:'/pages/index/index'
												})
											}
										})
									},
									fail: async fail => {
										uni.showToast({
											title: '支付失败',
											icon: 'fail',
											success() {
												uni.switchTab({
													url:'/pages/index/index'
												})
											}
										})
									}
								})
							})
						})
					}
				},
				fail: async () => {
					await this.$com.hideLoading();
				}
			});
		}
	}
</script>

<style>
</style>