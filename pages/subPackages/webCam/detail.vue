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
							<image class="devices-img" lazy-load mode="widthFix" :src="device.picUrl" v-if="device.picUrl" @error="errorImage($event,device)"></image>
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
					<view class="devices-view-info">
						<view class="l">
							<text class="zd">设备名称</text>
						</view>
						<view class="r">
							<text>{{device.deviceName}}</text>
							<uni-icons @click="showInputModalFn('设备名称',device.deviceName,'deviceName')" type="compose" class="edit-icon"></uni-icons>
						</view>
					</view>
					<view class="devices-view-info">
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
							<view>
								<view class="bind-app-item bind-app-item-row">
									<view class="l">
										<text class="zd">应用名称</text>
									</view>
									<view class="r">
										{{item.zgmc}}
									</view>
								</view>
								<view class="bind-app-item bind-app-item-row">
									<view class="l">
										<text class="zd">业务编号</text>
									</view>
									<view class="r">
										{{item.ywbh}}
									</view>
								</view>
								
							</view>
							<view style="box-sizing: border-box;display: flex;justify-content: center;align-items: center;min-height: 40px;border-top: 1px solid #eee;">
								<text style="line-height: 30ox;color: #dd524d;padding: 3px 10px;" @click="appRemoveEquipmentFn(item)">解除绑定</text>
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
					<button class="fww-btn-primary detail-view-btn" type="primary" @click="saveFn">
						<text>保存</text>
					</button>
				</view>
			</view>
		</template>
		<template v-else-if="tabCurrent===1">
			<view class="content-list">
				<template v-if="resultList.length<1">
					<view style="display: flex;justify-content: center;align-items: center;min-height: 300px;color: #999;">
						暂未获取到推理数据
					</view>
				</template>
				<template v-else>
					<template v-for="(list,index) in resultList">
						<view :key="index" class="content-list-view">
							<view class="content-list-view-item">
								<view class="l">
									<text class="zd">推理时间</text>
								</view>
								<view class="r">
									{{list.cjsj}}
								</view>
							</view>
							<view class="content-list-view-item" style="align-items: center;">
								<view class="l">
									<text class="zd">推理结果</text>
								</view>
								<view class="r">
									<view class="fl-text">
										{{list.zgnr.max_label}}
									</view>
								</view>
							</view>
							<view class="content-list-view-item">
								<view class="l">
									<text class="zd">推理数据</text>
								</view>
								<view class="r">
									<view style="color: #4baffe;padding: 0 5px;" @click="previewImage(list.zgnr.inputData)">点击查看</view>
								</view>
							</view>
						</view>
					</template>
				</template>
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
			isResultLoad:false,
			isResultLoadDone:false,
			pageData:{
				pageNum:1,
				pageSize:20
			},
			resultList:[],
			tzfsCheckboxList:[
				{
					value:'btz',
					text:'不通知',
				},
				{
					value:'wxtz',
					text:'微信通知',
				}
			],
			tzflCheckboxList:[
				{
					value:'fl1',
					text:'分类1',
				},
				{
					value:'fl2',
					text:'分类2分类2',
				}
			]
		};
	},
	async onLoad(opt) {
		this.opt = opt;
		this.eventChannel = this.getOpenerEventChannel();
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
	onReady(){
		console.log('onReady')
	},
	async onPullDownRefresh() {
		if(this.tabCurrent===1){
			this.pageData.pageNum = 1;
			this.isResultLoadDone = false;
			this.resultList = [];
			await this.queryAppResult({},{noLoad:false});
		}
		uni.stopPullDownRefresh();
	},
	onReachBottom(){
		if(!this.isResultLoadDone&&!this.isResultLoad&&this.tabCurrent===1){
			this.pageData.pageNum++;
			this.queryAppResult()
		}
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
				this.device.channelNo = this.opt.channelNo;
				uni.setNavigationBarTitle({
					title:this.device.deviceName
				})
				this.isShow =true;
				await this.$com.hideLoading();
			}).catch(async err=>{
				await this.$com.hideLoading();
			})
		},
		//单个设备抓图
		async getDevicePic(data={},config={noLoad:true,noHandle:true}){
			await this.$http.post(`/business/camera/capture?timestamp=${this.$util.uuid()}`,{state:this.grInfo.grxh,deviceSerial:this.device.deviceSerial,channelNo:this.device.channelNo,isSave:false},{noLoad:true,...config}).then(async res=>{
				data.picUrl = res.picUrl;
			})
		},
		//保存配置
		async saveFn(){
			await this.$com.showLoading();
			await this.$http.post(`/business/camera/update`,{state:this.grInfo.grxh,deviceSerial:this.device.deviceSerial,deviceName:this.device.deviceName},{noLoad:true}).then(async res=>{
				await this.getDeviceDetail({state:this.grInfo.grxh,deviceSerial:this.device.deviceSerial,channelNo:this.device.channelNo});
				await this.eventChannel.emit('acceptDataFromOpenedPage', {});
			}).catch(async err=>{
				await this.$com.hideLoading();
			})
		},
		//获取推理结果
		async queryAppResult(data={},config={noLoad:true}){
			this.isResultLoad = true;
			await this.$api.queryAppResult({equid:this.opt.deviceSerial,...this.pageData,...data},config).then(async res=>{
				if(res.length<this.pageData.pageNum){
					this.isResultLoadDone = true;
				}
				res.forEach(val=>{
					val.zgnr = JSON.parse(val.zgnr)
				});
				if(this.pageData.pageNum===1){
					this.resultList = res;
				}else{
					this.resultList=[...this.resultList,...res];
				}
				this.isResultLoad = false;
			}).catch(err=>{
				this.isResultLoad = false;
			})
		},
		//errorImage
		async errorImage(e,device){
			console.log('errorImage')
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
		//摄像头解绑应用
		async appRemoveEquipmentFn(data){
			this.$com.showModal(`是否解除此设备(${this.device.deviceName})与应用(${data.zgmc})的绑定?)`,['取消','解除']).then(async r=>{
				if(r.btnIndex==1){
					await this.$api.appRemoveEquipment({ywbh:data.ywbh,appid:data.appid,equid:this.device.zgxh}).then(async res=>{
						let delIndex = this.device.app.findIndex(val=>val.ywbh==data.ywbh);
						if(delIndex>-1){
							this.device.app.splice(delIndex,1);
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
					this.pageData.pageNum = 1;
					this.isResultLoadDone = false;
					this.resultList = [];
					await this.queryAppResult({},{noLoad:false});
				}else{
					await this.getDevicePic();
				}
			}
		},
		//预览图片
		previewImage(imgsrc) {
			if (!imgsrc) {
				return false;
			}
			uni.previewImage({
				urls: [imgsrc]
			});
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
	padding: 0 10px 30px;
}
.zd{
	display: inline-block;
	min-width: 50px;
	text-justify:justify;
	text-align-last: justify;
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
	padding-bottom: 20px;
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
		padding: 5px 8px;
		width: 100%;
		box-sizing: border-box;
		&:first-child{
			padding-top: 10px;
		}
		&:last-child{
			padding-bottom: 10px;
		}
		.l{
			color: #777;
			white-space: nowrap;
		}
		.r{
			word-break: break-all;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
	.bind-app{
		position: relative;
		background-color: #fff;
		border-radius: 4px;
		overflow: hidden;
		margin-bottom: 20px;
		.bind-app-item{
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
			padding: 5px 8px;
			width: 100%;
			box-sizing: border-box;
			&:first-child{
				padding-top: 10px;
			}
			&:last-child{
				padding-bottom: 10px;
			}
			&.bind-app-item-row{
				flex-direction: row;
			}
			&.bind-app-item-column{
				flex-direction: column;
			}
			.l{
				color: #777;
				white-space: nowrap;
			}
			.r{
				word-break: break-all;
				display: flex;
				justify-content: center;
				align-items: center;
			}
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
.fl-text{
	display: flex;
	justify-content: flex-start;
	align-items: center;
	background-color: #4baffe;
	color: #fff;
	border-radius: 4px;
	padding: 2px 5px;
	min-width: 60px;
	word-break: break-all;
}
.content-list-view{
	background-color: #fff;
	border-radius: 4px;
	margin:10px 0;
	.content-list-view-item{
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		padding: 5px 8px;
		width: 100%;
		box-sizing: border-box;
		&:first-child{
			padding-top: 10px;
		}
		&:last-child{
			padding-bottom: 10px;
		}
		.l{
			color: #777;
			white-space: nowrap;
		}
		.r{
			word-break: break-all;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
}

</style>
