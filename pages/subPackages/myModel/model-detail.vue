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
							<text class="zd">名称</text>：{{appData.zgmc}}
						</view>
						<view class="view-app-r-t">
							<text class="zd">所属者</text>：{{appData.grqch}}
						</view>
						<view class="view-app-r-t">
							<text class="zd">类型</text>：{{appData.sjywmc}}
						</view>
					</view>
				</view>
				<view class="view-desc">
					<view class="view-desc-view">
						<view class="l">
							<text class="zd">应用描述</text>：
						</view>
						<view class="r">
							{{appData.zgnr}}
						</view>
					</view>
				</view>
				<view class="view-model">
					<view class="view-model-view">
						<view class="view-model-item">
							<view class="l">
								<text class="zd">模型ID</text>：
							</view>
							<view class="r">
								{{appData.modelid}}
							</view>
						</view>
						<view class="view-model-item">
							<view class="l">
								<text class="zd">最新训练时间</text>：
							</view>
							<view class="r">
								{{appData.modelwcsj}}
							</view>
						</view>
						<view class="view-model-item">
							<view class="l">
								<text class="zd">最新训练结果</text>：
							</view>
							<view class="r" v-if="appData.shm">
								{{appData.shm}}
							</view>
						</view>
					</view>
				</view>
				<view class="view-setting">
					<view class="view-setting-title">
						<text class="hx"></text>
						<text class="t">发布设置</text>
						<text class="hx"></text>
					</view>
					<view class="view-setting-view">
						<view class="view-setting-item">
							<view class="l">
								<text class="zd">试用次数</text>：
							</view>
							<view class="r">
								5次
							</view>
						</view>
						<view class="view-setting-item">
							<view class="l">
								<text class="zd">使用价格</text>：
							</view>
							<view class="r">
								199.99元/永久
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="btn-view">
				<template v-if="canEdit">
					<button class="fww-btn-primary detail-view-btn" type="primary" @click="cs">确认发布</button>
				</template>
				<template v-else>
					<button class="fww-btn-warning detail-view-btn" type="warning" @click="cs">试用<text style="font-size: 12px;letter-spacing: 0;">(剩余5次)</text></button>
					<button class="fww-btn-primary detail-view-btn" type="primary" @click="cs">购买应用</button>
				</template>
			</view>
		</template>
		<prediction-model-poup ref="predictionModelPoupRef"></prediction-model-poup>
	</view>
</template>

<script>
export default {
	data() {
		return {
			grInfo:this.$store.getters['moduleGrInfo/getGrInfo'],
			show:false,
			ywbh:'',
			modelid:'',
			appData:{},
			canEdit:false,
		};
	},
	async onLoad(opt){
		await this.$onLaunched;
		if(opt.ywbh&&opt.modelid){
			this.ywbh = opt.ywbh;
			this.modelid = opt.modelid;
			await this.queryModelAppDetailFn();
		}else{
			await this.$com.showModal('参数错误!').then(()=>{
				uni.navigateBack();
			})
		}
	},
	methods:{
		cs(){
			this.$com.showInputModal('修改应用名称',this.appData.zgmc).then(res=>{
				console.log(res)
			})
		},
		//获取详情
		async queryModelAppDetailFn(){
			await this.$api.queryModelAppDetail({ywbh:this.ywbh,modelid:this.modelid}).then(async res=>{
				console.log('获取详情',res,this.grInfo)
				if(res.cjgr&&this.grInfo.grxh&&res.cjgr===this.grInfo.grxh){
					this.canEdit = true;
				}
				this.appData = res;
				this.show = true;
			})
		},
		//发布
		async deploymentFn() {
			await this.$com.showModal(`确定发布此应用？模型ID:${this.modelid}`,['取消','发布']).then(async(btnIndex)=>{
				if(btnIndex.btnIndex===1){
					await this.$com.showLoading();
					await this.$api.deployment({ ywbh: this.ywbh, modelId: this.modelid, xlzt: 3 }).then(async (res) => {
							await this.$com.showModal('恭喜您,发布成功!').then(async()=>{
								await this.queryModelAppDetailFn();
							})
						}).catch(async (err) => {
							await this.$com.hideLoading();
						});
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
	height: 100vh;
	overflow: hidden;
	position: relative;
	padding-bottom: 60px;
}
.xg{
	display: flex;
	justify-content: center;
	align-items: center;
	color: #4baffe;
	font-size: 15px;
	line-height: 19px;
}
.zd{
	display: inline-block;
	min-width: 50px;
	text-justify:justify;
	text-align-last: justify;
	color: #666;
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
			height: 85px;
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
				color: #666;
				white-space: nowrap;
			}
			.r{
				word-break: break-all;
				color: #555;
			}
		}
	}
	.view-model{
		box-sizing: border-box;
		padding: 0 10px 10px;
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
					color: #666;
					white-space: nowrap;
				}
				.r{
					word-break: break-all;
					color: #555;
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
			}
			.hx{
				width: 26%;
				height: 0;
				border-top: 1px solid #dbdbdb;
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
				justify-content: flex-start;
				align-items: flex-start;
				border-radius: 4px;
				padding: 5px 0;
				.l{
					color: #666;
					white-space: nowrap;
				}
				.r{
					word-break: break-all;
					color: #555;
				}
			}	
		}
	}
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
