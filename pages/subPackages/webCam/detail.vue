<template>
	<view class="container">
		<view class="content">
			<view class="devices-view uni-mt-2">
				<view class="devices-view-list uni-mb-15">
					<!-- 设备在线 -->
					<view v-if="device.status===1" class="devices-view-item uni-ma-8">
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
								修改名称
							</view>
						</view>
						<view class="devices-view-text uni-px-5" style="height: 44px; border-top: 1px solid #eee;">
							<view class="l"></view>
							<view class="c" @click="goWebCamDetail(device)"><text class="c-text">查看详细></text></view>
							<view class="r" style="flex:1;"></view>
						</view>
					</view>
					<!-- 设备离线 -->
					<view v-else class="devices-view-item uni-ma-8">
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
			device:{},
			opt:{}
		};
	},
	onLoad(opt) {
		this.opt = opt;
	},
	onReady(){
		console.log('onReady')
	},
	async onShow() {
		console.log('onShow')
		await this.$com.showLoading('获取设备信息');
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if(!this.isLogin){
			if(this.$store.getters['moduleLogin/getToken']){
				await this.$com.autoLogin();
			}else if(this.$store.getters['moduleLogin/getOpenid']){
				await this.$com.wxLogin();
			}
		}
		await this.getDeviceDetail();
	},
	async onPullDownRefresh() {
		uni.stopPullDownRefresh();
	},
	methods:{
		//获取设备信息
		async getDeviceDetail(data={},config={}){
			await this.$http.post(`/business/camera/listDevice?timestamp=${this.$util.uuid()}`,{state:this.grInfo.grxh},config).then(async res=>{
				this.device = res[0];
			}).catch(async err=>{
				await this.$com.hideLoading();
			})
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
			this.$com.showModal(`是否将此设备(${device.deviceName})与应用(${this.opt.zgmc})进行绑定?)`,['取消','绑定']).then(async r=>{
				if(r.btnIndex==1){
					await this.$api.appBindEquipment({ywbh:this.opt.ywbh,appid:this.opt.appid,equid:device.zgxh}).then(async res=>{
						if(!device.app){
							device.app = [];
						}
						device.app.push(this.opt);
						await this.eventChannel.emit('acceptDataFromOpenedPage', {});
					})
				}
			})
		},	
		async appRemoveEquipmentFn(device){
			this.$com.showModal(`是否解除此设备(${device.deviceName})与应用(${this.opt.zgmc})的绑定?)`,['取消','解除']).then(async r=>{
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
