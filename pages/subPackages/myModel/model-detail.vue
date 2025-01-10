<template>
	<view class="page-view">
		<template v-if="show">
			<view class="detail-view">
				<view class="view-app">
					<view class="view-app-l">
						<image class="img" src="@/static/logo.png" mode="scaleToFill"></image>
					</view>
					<view class="view-app-r">
						<view class="view-app-r-t">
							<text class="zd">名称</text>
							<view style="display: flex;justify-content: flex-start;align-items: flex-start;overflow: hidden;">
								<text style="flex: 1;">{{appData.zgmc}}</text>
								<uni-icons @click="showInputModalFn('应用名称',appData.zgmc,'zgmc')" v-if="canEdit" type="compose" class="edit-icon"></uni-icons>
							</view>
						</view>
						<view class="view-app-r-t">
							<text class="zd">所属者</text>{{appData.dwqch}}
						</view>
						<view class="view-app-r-t">
							<text class="zd">类型</text>{{appData.sjywmc}}
						</view>
					</view>
				</view>
				<view class="view-desc">
					<view class="view-desc-view">
						<view class="l">
							<text class="zd">应用描述</text>
						</view>
						<view class="r">
							{{appData.zgnr}}
						</view>
						<view class="r" v-if="canEdit">
							<uni-icons @click="showInputModalFn('应用描述',appData.zgnr,'zgnr')" type="compose" class="edit-icon"></uni-icons>
						</view>
					</view>
				</view>
				<view class="view-desc" v-if="appData.sjjfl&&appData.sjjfl.length>0">
					<view class="view-desc-view">
						<view class="l" style="margin-top: 6px;">
							<text class="zd">数据分类</text>
						</view>
						<view class="r" style="display: flex;justify-content: flex-start;align-items: flex-start;flex-wrap: wrap;">
							<template v-for="(item,index) in appData.sjjfl">
								<text class="fl-text" :key="index">{{item.flmc}}</text>
							</template>
						</view>
					</view>
				</view>
				
				<view class="view-setting">
					<view class="view-setting-title">
						<text class="hx"></text>
						<text class="t">应用统计</text>
						<text class="hx"></text>
					</view>
					<view class="view-setting-view">
						<view class="view-setting-item">
							<view class="l">
								<text class="zd">已售数量</text>
							</view>
							<view class="r">
								<text style="color:#4cd964;font-size: 18px;margin-right: 2px;">{{appData.buynum}}</text>
								<image src="@/static/kll.png" mode="scaleToFill" style="width: 20px;height: 20px;"></image>
							</view>
						</view>
						<view class="view-setting-item" v-if="canEdit">
							<view class="l">
								<text class="zd">已售总额</text>
							</view>
							<view class="r">
								<text style="color: #dd524d;font-size: 18px;margin-right: 2px;">{{appData.sumnum}}</text>元
							</view>
						</view>
						<view class="view-setting-item" v-else>
							<view class="l">
								<text class="zd">销售价格</text>
							</view>
							<view class="r">
								<text style="color: #dd524d;font-size: 18px;margin-right: 2px;margin-top: -1.5px;">{{appData.zgdj}}</text>元
							</view>
						</view>
					</view>
				</view>
				<view class="view-setting" v-if="appData.ywxlxh=='30010121'&&appData.sfqy===3&&(appData.isbuy===1||appData.isbuy===2)">
					<view class="view-setting-title">
						<text class="hx"></text>
						<text class="t">摄像头配置</text>
						<text class="hx"></text>
					</view>
					<view class="view-setting-view">
						<view class="device-t" style="display: flex;justify-content: flex-end;align-items: center;">
							<text style="font-size: 16px;color: #4baffe;line-height: 25px;" @click="goWebCamFn">我的摄像头</text>
						</view>
						<template v-if="appData.equipments&&appData.equipments.length>0">
						<view class="view-setting-item">
							<view class="l">
								<text class="zd no-m" style="color: #777;font-weight: 500;">设备名称</text>
							</view>
							<view class="r">
								<text style="color: #777;font-weight: 500;">操作</text>
							</view>
						</view>
							<template v-for="(device,index) in appData.equipments">
								<view :key="index" class="view-setting-item device-item" style="font-size: 15px;">
									<view class="l">
										<text class="zd no-m">{{device.zgmc}}</text>
									</view>
									<view class="r">
										<text style="color: #f0ad4e;margin-left: 8px;" @click="goWebCamDetail(device)">查看详细></text>
									</view>
								</view>
							</template>
						</template>
						<template v-else>
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="@/static/webCam/sxt_wzc.png" style="width: 44px;height: 44px;margin-bottom: 2px;margin-left: 4px;"></image>
								<text style="font-size: 14px;color: #999;line-height: 18px;">尚未绑定任何设备</text>
								<text style="font-size: 14px;color: #999;line-height: 18px;">请前往" <text style="color: #4baffe;" @click="goWebCamFn">我的摄像头</text> "绑定</text>
							</view>
						</template>
					</view>
				</view>
				<view class="view-setting" v-if="canEdit">
					<view class="view-setting-title">
						<text class="hx"></text>
						<text class="t">发布设置</text>
						<text class="hx"></text>
					</view>
					<view class="view-setting-view">
						<view class="view-setting-item">
							<view class="l">
								<text class="zd">试用次数</text>
							</view>
							<view class="r">
								<text>{{appData.zgsl}}次</text>
								<uni-icons @click="showInputModalFn('试用次数',appData.zgsl,'zgsl')" type="compose" class="edit-icon"></uni-icons>
							</view>
						</view>
						<view class="view-setting-item">
							<view class="l">
								<text class="zd">销售价格</text>
							</view>
							<view class="r">
								<text>{{appData.zgdj}}元</text>
								<uni-icons @click="showInputModalFn('销售价格',appData.zgdj,'zgdj')" type="compose" class="edit-icon"></uni-icons>								
							</view>
						</view>
					</view>
				</view>
				<view class="view-model">
					<view class="view-model-title">
						<text class="hx"></text>
						<text class="t">模型信息</text>
						<text class="hx"></text>
					</view>
					<view class="view-model-view">
						<view class="view-model-item">
							<view class="l">
								<text class="zd">模型ID</text>
							</view>
							<view class="r">
								{{appData.modelid}}
							</view>
						</view>
						<view class="view-model-item">
							<view class="l">
								<text class="zd">训练完成时间</text>
							</view>
							<view class="r">
								{{appData.modelwcsj}}
							</view>
						</view>
						<view class="view-model-item">
							<view class="l">
								<text class="zd">训练结果</text>
							</view>
							<view class="r" v-if="appData.shm">
								{{appData.shm}}
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="btn-view">
				<template v-if="canEdit">
					<button class="fww-btn-warning detail-view-btn" type="warning" style="flex: 2;" @click="saveAnddeploymentFn">
						<text style="font-size: 16px;letter-spacing: 0;">{{appData.isfb==1?'重新发布':'立即发布'}}</text>
					</button>
					<button v-if="!isDeployment" class="fww-btn-primary detail-view-btn" type="primary" style="flex: 2;" @click="predictionFn">
						<text style="font-size: 16px;letter-spacing: 0;">立即推理</text>
					</button>
				</template>
				<template v-else-if="appData.isbuy===0">
					<button class="fww-btn-error detail-view-btn" type="error" @click="predictionFn">
						<text style="font-size: 16px;letter-spacing: 0;">试用</text>
						<text style="font-size: 12px;letter-spacing: 0;">(剩余{{tryNum}}次)</text>
					</button>
					<button class="fww-btn-primary detail-view-btn" type="primary" @click="buyModelFn">
						<text style="font-size: 16px;letter-spacing: 0;">购买</text>
						<text style="font-size: 12px;letter-spacing: 0;">({{appData.zgdj}}元)</text>
					</button>
				</template>
				<template v-else-if="appData.isbuy===1">
					<button class="fww-btn-warning detail-view-btn" type="warning" style="flex: 1;" disable>
						<text style="font-size: 16px;letter-spacing: 0;">已购买</text>
					</button>
					<button class="fww-btn-primary detail-view-btn" type="primary" style="flex: 3;" @click="predictionFn">
						<text style="font-size: 16px;letter-spacing: 0;">立即推理</text>
					</button>
				</template>
			</view>
		</template>
		<prediction-model-poup ref="predictionModelPoupRef"></prediction-model-poup>
		<pay-type ref="payType" @payResult="payResult"></pay-type>
	</view>
</template>

<script>
import payType from '../components/pay-type/index.vue'
export default {
	components:{
		payType
	},
	data() {
		return {
			grInfo:this.$store.getters['moduleGrInfo/getGrInfo'],
			show:false,
			ywbh:'',
			modelid:'',
			appData:{},
			canEdit:false,
			tryNum:0,
			isDeployment:false
		};
	},
	async onLoad(opt){
		await this.$onLaunched;
		if(opt.ywbh&&opt.modelid){
			this.ywbh = opt.ywbh;
			this.modelid = opt.modelid;
			if(opt.isDeployment){
				this.isDeployment = true
			}
			await this.queryModelAppDetailFn();
		}else{
			await this.$com.showModal('参数错误!').then(()=>{
				uni.navigateBack();
			})
		}
	},
	methods:{
		//试用次数
		tryNumFn(){
			if(!this.appData.zgsl||+this.appData.zgsl<=0){
				this.tryNum = 0;
			}else if(+this.appData.zgsl>+this.appData.usenum){
				this.tryNum = +this.appData.zgsl - +this.appData.usenum;
			}else{
				this.tryNum = 0;
			}
		},
		//修改弹框
		showInputModalFn(title,content="",zd,tip=""){
			this.$com.showInputModal(title,`${content}`,tip).then(res=>{
				this.appData[zd] = res;
			})
		},
		//获取详情
		async queryModelAppDetailFn(opt = {}){
			await this.$api.queryModelAppDetail({ywbh:this.ywbh,modelid:this.modelid},opt).then(async res=>{
				console.log('获取详情',res,this.grInfo)
				if((res.cjgr&&this.grInfo.grxh&&res.cjgr===this.grInfo.grxh)||this.appData.isbuy===2){
					this.canEdit = true;
				}
				this.appData = res;
				this.tryNumFn();
				this.show = true;
			})
		},
		//试用
		predictionFn(item){
			if(this.tryNum>0||this.appData.isbuy===1||this.appData.isbuy===2){
				this.$refs.predictionModelPoupRef.predictionFn({
					ywbh:this.appData.ywbh,
					ywxlxh:this.appData.ywxlxh,
					modelid:this.appData.modelid,
					isSy:true,
					callBack:(res)=>{
						this.tryNum--;
					}
				})
			}else{
				this.$com.showModal('试用次数已使用完,您可以购买该应用继续体验!',['关闭','购买']).then(res=>{
					if(res.btnIndex===1){
						this.buyModelFn();
					}
				})
			}	
		},
		//购买
		async buyModelFn(){
			let orderObj={}
			orderObj={
				openid:this.$store.getters['moduleLogin/getOpenid'],
				ywbh:this.appData.ywbh,
				zffs:'ali'
			}
			console.log(this.$refs.payType)
			this.$refs.payType.openPopup(this.appData.ywbh)
			// await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
			// 	await this.$util.pay(order).then(async res=>{
			// 		await this.$com.showModal(res).then(async()=>{
			// 			await this.queryModelAppDetailFn();
			// 		})
			// 	}).catch(err=>{
			// 		this.$com.showToast(err)
			// 	})
			// })
		},
		//子组件回调事件
		async payResult(res){
			await this.$com.showModal(res).then(async()=>{
				await this.queryModelAppDetailFn();
			})
		},
		//保存并发布
		async saveAnddeploymentFn(){
			if(!this.appData.zgmc||this.appData.zgmc==''){
				await this.$com.showModal('应用名称不能为空!');
				return false;
			}
			if(!this.appData.zgsl||this.appData.zgsl==''||+this.appData.zgsl<0){
				await this.$com.showModal('试用次数应大于(等于)0次!');
				return false;
			}
			if(!this.appData.zgdj||this.appData.zgdj==''||+this.appData.zgdj<0){
				await this.$com.showModal('销售价格应大于(等于)0元!');
				return false;
			}
			await this.$com.showModal(`应用名称:${this.appData.zgmc},试用次数${this.appData.zgsl},销售价格${this.appData.zgdj}元!是否发布(更新)此应用?`,['取消','确定']).then(async(btnIndex)=>{
				if(btnIndex.btnIndex===1){
					await this.$api.upAppName(this.appData).then(async res=>{
						//判断单位还是个人
						if(this.grInfo.dwinfo.dwlb=='有房家庭'){
							//是否实名
							if(this.grInfo.smrz=='1'){
								//是否有银行卡信息
								if(this.grInfo.yhzh){
									//是否开通入驻
									if(this.grInfo.dwinfo.isrz=='1'){
										await this.deploymentFn();
									}else{
										uni.showModal({
											title:'提示',
											content:'发布应用需先开通分账入驻功能',
											confirmText:'前往',
											success: (resp) => {
												if(resp.confirm){
													uni.navigateTo({
														url:'/pages/subPackages/grinfo/fzinfo'
													})
												}
											}
										})
									}
								}else{
									uni.showModal({
										title:'提示',
										content:'发布应用需先完善银行卡基本信息',
										confirmText:'前往',
										success: (resp) => {
											if(resp.confirm){
												uni.navigateTo({
													url:'/pages/subPackages/grinfo/bkcard'
												})
											}
										}
									})
								}
							}else{
								uni.showModal({
									title:'提示',
									content:'发布应用需先完善个人实名信息',
									confirmText:'前往',
									success: (resp) => {
										if(resp.confirm){
											uni.navigateTo({
												url:'/pages/subPackages/grinfo/idcard'
											})
										}
									}
								})
							}
						}else{
							//是否有银行卡信息
							if(this.grInfo.dwinfo.yhzh){
								//是否开通入驻
								if(this.grInfo.dwinfo.isrz=='1'){
									//是否授权发票信息
									await this.$http.post('/zt/dw/queryDwAuthInfo',{}).then(async res=>{
										if(res){
											await this.deploymentFn();
										}else{
											uni.showModal({
												title:'提示',
												content:'发布应用需先填写发票收取授权信息',
												confirmText:'前往',
												success: (resp) => {
													if(resp.confirm){
														uni.navigateTo({
															url:'/pages/subPackages/grinfo/fzinfo'
														})
													}
												}
											})
										}
									})
								}else{
									uni.showModal({
										title:'提示',
										content:'发布应用需先开通分账入驻功能',
										confirmText:'前往',
										success: (resp) => {
											if(resp.confirm){
												uni.navigateTo({
													url:'/pages/subPackages/grinfo/fzinfo'
												})
											}
										}
									})
								}
							}else{
								uni.showModal({
									title:'提示',
									content:'发布应用需先完善单位银行卡基本信息',
									confirmText:'前往',
									success: (resp) => {
										if(resp.confirm){
											uni.navigateTo({
												url:'/pages/subPackages/grinfo/bkcard'
											})
										}
									}
								})
							}
						}
					}).catch(async (err) => {
						await this.$com.hideLoading();
					});	
				}
			})
		},
		//发布应用
		async deploymentFn(){
			await this.$api.deployment({ ywbh: this.appData.ywbh, modelId: this.appData.modelid, xlzt: 3 }).then(async (res) => {
					await this.$com.showModal('恭喜您,应用发布(更新)成功!').then(async()=>{
						uni.switchTab({
							url:'/pages/index/index'
						})
					})
				}).catch(async (err) => {
					await this.$com.hideLoading();
				});
		},
		//删除应用
		async delModelAppFn(){
			await this.$com.showModal(`确定要删除此应用(应用名称:${this.appData.zgmc})?`,['取消','确定删除']).then(async r=>{
				if(r.btnIndex==1){
					await this.$api.delModelApp({ywbh:this.appData.ywbh}).then(async res=>{
						await this.$com.showModal('应用已删除!').then(async()=>{
							uni.switchTab({
								url:'/pages/index/index'
							})
						})
					})
				}
			})
		},
		//我的摄像头
		goWebCamFn(){
			uni.navigateTo({
				url:this.$util.objectToUrl('/pages/subPackages/webCam/list',{isBind:true,zgmc:this.appData.zgmc,appid:this.appData.appid,ywbh:this.appData.ywbh}),
				events:{
					acceptDataFromOpenedPage: async acceptData=>{
						await this.queryModelAppDetailFn({noLoad:true,noHandle:true});
					},
				}
			})
		},
		//查看详细
		goWebCamDetail(device){
			let dataArr = device.zgnr.split(':');
			uni.navigateTo({
				url:this.$util.objectToUrl('/pages/subPackages/webCam/detail',{deviceSerial:dataArr[0],channelNo:dataArr[1]}),
				events:{
					acceptDataFromOpenedPage: async acceptData=>{
						await this.queryModelAppDetailFn({noLoad:true,noHandle:true});
					},
				}
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.page-view{
	box-sizing: border-box;
	width: 100%;
	min-height: 100vh;
	position: relative;
	padding-bottom: 60px;
}
.can-edit{
	color: #4baffe;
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
.fl-text{
	display: flex;
	justify-content: flex-start;
	align-items: center;
	background-color: #4baffe;
	color: #fff;
	border-radius: 4px;
	margin:5px;
	padding: 2px 5px;
	min-width: 60px;
	word-break: break-all;
	&:last-child{
		margin-bottom: 0;
	}
}
.detail-view{
	box-sizing: border-box;
	.view-app{
		box-sizing: border-box;
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		padding: 10px;
		.view-app-l{
			box-sizing: border-box;
			min-width: 85px;
			margin-right: 16px;
			.img{
				width: 85px;
				height: 85px;
				border-radius: 4px;
				overflow: hidden;
			}
		}
		.view-app-r{
			flex: 1;
			min-height: 85px;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			align-items: flex-start;
			box-sizing: border-box;
			padding: 2px 0;
			.view-app-r-t{
				box-sizing: border-box;
				width: 100%;
				display: flex;
				justify-content: flex-start;
				align-items: flex-start;
			}
		}
	}
	.view-desc{
		box-sizing: border-box;
		padding: 0 10px 10px;
		.view-desc-view{
			background-color: #fff;
			box-sizing: border-box;
			width: 100%;
			min-height: 40px;
			display: flex;
			justify-content: flex-start;
			align-items: flex-start;
			border-radius: 4px;
			padding: 8px 10px;
			.l{
				color: #777;
				white-space: nowrap;
			}
			.r{
				word-break: break-all;
			}
		}
	}
	.view-model{
		box-sizing: border-box;
		padding: 0 10px 10px;
		.view-model-title{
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
		.view-model-view{
			background-color: #fff;
			box-sizing: border-box;
			width: 100%;
			border-radius: 4px;
			padding: 8px 10px;
			overflow: hidden;
			.view-model-item{
				display: flex;
				justify-content: flex-start;
				align-items: flex-start;
				border-radius: 4px;
				padding: 5px 0;
				.l{
					color: #777;
					white-space: nowrap;
				}
				.r{
					word-break: break-all;
					letter-spacing: -0.1px;
				}
			}	
		}
	}
	.view-setting{
		box-sizing: border-box;
		padding: 0 10px 10px;
		.view-setting-title{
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
		.view-setting-view{
			background-color: #fff;
			box-sizing: border-box;
			width: 100%;
			border-radius: 4px;
			padding: 8px 10px;
			overflow: hidden;
			.view-setting-item{
				display: flex;
				justify-content: space-between;
				align-items: center;
				border-radius: 4px;
				padding: 5px 0;
				.l{
					color: #777;
					white-space: nowrap;
				}
				.r{
					word-break: break-all;
					display: flex;
					justify-content: center;
					align-items: flex-start;
					min-height: 25px;
				}
				&.device-item{
					.l{
						overflow: hidden;
						flex: 1;
						.zd{
							width: 100%;
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
							margin-right: 15px;
							text-align: initial;
							text-align-last: initial;
						}
					}
					.r{
						white-space: nowrap;
					}
				}
			}	
		}
	}
}
.del-view{
	box-sizing: border-box;
	padding: 10px 20px 20px;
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
</style>
