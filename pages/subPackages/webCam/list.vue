<template>
	<view class="container">
		<view class="content">
			<view class="tools-view uni-pa-8">
				<view class="tools-view-item" @click="openPopup">
					<image src="@/static/webCam/sxt_primary.png" style="width: 30px;height: 30px;margin-bottom: 2px;"></image>
					<text class="tools-view-item-text">添加设备</text>
				</view>
			</view>
			<view class="devices-view uni-mt-2">
				<view class="devices-view-title uni-px-8">
					<text>我的设备</text>
				</view>
				<view class="devices-view-empty uni-mb-15" v-if="!isFirst&&devicesList.length<1">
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
								<view class="r" v-if="opt&&opt.isBind=='true'">
									<template v-if="device.app&&device.app.length>0&&(device.app.findIndex(val=>val.ywbh==opt.ywbh)!=-1)">
										<view style="font-size: 15px;white-space: nowrap;color: #dd524d;" @click="appRemoveEquipmentFn(device)">解除绑定</view>
									</template>
									<template v-else>
										<view style="font-size: 15px;white-space: nowrap;color: #4cd964;" @click="appBindEquipmentFn(device)">绑定此设备</view>
									</template>
								</view>
							</view>
							<view class="devices-view-text uni-px-5" style="height: 44px; border-top: 1px solid #eee;">
								<view class="l"></view>
								<view class="c" @click="goWebCamDetail(device)"><text class="c-text">查看详细></text></view>
								<view class="r" style="flex:1;"></view>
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
							<view class="devices-view-text uni-px-5" style="height: 44px; border-top: 1px solid #eee;">
								<view class="l"></view>
								<view class="c" @click="goWebCamDetail(device)"><text class="c-text">查看详细></text></view>
								<view class="r" style="flex:1;"></view>
							</view>
						</view>
					</template>
				</view>
			</view>
		</view>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="true">
			<view class="popup-content-container">
				<view class="popup-content-content">
					<view class="popup-content-list">
						<view class="popup-content-item" @click="addDevice('ezviz')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/ezviz.svg" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									萤石(海康威视)设备授权
								</view>
								<view class="popup-content-item-b-tips">
									(需支持萤石协议)
								</view>
							</view>
						</view>
						<view class="popup-content-item" @click="addDevice('tplink')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/tplink.png" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									TP-LINK设备添加
								</view>
							</view>
						</view>
<!-- 						<view class="popup-content-item" @click="addDevice('360')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/360.png" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									360设备添加
								</view>
							</view>
						</view> -->
					</view>
				</view>
			</view>		
		</uni-popup>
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
			eventChannel:null,
			opt:{
				zgmc:'',
				appdi:'',
				ywbh:''
			}
		};
	},
	onLoad(opt) {
		console.log(opt)
		this.opt = opt;
		this.opt.zgmc = decodeURIComponent(this.opt.zgmc);
		this.eventChannel = this.getOpenerEventChannel();
		console.log('onLoad',opt,this.eventChannel)
	},
	onReady(){
		console.log('onReady')
	},
	async onShow() {
		console.log('onShow')
		await this.$com.showLoading('更新设备列表');
		this.$refs.popup.close();
		this.canLoop = true;
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if(!this.isLogin){
			if(this.$store.getters['moduleLogin/getToken']){
				await this.$com.autoLogin();
			}else if(this.$store.getters['moduleLogin/getOpenid']){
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
		await this.getDeviceList({},{noLoad:false});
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
		//打开弹框
		openPopup(){
			this.$refs.popup.open('center');
		},
		//添加设备
		addDevice(type){
			if(type==='ezviz'){
				uni.navigateTo({
					url:'/pages/subPackages/webCam/uqrcode'
				})
				return false;
			}else if(type==='tplink'){
				uni.navigateTo({
					url:'/pages/subPackages/webCam/tplink'
				})
				return false;
			}else if(type==='360'){
				console.log('360')
				this.$com.showToast('正在开发中!')
				return false;
			}
		},
		//获取设备列表
		async getDeviceList(data={},config={}){
			if(this.timer){
				await clearTimeout(this.timer);
			}
			await this.$http.post(`/business/camera/listDevice?timestamp=${this.$util.uuid()}`,{state:this.grInfo.grxh},{noLoad:true,...config}).then(async res=>{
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
					if(this.timer){
						await clearTimeout(this.timer);
					}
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
				if(this.timer){
					await clearTimeout(this.timer);
				}
				this.timer = setTimeout(async()=>{
					if(this.timer){
						clearTimeout(this.timer);
					}
					await this.getDeviceList({},{noHandle:true});
				},this.refreshTime);
			})
		},
		//单个设备抓图
		async getDevicePic(data={},config={noLoad:true,noHandle:true}){
			await this.$http.post(`/business/camera/capture?timestamp=${this.$util.uuid()}`,{state:this.grInfo.grxh,deviceSerial:data.deviceSerial,channelNo:data.channelNo,isSave:false},{noLoad:true,...config}).then(async res=>{
				data.picUrl = res.picUrl;
			})
		},
		//errorImage
		async errorImage(e,device){
			await this.getDevicePic(device);
		},
		//实时预览
		async viewFn(device){
			let parmData = {
				appId:'wxf2b3a0262975d8c2',
				accessToken:'',
				deviceSerial:device.deviceSerial,//设备序列号
				channelNo:device.channelNo,//通道号，若为直连IPC通道号填写1
			}
			await this.$http.post('/business/camera/getToken',{type:'user',state:this.grInfo.grxh,force:true}).then(async r=>{
				parmData.accessToken = r;
				uni.openEmbeddedMiniProgram({
					appId: parmData.appId,
					path: `/pages/live/live?accessToken=${parmData.accessToken}&deviceSerial=${parmData.deviceSerial}&channelNo=${parmData.channelNo}`,
					success:(res)=>{
						console.log('打开成功：',res)
					}
				})	
			})
		},
		//摄像头绑定/解绑应用
		async appBindEquipmentFn(device){
			this.$com.showModal(`是否将此设备(${device.deviceName})与应用(${this.opt.zgmc})进行绑定?`,['取消','绑定']).then(async r=>{
				if(r.btnIndex==1){
					await this.$api.appBindEquipment({ywbh:this.opt.ywbh,appid:this.opt.appid,equid:device.zgxh}).then(async res=>{
						if(!device.app){
							device.app = [];
						}
						device.app.push(this.opt);
						await this.eventChannel.emit('acceptDataFromOpenedPage', {});
						this.$com.showModal(`恭喜您,绑定成功!是否前去详细配置?`,['暂不配置','去配置']).then(async re=>{
							if(re.btnIndex==1){
								this.goWebCamDetail(device)
							}
						})
					})
				}
			})
		},	
		async appRemoveEquipmentFn(device){
			this.$com.showModal(`是否解除此设备(${device.deviceName})与应用(${this.opt.zgmc})的绑定?解除后您的自动推理配置将失效!`,['取消','解除']).then(async r=>{
				if(r.btnIndex==1){
					await this.$api.appRemoveEquipment({ywbh:this.opt.ywbh,appid:this.opt.appid,equid:device.zgxh}).then(async res=>{
						let delIndex = device.app.findIndex(val=>val.ywbh==this.opt.ywbh);
						if(delIndex>-1){
							device.app.splice(delIndex,1);
						}
						await this.eventChannel.emit('acceptDataFromOpenedPage', {});
					})
				}
			})
		},
		//查看详情
		goWebCamDetail(device){
			uni.navigateTo({
				url:this.$util.objectToUrl('/pages/subPackages/webCam/detail',{deviceSerial:device.deviceSerial,channelNo:device.channelNo})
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
				.c{
					flex: 1;
					display: flex;
					justify-content: center;
					align-items: center;
					height: 36px;
					.c-text{
						color: #f0ad4e;
					}
				}
				.r{
					display: flex;
					justify-content: center;
					align-items: center;
					height: 50px;
				}
			}
		}
	}
}
.popup-content-container{
	width: 92vw;
	height: 72vh;
	min-width: 300px;
	max-width: 600px;
	margin-top: -5vh;
	overflow: hidden;
	box-sizing: border-box;
	background-color: #eee;
	border-radius: 4px;
	.popup-content-content{
		width: 100%;
		height: 100%;
		overflow: hidden;
		overflow-y: scroll;
		box-sizing: border-box;
		padding: 8px;
		.popup-content-list{
			width: 100%;
			min-height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;
			.popup-content-item{
				width: 100%;
				box-sizing: border-box;
				margin-bottom: 20px;
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				align-items: center;
				padding: 10px;
				background-color: #fff;
				border-radius: 4px;
				&:last-child{
					margin-bottom: 0;
				}
				.popup-content-item-t{
					margin-bottom: 10px;
					display: flex;
					justify-content: center;
					align-items: center;
					min-height: 60px;
					.img{
						min-width: 60px;
						width: 60px;
						height: 60px;
						margin: 0 5px;
					}
				}
				.popup-content-item-b{
					flex: 1;
					display: flex;
					flex-direction: column;
					justify-content: center;
					align-items: center;
					.popup-content-item-b-title{
						font-size: 18px;
					}
					.popup-content-item-b-tips{
						font-size: 14px;
					}
				}
			}
		}
	}
}
</style>
