<template>
	<view class="page-view" v-if="isShow">
		<view class="page-tabs">
			<v-tabs class="fww-tab" v-model="tabIndex" :tabs="tabs" @change="onChangeFn"></v-tabs>
		</view>
		<view class="page-content">
			<view class="tabs-item" v-for="(item,index) in asstesData[tabIndex].list" :key="index" style="outline: 1px solid red;">
				{{item.ywbh}}
			</view>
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
					url:'/business/greetingCard/getCard',
					pageNum:1,
					pageSize:5,
					pageTotal:0,
					list:[]
				},
				{
					tabName:'贺卡成片',
					url:'/business/greetingCard/getCard',
					pageNum:1,
					pageSize:5,
					pageTotal:0,
					list:[]
				},
				{
					tabName:'菜品营养',
					url:'/business/greetingCard/getCard',
					pageNum:1,
					pageSize:5,
					pageTotal:0,
					list:[]
				},
				{
					tabName:'盖被子',
					url:'/business/greetingCard/getCard',
					pageNum:1,
					pageSize:5,
					pageTotal:0,
					list:[]
				},
				{
					tabName:'小模型',
					url:'/business/greetingCard/getCard',
					pageNum:1,
					pageSize:5,
					pageTotal:0,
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
		this.asstesData[this.tabIndex].pageNum ++;
		await this.getAssetsDataFn();
	},
	methods:{
		async getAssetsDataFn(){
			console.log(this.asstesData[this.tabIndex])
			await this.$http.post(this.asstesData[this.tabIndex].url,{pageNum:this.asstesData[this.tabIndex].pageNum,pageSize:this.asstesData[this.tabIndex].pageSize}).then(async res=>{
				if(this.asstesData[this.tabIndex].pageNum==1){
					this.asstesData[this.tabIndex].list = res.zjljs;
				}else{
					this.asstesData[this.tabIndex].list.push(...res.zjljs);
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
	height: 200px;
	margin-bottom: 20px;
	background-color: #fff;
}
</style>
