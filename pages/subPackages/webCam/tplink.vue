<template>
	<view class="content">
		<uni-section title="请输入或扫描二维码,录入设备ID.二维码和设备ID在设备机身侧面或底部" type="line" padding>
			<uni-easyinput class="uni-mt-5" suffixIcon="scan" v-model="qrCode" placeholder="请输入设备ID" @iconClick="iconClick"></uni-easyinput>
		</uni-section>
		<uni-section title="请输入设备描述,如:卧室" type="line" padding>
			<uni-easyinput class="uni-mt-5" v-model="desc" placeholder="请输入设备描述"></uni-easyinput>
		</uni-section>
		<uni-section title="请输入商云设备密码" type="line" padding>
			<uni-easyinput class="uni-mt-5" v-model="devicePassword" placeholder="请输入设备密码"></uni-easyinput>
		</uni-section>
		<view class="btn">
			<button class="fww-btn-primary btn-item" type="primary" @click="submit">确定</button>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				grInfo:{},
				qrCode:'',
				desc:'卧室',
				devicePassword:'',
				state:''
			}
		},
		onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			this.state=this.grInfo.grxh
			console.log(this.grInfo)
		},
		methods:{
			iconClick(){
				uni.scanCode({
					onlyFromCamera:true,
					scanType:'qrcode',
					success:  (res)=> {
						this.qrCode=res.result.substring(3)
						this.qrCode=this.qrCode.slice(0,-3)
						// this.$com.showModal('条码类型：' + res.scanType);
						// this.$com.showModal('条码内容：' + res.result);
					}
				});
			},
			submit(){
				if(this.qrCode){
					if(this.devicePassword){
						this.$http.post('/business/camera/tp/addDevice',{
							qrCode:this.qrCode,
							desc:this.desc,
							devicePassword:this.devicePassword,
							state:this.state
						}).then(res=>{
							console.log(res)
							uni.showModal({
								title:'提示',
								content:'设备绑定成功',
								showCancel:false,
								success: (res1) => {
									if(res1.confirm){
										uni.switchTab({
											url:'/pages/index/index'
										})
									}
								}
							})
						})
					}else{
						uni.showToast({
							title:'设备密码为空',
							icon:'error',
							duration:1500
						})
					}
				}else{
					uni.showToast({
						title:'设备ID为空',
						icon:'error',
						duration:1500
					})
				}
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