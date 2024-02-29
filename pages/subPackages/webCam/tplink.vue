<template>
	<view class="content">
		<uni-section title="请输入或扫描二维码,录入设备ID.二维码和设备ID在设备机身侧面或底部" type="line" padding>
			<uni-easyinput class="uni-mt-5" suffixIcon="scan" v-model="codeVal" placeholder="请输入设备ID" @iconClick="iconClick"></uni-easyinput>
		</uni-section>
		<view class="btn">
			<button class="fww-btn-primary btn-item" type="primary">确定</button>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				codeVal:''
			}
		},
		methods:{
			iconClick(){
				uni.scanCode({
					onlyFromCamera:true,
					scanType:'qrcode',
					success:  (res)=> {
						this.codeVal=res.result.substring(3)
						this.codeVal=this.codeVal.slice(0,-3)
						// this.$com.showModal('条码类型：' + res.scanType);
						// this.$com.showModal('条码内容：' + res.result);
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content{
		width: 100vw;
		height: 100vh;
		background-color: #fff;
		.btn{
			width: 100%;
			padding: 16px 0;
			.btn-item{
				width: 60%;
				margin-left: 20%;
			}
		}
	}
</style>