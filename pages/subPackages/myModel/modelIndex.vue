<template>
	<view class='model-page'>
		<view class='model-tab-content'>
			<view class='model-tab'>
				<view  @click="modelBtnChange('acquisition')" :class="{'active-tab':indexType=='acquisition'}" class='model-tab-item'>数据采集</view>
				<view @click="modelBtnChange('training')" :class="{'active-tab':indexType=='training'}" class='model-tab-item'>模型训练</view>
			</view>
		</view>
	
		<view class='model-class-border1'></view>
		<view class='model-class-border2'></view>
		<view class="model-mode">
			<scroll-view scroll-y="true" class="scroll-Y" @scrolltolower="lowerFn">
				<model-com-acquisition :showUploadFile='showUploadFile' :ywbh="ywbh" :datalist="datalist" :LabelList="LabelList" :ywxlxh="ywxlxh" @queryData="queryData" @test='runTest' v-show="indexType=='acquisition'"></model-com-acquisition>
				<model-com-training   @fileUploadType="fileUploadType" ref="trainingRef" :ywbh="ywbh" :ywxlxh="ywxlxh"  v-show="indexType=='training'" ></model-com-training>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				indexType:'acquisition',
				ywbh:null,
				ywxlxh:null,
				dataname:'',
				datalist:[],
				LabelList:[],
				canTrainingBtn:false,
				zgmc:null,
				type:'图片分类',
				showUploadFile:'success',
			}
		},
		async onLoad(option) {
			await this.$onLaunched;
			if(option.ywbh&&option.ywbh!=null){
				this.ywbh= option.ywbh
				this.ywxlxh=option.ywxlxh
				this.zgmc = option.zgmc
				//如果参数等于这个 等于用户要求马上开始训练
				
				if(option.isTest&&option.isTest=='test'){
					this.runTest()
				}
				if(this.ywxlxh == '30010121'){
					this.type = '图片分类'
				}
				if(this.ywxlxh == '30010120'){
					this.type  = '文本分类'
				}
				if(this.ywxlxh == '30010122'){
					this.type  = '声音分类'
				}
				if(this.ywxlxh == '30010123'){
					this.type  = '视频分类'
				}
			
				this.queryData()
			}
		},
		async onShow(){
			if(this.ywbh&&this.ywbh!=null&&this.indexType=='acquisition'){
				this.queryData()
			}
		},
		methods: {
			async lowerFn(e){
				this.showUploadFile = e
			},
			modelBtnChange(type){
				if(this.indexType!=type){
					this.indexType = type;
				}
			},
			queryData(){
				this.$http.post('/model/category/query',{ywbh:this.ywbh}).then(res=>{
					this.datalist = res
				})
				this.$http.post('/iinew/file/queryFile',{pageNum:1,pageSize:20,ywbh:this.ywbh,shm:''}).then(res=>{
					this.LabelList = res
				})
			},
			fileUploadType(e){
				this.showUploadFile = e
			},
			//这里执行开始训练的方法
			async runTest(){
				await this.$com.showLoading();
				await this.$api.submitTrain({ywbh:this.ywbh},{noLoad:true}).then(async res=>{
					await this.$com.hideLoading();
					this.$refs.trainingRef.getTrainingList();
					await this.modelBtnChange('training');
				}).catch(async err=>{
					await this.$com.hideLoading();
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
.model-page{

	height: 100vh;
	padding-bottom: 50rpx;
	padding-top: 80rpx;
	overflow: hidden;
	box-sizing: border-box;
	
}
.model-tab-content{
	position: fixed;
	top: 0rpx;
	height: 80rpx;
	width: 100%;
	z-index: 98;
}
.model-tab{
	
	display: flex;
	justify-content: space-around;
	height: 80rpx;
	background: #ffffff;
	
	.model-tab-item{
		height: 80rpx;
		line-height: 80rpx;
		font-size: 32rpx;
		color:#000000;
		width: 130rpx;
		text-align: center;
	}
}
.active-tab{
	color: #568dea !important;
	border-bottom: 1rpx solid #568dea;
}
.model-class-border1{
		height: 1rpx;
		background: #f0f1f3;
		width: 100%;
		
	}
	.model-class-border2{
		height: 1rpx;
		background: #f9f9fa;
		width: 100%;
		margin-bottom: 30rpx;
	}
.model-mode{
	width: 100%;
	flex: 1;
	overflow: hidden;
	box-sizing: border-box;
	.scroll-Y{
		width: 100%;
		height: 100%;
	}
} 
</style>
