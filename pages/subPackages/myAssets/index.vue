<template>
	<view class="page-view" v-if="isShow">
		<view class="page-tabs">
			<v-tabs class="fww-tab" v-model="tabIndex" :tabs="tabs" :scroll="false" @change="onChangeFn"></v-tabs>
		</view>
		<view class="page-content">
			<template v-if="asstesData[tabIndex].list.length==0">
				<view style="display: flex;justify-content: center;align-items: center;color: #999;margin-top: 25vh;">暂无数据</view>
			</template>
			<template v-else v-for="(item,index) in asstesData[tabIndex].list">
				<view class="tabs-item" :key="index">
					<view class="tab-item">
						<view class="l">
							<image lazy-load class="tab-item-image" src="../../../static/AI.png" mode="scaleToFill"></image>
						</view>
						<view class="r">
							<view class="r-i">
								<view class="r-i-l">
									<view><text>{{item.hdmc}}</text></view>							
									<template v-if="item.zt==-1"><view style="color: #dd524d;font-size: 14px;letter-spacing: 0;"><text>(已失效)</text></view></template>
									<template v-if="item.zt==0"><view style="color: #4baffe;font-size: 14px;letter-spacing: 0;"><text>(正在生成...)</text></view></template>
									<template v-if="item.zt==1"><view style="color: #4cd964;font-size: 14px;letter-spacing: 0;"><text>(已完成)</text></view></template>
								</view>
								<view class="r-i-r" v-if="item.zt==1">
									<view class="btn-view" @click="viewFn(item)">
										查看
									</view>
								</view>
							</view>
							<view class="r-i">
								<view class="">
									{{item.dh}}
								</view>
							</view>
							<view class="r-i">
								<view class="">
									{{item.cjsj}}
								</view>
							</view>
						</view>
					</view>
					<view class="sr-view" v-if="item.zgmc">
						{{item.zgmc}}
					</view>
				</view>
			</template>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isShow:false,
			tabIndex:0,
			tabs: [],
			asstesData:[
				{
					tabName:'贺卡生图',
					url:'/iinew/business/queryAiBusinessList',
					pageNum:1,
					pageSize:10,
					pageTotal:0,
					defaultData:{
						ywdyxh:'30010280',
						ywxlxh:'30010110'
					},
					hasLoadDone:false,
					viewPath:'/pages/subPackages/cardlist/cardimg',
					list:[]
				},
				{
					tabName:'贺卡成片',
					url:'/iinew/business/queryAiBusinessList',
					pageNum:1,
					pageSize:10,
					pageTotal:0,
					defaultData:{
						ywdyxh:'30010280',
						ywxlxh:'30010114'
					},
					hasLoadDone:false,
					viewPath:'/pages/subPackages/video/videoedit',
					list:[]
				},
				{
					tabName:'菜品营养',
					url:'/iinew/business/queryAiBusinessList',
					pageNum:1,
					pageSize:10,
					pageTotal:0,
					defaultData:{
						ywdyxh:'30010280',
						ywxlxh:'30010113'
					},
					hasLoadDone:false,
					viewPath:'/pages/subPackages/ai-Identification/index',
					list:[]
				},
				{
					tabName:'盖被子',
					url:'/iinew/business/queryAiBusinessList',
					pageNum:1,
					pageSize:10,
					pageTotal:0,
					defaultData:{
						ywdyxh:'30010280',
						ywxlxh:'30010112'
					},
					hasLoadDone:false,
					viewPath:'/pages/subPackages/ai-Identification/index',
					list:[]
				}
			],
		};
	},
	async onLoad() {
		await this.$com.showLoading();
		this.asstesData.forEach(val=>{
			this.tabs.push(val.tabName)
		});
		await this.getAssetsDataFn();
		this.isShow = true;
	},
	async onPullDownRefresh() {
		this.asstesData[this.tabIndex].pageNum = 1;
		await this.getAssetsDataFn();
		uni.stopPullDownRefresh();
	},
	async onReachBottom(){
		if(!this.asstesData[this.tabIndex].hasLoadDone){
			this.asstesData[this.tabIndex].pageNum ++;
			await this.getAssetsDataFn();
		}
	},
	methods:{
		async getAssetsDataFn(){
			await this.$http.post(this.asstesData[this.tabIndex].url,{pageNum:this.asstesData[this.tabIndex].pageNum,pageSize:this.asstesData[this.tabIndex].pageSize,...this.asstesData[this.tabIndex].defaultData}).then(async res=>{
				if(this.asstesData[this.tabIndex].pageNum==1){
					this.asstesData[this.tabIndex].list = res;
				}else{
					this.asstesData[this.tabIndex].list.push(...res);
				}
				if(res.length==0){
						this.asstesData[this.tabIndex].hasLoadDone = true;
					}else{
						this.asstesData[this.tabIndex].hasLoadDone = false;
					}
				
			})
		},
		async onChangeFn(index) {
			this.asstesData[index].pageNum==1;
			await this.getAssetsDataFn();
			uni.pageScrollTo({
				scrollTop:0
			})
		},
		viewFn(item){
			if(item.zt==1){
				console.log(this.tabIndex)
				console.log(this.asstesData[this.tabIndex].viewPath)
				uni.navigateTo({
				  url: `${this.asstesData[this.tabIndex].viewPath}?ywbh=${item.ywbh}`,
				})
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.page-view {
	width: 100%;
	min-height: 100vh;
	position: relative;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
}
.page-tabs{
	width: 100%;
	min-height: 34px;
	box-sizing: border-box;
	position: sticky;
	top: 0;
	background-color: #f5f5f5;
	z-index: 2;
	padding: 2px 10px;
}
.page-content{
	width: 100%;
	flex: 1;
	padding: 10px;
	box-sizing: border-box;
}
.tabs-item{
	width: 100%;
	margin-bottom: 20px;
	background-color: #fff;
	border-radius: 4px;
	overflow: hidden;
	padding: 10px;
	box-sizing: border-box;
	.tab-item{
		width: 100%;
		box-sizing: border-box;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		.l{
			margin-right: 20px;
			width: 90px;
			height: 90px;
			.tab-item-image{
				width: 100%;
				height: 100%;
			}
		}
		.r{
			flex: 1;
			height: 90px;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			align-items: center;
			letter-spacing: 1px;
			.r-i{
				width: 100%;
				display: flex;
				justify-content: space-between;
				align-items: center;
				.r-i-l{
					display: flex;
					justify-content: flex-start;
					align-items: flex-end;
				}
				.r-i-r{
					.btn-view{
						height: 30px;
						box-sizing: border-box;
						display: flex;
						justify-content: center;
						align-items: center;
						@include linearGradient(90deg,#4baffe,#1E83FF)
						color: #fff;
						min-width: 65px;
						margin-left: 15px;
						border-radius: 4px;
						font-size: 14px;
						letter-spacing: 2px;
					}
				}
			}
		}
	}
	.sr-view{
		padding: 5px 10px 0;
		box-sizing: border-box;
		white-space: nowrap;
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		color: #666;
		border-top: 1px solid #999;
		margin-top: 10px;
	}
	.btns-view{
		width: 100%;
		box-sizing: border-box;
		display: flex;
		justify-content: flex-end;
		padding: 5px 10px 0;
		border-top: 1px solid #999;
		.btn-view{
			height: 34px;
			box-sizing: border-box;
			display: flex;
			justify-content: center;
			align-items: center;
			background-color: $primary;
			color: #fff;
			min-width: 65px;
			margin-left: 15px;
			border-radius: 4px;
			font-size: 14px;
			letter-spacing: 2px;
		}
	}
}
</style>
