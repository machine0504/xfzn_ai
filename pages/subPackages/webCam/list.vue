<template>
	<view class="container">
		<view class="content">
			<view class="tools-view uni-pa-8">
				<view class="tools-view-item" @click="addDevice">
					<image src="@/static/webCam/sxt_primary.png" style="width: 30px;height: 30px;margin-bottom: 2px;"></image>
					<text class="tools-view-item-text">萤石摄像头授权</text>
				</view>
			</view>
			<view class="devices-view uni-mt-2">
				<view class="devices-view-title uni-px-8">
					<text>我的设备</text>
				</view>
				<view class="devices-view-empty uni-mb-15"v-if="!isFirst&&devicesList.length<1">
					<image src="@/static/webCam/sxt_wzc.png" style="width: 60px;height: 60px;margin-bottom: 5px;"></image>
					<view style="color: #999;letter-spacing: 0.5px;">暂无授权设备</view>
				</view>
				<view class="devices-view-list uni-mb-15" v-else>
					<template v-for="(device,index) in devicesList">
						<!-- 设备在线 -->
						<view :key="index" v-if="device.status===1" class="devices-view-item uni-ma-8">
							<view class="devices-view-img">
								<image class="devices-img" lazy-load mode="widthFix" :src="device.picUrl" v-if="device.picUrl" @error="errorImage($event,device)"></image>
								<view class="play-view" @click="viewFn(device)">
									<image class="play-img" mode="widthFix" src="@/static/webCam/play.png"></image>
									<view class="zt-view">
										<image src="@/static/webCam/sxt_success.png" style="width: 25px;height: 25px"></image>
										<text class="success">在线</text>
									</view>
								</view>
							</view>
							<view class="devices-view-text uni-px-5">
								<view class="l"><text class="l-text">{{device.deviceName}}</text></view>
								<view class="r">
									<uni-icons type="more-filled" size="34" color="#777"></uni-icons>
								</view>
							</view>
						</view>
						<!-- 设备离线 -->
						<view :key="index" v-else class="devices-view-item uni-ma-8">
							<view class="devices-view-img">
								<view class="play-view">
									<view class="ts-view">
										<image src="@/static/webCam/sxt_error.png" style="width: 45px;height: 45px"></image>
										<text class="error">设备已离线</text>
									</view>
								</view>
							</view>
							<view class="devices-view-text uni-px-5">
								<view class="l"><text class="l-text">{{device.deviceName}}</text></view>
								<view class="r">
									<uni-icons type="more-filled" size="34" color="#777"></uni-icons>
								</view>
							</view>
						</view>
					</template>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isLogin:false,
			grInfo:{},
			devicesList:[],
			timer:null,
			refreshTime:60000,
			canLoop:false,
			isFirst:true,
		};
	},
	onLoad() {
		console.log('onLoad')
	},
	onReady(){
		console.log('onReady')
	},
	async onShow() {
		console.log('onShow')
		await this.$com.showLoading('获取设备列表');
		this.canLoop = true;
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if(!this.isLogin){
			if(this.store.getters['moduleLogin/getToken']){
				await this.$com.autoLogin();
			}else if(this.store.getters['moduleLogin/getOpenid']){
				await this.$com.wxLogin();
			}
		}
		if(this.timer){
			await clearTimeout(this.timer);
		}
		await this.getDeviceList();
	},
	async onPullDownRefresh() {
		if(this.timer){
			await clearTimeout(this.timer);
		}
		await this.getDeviceList();
		uni.stopPullDownRefresh();
	},
	async onHide(){
		console.log('取消Timer1')
		this.canLoop = false;
		await this.$com.hideLoading();
		if(this.timer){
			await clearTimeout(this.timer);
		}
	},
	async onUnload(){
		console.log('取消Timer2')
		this.canLoop = false;
		await this.$com.hideLoading();
		if(this.timer){
			await clearTimeout(this.timer);
		}
	},
	methods:{
		//添加设备
		addDevice(){
			uni.navigateTo({
				url:'/pages/subPackages/webCam/uqrcode'
			})
			// uni.navigateTo({
			// 	url:'/pages/subPackages/webCam/authorize'
			// })
		},
		//获取设备列表
		async getDeviceList(data={},config={}){
			if(this.timer){
				clearTimeout(this.timer);
			}
			await this.$http.post(`/business/camera/listDevice`,{state:this.grInfo.grxh},{noLoad:true,...config}).then(async res=>{
				if(!this.canLoop){
					return false;
				}
				if(config.noHandle){
					await this.$com.showLoading();
				}
				this.devicesList = res;
				this.isFirst = false;
				await this.$com.hideLoading();
				if(this.devicesList.length>0){
					this.timer = setTimeout(async()=>{
						if(this.timer){
							clearTimeout(this.timer);
						}
						await this.getDeviceList({},{noHandle:true});
					},this.refreshTime);
				}	
			}).catch(async err=>{
				await this.$com.hideLoading();
				this.isFirst = false;
				if(!this.canLoop){
					return false;
				}
				this.timer = setTimeout(async()=>{
					if(this.timer){
						clearTimeout(this.timer);
					}
					await this.getDeviceList({},{noHandle:true});
				},this.refreshTime);
			})
		},
		//errorImage
		async errorImage(e,device){
			console.log(e,device)
			if(this.timer){
				clearTimeout(this.timer);
			}
			await this.getDeviceList({},{noHandle:true});
		},
		//实时预览
		viewFn(device){
			let parmData = {
				appId:'wxf2b3a0262975d8c2',
				accessToken:'at.57gure2fdy0bb7x3chavfxgd37iap6rr-1vydc8yz1k-0bftjvs-auegpbldk',
				deviceSerial:device.deviceSerial,//设备序列号
				channelNo:device.channelNo,//通道号，若为直连IPC通道号填写1
			}
			uni.openEmbeddedMiniProgram({
				appId: parmData.appId,
				path: `/pages/live/live?accessToken=${parmData.accessToken}&deviceSerial=${parmData.deviceSerial}&channelNo=${parmData.channelNo}`,
				success:(res)=>{
					console.log('打开成功：',res)
				}
			})	
		}
	}
};
</script>

<style lang="scss" scoped>
.container{
	background-color: #eee;
	min-height: 100vh;
}
.content{
	.tools-view{
		display: flex;
		justify-content: space-between;
		align-items: center;
		.tools-view-item{
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			background-color: #fff;
			border-radius: 5px;
			width:100%;
			padding: 4px 0 9px;
			.tools-view-item-text{
				font-size: 14px;
				letter-spacing: 2px;
			}
		}
	}
	.devices-view-empty{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		height: 50vh;
		min-height: 300px;
	}
	.devices-view-list{
		display: flex;
		flex-wrap:wrap;
		justify-content: center;
		align-items: center;
		.devices-view-item{
			box-sizing: border-box;
			width: 100%;
			height: auto;
			overflow: hidden;
			border-radius: 5px;
			background-color: #fff;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: flex-start;
			position: relative;
			.devices-view-img{
				overflow: hidden;
				width: 100%;
				box-sizing: border-box;
				aspect-ratio:1/0.56;
				position: relative;
				background-color: #333;
				.play-view{
					position: absolute;
					top: 0;
					left: 0;
					bottom: 0;
					right: 0;
					width: 100%;
					height: 100%;
					overflow: hidden;
					background: rgba(0,0,0,0.1);
					z-index: 1;
					display: flex;
					justify-content: center;
					align-items: center;
					.play-img{
						height: 50px;
						width: 50px;
						border: 1px solid #fff;
						border-radius: 50%;
						padding: 5px;
					}
					.zt-view{
						position: absolute;
						right: 10px;
						top: 10px;
						display: flex;
						justify-content: center;
						align-items: center;
						font-size: 14px;
						.success{
							color: $success;
						}
					}
					.ts-view{
						display: flex;
						flex-direction: column;
						justify-content: center;
						align-items: center;
						.error{
							color: $error;
						}
						.wzc{
							color: #999;
						}
					}
				}
				.devices-img{
					width: 100%;
				}
			}
			.devices-view-text{
				display: flex;
				flex-wrap: nowrap;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				.l{
					flex: 1;
					.l-text{
						line-height: 50px;
					}
				}
				.r{
					display: flex;
					justify-content: center;
					align-items: center;
					height: 50px;
					width: 40px;
					margin-right: -5px;
				}
			}
		}
	}
}

</style>
