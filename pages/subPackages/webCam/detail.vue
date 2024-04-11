<template>
	<view class="container">
		<!-- tab -->
		<view class="datail-tab">
			<uni-segmented-control class="bit-tab-segmented" :current="tabCurrent" :values="tabItems" style-type="button" active-color="#4baffe" @clickItem="onClickItem" />
		</view>
		<template v-if="tabCurrent===0">
			<view class="content-info" v-if="isShow">
				<!-- 设备在线 -->
				<view class="devices-view-item">
					<template v-if="device.status===1">
						<view class="devices-view-img">
							<image class="devices-img" lazy-load mode="widthFix" :src="device.picUrl" v-if="device.picUrl" @load="loadImage" @error="errorImage($event,device)"></image>
							<view class="play-view" @click="viewFn(device)">
								<image class="play-img" mode="widthFix" src="@/static/webCam/play.png"></image>
								<view class="zt-view">
									<image src="@/static/webCam/sxt_success.png" style="width: 25px;height: 25px"></image>
									<text class="success">在线</text>
								</view>
							</view>
						</view>
					</template>
					<template v-else>
						<view class="devices-view-img">
							<view class="play-view">
								<view class="ts-view">
									<image src="@/static/webCam/sxt_error.png" style="width: 45px;height: 45px"></image>
									<text class="error">设备已离线</text>
								</view>
							</view>
						</view>
					</template>
				</view>
				<!-- 基本信息 -->
				<view style="background-color: #fff;border-bottom-left-radius: 4px;border-bottom-right-radius: 4px;">
					<view class="devices-view-info" style="padding-top: 10px;">
						<view class="l">
							<text class="zd">设备名称</text>
						</view>
						<view class="r">
							<text>{{device.deviceName}}</text>
							<uni-icons @click="showInputModalFn('设备名称',device.deviceName,'deviceName')" type="compose" class="edit-icon"></uni-icons>
						</view>
					</view>
					<view class="devices-view-info" style="padding-bottom: 10px;">
						<view class="l">
							<text class="zd">设备序号</text>
						</view>
						<view class="r">
							<text>{{device.deviceSerial}}</text>
						</view>
					</view>
				</view>
				<!-- 已绑定应用配置 -->
				<view class="view-title">
					<text class="hx"></text>
					<text class="t">已绑定应用</text>
					<text class="hx"></text>
				</view>
				<template v-if="device.app&&device.app.length>0">
					<template v-for="(item,index) in device.app">
						<view class="bind-app" :key="index">
							<view class="bind-app-item bind-app-item-1">
								<view class="l">
									<text class="zd">应用名称</text>
								</view>
								<view class="r">
									{{item.zgmc}}
								</view>
							</view>
							<view class="bind-app-item bind-app-item-1">
								<view class="l">
									<text class="zd">业务编号</text>
								</view>
								<view class="r">
									{{item.ywbh}}
								</view>
							</view>
							<view class="bind-app-item bind-app-item-2">
								<view class="l">
									<text class="zd">通知方式</text>
								</view>
								<view class="r">
									<checkbox-group @change="checkboxChange">
										<label class="uni-list-cell uni-list-cell-pd" v-for="tzfs in tzfsCheckboxList" :key="item.value">
											<view>
												<checkbox :value="item.value" :checked="item.checked" />
											</view>
											<view>{{item.text}}</view>
										</label>
									</checkbox-group>
								</view>
							</view>
						</view>
					</template>
				</template>
				<template v-else>
					<view class="bind-app-empty">
						暂未绑定应用
					</view>
				</template>
				<!-- 按钮 -->
				<view class="btn-view">
					<button class="fww-btn-primary detail-view-btn" type="primary">
						<text>保存</text>
					</button>
				</view>
			</view>
		</template>
		<template v-else-if="tabCurrent===1">
			<view style="width: 100%;min-height: 300px;margin-bottom: 10px;background-color: red;">
				1
			</view>
			<view style="width: 100%;min-height: 300px;margin-bottom: 10px;background-color: red;">
				2
			</view>
			<view style="width: 100%;min-height: 300px;margin-bottom: 10px;background-color: red;">
				3
			</view>
			<view style="width: 100%;min-height: 300px;margin-bottom: 10px;background-color: red;">
				4
			</view>
		</template>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isShow:false,
			isLogin:false,
			grInfo:{},
			device:{},
			opt:{},
			tabItems:['详细信息','推理记录'],
			tabCurrent:0,
			swiperCurrent:0,
			pageData:{
				pageNum:1,
				pageSize:10
			},
			tzfsCheckboxList:[
				{
					value:'xcx',
					text:'小程序通知',
					checked: 'true'
				},
				{
					value:'dx',
					text:'短信通知'
				}
			]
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
		//修改弹框
		showInputModalFn(title,content="",zd,tip=""){
			this.$com.showInputModal(title,`${content}`,tip).then(res=>{
				this.device[zd] = res;
			})
		},
		//获取设备信息
		async getDeviceDetail(data={},config={noLoad:true}){
			await this.$com.showLoading();
			await this.$api.getDeviceInfo({state:this.grInfo.grxh,deviceSerial:this.opt.deviceSerial,channelNo:this.opt.channelNo},config).then(async res=>{
				this.device = res;
				uni.setNavigationBarTitle({
					title:this.device.deviceName
				})
				this.isShow =true;
			}).catch(async err=>{
				await this.$com.hideLoading();
			})
		},
		//获取推理结果
		async queryAppResult(data={},config={noLoad:true}){
			await this.$api.queryAppResult({equid:this.opt.deviceSerial,...this.pageData,...data},config)
		},
		//loadImage
		async loadImage(){
			await this.$com.hideLoading();
		},
		//errorImage
		async errorImage(e,device){
			await this.getDeviceDetail({},{noLoad:true});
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
		//tab切换
		async onClickItem(e) {
			if (this.tabCurrent !== e.currentIndex) {
				this.tabCurrent = e.currentIndex;
				if(this.tabCurrent===1){
					await this.queryAppResult();
				}
			}
		},
	}
};
</script>

<style lang="scss" scoped>
.container{
	box-sizing: border-box;
	width: 100%;
	min-height: 100vh;
	position: relative;
	background-color: #eee;
	padding: 0 10px 60px;
}
.zd{
	display: inline-block;
	min-width: 50px;
	text-justify:justify;
	text-align-last: justify;
	color: #666;
	position: relative;
	padding-right: 5px;
	margin-right: 8px;
	&::after{
		content: ':';
		width: 5px;
		position: absolute;
		top: 0;
		bottom: 0;
		right: 0;	
	}
	&.no-m::after{
		content: none;
	}
}
.view-title{
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 18px;
	letter-spacing: 2px;
	margin-bottom: 10px;
	line-height: 35px;
	.t{
		padding: 0 5px;
		white-space: nowrap;
		text-shadow: 0 3px 5px #4baffe;
	}
	.hx{
		width: 26%;
		height: 0;
		border-top: 1px solid #dbdbdb;
		box-shadow: 0 3px 5px #4baffe;
	}
}
.datail-tab{
	padding: 5px 0;
	position: sticky;
	top: 0;
	z-index: 99;
	background-color: #eee;
}
.content-info{
	position: relative;
	box-sizing: border-box;
	width: 100%;
	height: 100%;
	.devices-view-item{
		box-sizing: border-box;
		width: 100%;
		height: auto;
		overflow: hidden;
		background-color: #fff;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		position: relative;
		border-top-left-radius: 4px;
		border-top-right-radius: 4px;
		.devices-view-img{
			overflow: hidden;
			width: 100%;
			box-sizing: border-box;
			aspect-ratio:1/0.5;
			position: relative;
			background-color: #333;
			max-width: 600px;
			max-height: 300px;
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
		}
	}
	.devices-view-info{
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		border-radius: 4px;
		padding: 5px 8px;
		width: 100%;
		box-sizing: border-box;
		.l{
			color: #666;
			white-space: nowrap;
		}
		.r{
			word-break: break-all;
			color: #555;
			display: flex;
			justify-content: center;
			align-items: center;
			min-height: 25px;
		}
	}
	.bind-app{
		position: relative;
		background-color: #fff;
		border-radius: 4px;
		overflow: hidden;
		padding: 8px;
		.bind-app-item{
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
		}
	}
	.bind-app-empty{
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #fff;
		min-height: 130px;
		color: #999;
		border-radius: 4px;
		margin-bottom: 10px;
	}
	.btn-view{
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 6px 10px 10px;
		background-color: #f5f5f5;
		.detail-view-btn{
			height: 44px;
			font-size: 16px;
			display: flex;
			justify-content: center;
			align-items: center;
			letter-spacing: 1px;
			width: 100%;
			margin: 0 5px;
		}
	}
}
</style>
