<template>
	<view class="page-view">
		<uqrcode class="bit-uqrcode" ref="uqrcode" canvas-id="qrcode" :start="uqrcodeStart" :value="uqrcodeSrc" @complete="completeFn" size="200" :options="{ margin: 5 }">
			<template v-slot:loading>
					<text style="color: green;">loading...</text>
				</template>
		</uqrcode>
		<template v-if="qrComplete">
			<view class="src-view">
				<view class="l">
					链接地址:
				</view>
				<view class="r">
					{{uqrcodeSrc}}
				</view>
			</view>
			<view class="tip-view">
				<view class="tip-view-title">授权提示:<text class="tip-view-title-sub">(以下两种方法任选一种)</text></view>
				<view class="tip-view-item">
					<text class="l">1.</text>
					<text class="r">保存二维码后,使用微信扫一扫打开授权界面后进行授权.</text>
				</view>
				<view class="tip-view-item">
					<text class="l">2.</text>
					<text class="r">复制链接后,打开浏览器,在地址栏粘贴地址打开授权界面后进行授权.</text>
				</view>
			</view>
			<view class="btn-view">
				<button class="fww-btn-primary btn-item" type="primary" @click="uqrcodeSaveFn">保存二维码</button>
				<button class="fww-btn-success btn-item" type="success" @click="setClipboardFn">复制链接</button>
			</view>
		</template>
	</view>
</template>

<script>
export default {
	data() {
		return {
			uqrcodeSrc:'',
			uqrcodeStart:false,
			qrComplete:false,
		};
	},
	async onReady(){
		await this.$com.showLoading();
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if(!this.isLogin){
			if(this.store.getters['moduleLogin/getToken']){
				await this.$com.autoLogin();
			}else if(this.store.getters['moduleLogin/getOpenid']){
				await this.$com.wxLogin();
			}
		}
		this.uqrcodeSrc = `https://open.ys7.com/oauth2/trust/device?client_id=8e2fb1f93a58499f93ae14944f7ad977&state=${this.grInfo.grxh}`;
		this.uqrcodeStart = true;
	},
	methods:{
		async completeFn(e){
			if(e.success===true){
				this.$refs.uqrcode.toTempFilePath({
				  success: res => {
				    console.log(res);
						this.qrComplete = true;
				  }
				});
			}
			await this.$com.hideLoading();
		},
		//复制链接
		setClipboardFn(){
			uni.setClipboardData({
				data: this.uqrcodeSrc,
				success: function () {
					console.log('success');
				}
			});
		},
		//保存二维码
		uqrcodeSaveFn(){
			this.$refs.uqrcode.save({
			  success: () => {
			    uni.showToast({
			      icon: 'success',
			      title: '保存成功'
			    });
			  }
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.page-view{
	display: flex;
	justify-content: flex-start;
	align-items: center;
	flex-direction: column;
	padding: 5px 10px 60px;
	width: 100%;
	min-height: 100vh;
	box-sizing: border-box;
}
.src-view{
	width: 100%;
	box-sizing: border-box;
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	margin-top: 15px;
	font-size: 16px;
	.l{
		color: #333;
		white-space: nowrap;
		margin-right: 8px;
	}
	.r{
		word-break: break-all;
		color: #666;
		letter-spacing: -0.5px;
	}
}
.tip-view{
	width: 100%;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	margin-top: 15px;
	font-size: 16px;
	padding: 5px;
	.tip-view-title{
		color: $warning;
		display: flex;
		justify-content: flex-start;
		align-items: flex-end;
		margin-bottom: 8px;
		.tip-view-title-sub{
			font-size: 14px;
			color: #777;
		}
	}
	.tip-view-item{
		color: #898989;
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		padding: 5px;
		.l{
			margin-right: 5px;
		}
	}
}
.btn-view{
	position: fixed;
	bottom:0;
	left: 0;
	right: 0;
	padding: 10px 0;
	background-color: #fff;
	display: flex;
	justify-content: space-between;
	align-items: center;
	.btn-item{
		flex: 1;
		margin: 0 10px;
		font-size: 16px;
	}
}
</style>
