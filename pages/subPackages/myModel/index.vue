<template>
	<view class="model-view">
		<view class="model-title">
			<text>当前应用: </text>
			<text style="color: #4baffe;"> {{type}}-{{zgmc}}</text>
		</view>
		<view class="model-btns">
			<view class="model-btn" :class="{'active':indexType=='acquisition'}" @click="modelBtnChange('acquisition')"><text>采集</text></view>
			<view class="model-btn" :class="{'active':indexType=='pretreatment'}" @click="modelBtnChange('pretreatment')"><text>预处理</text></view>
			<view class="model-btn" :class="{'active':indexType=='marking'}" @click="modelBtnChange('marking')"><text>标记</text></view>
			<view class="model-btn" :class="{'active':indexType=='training'}" @click="modelBtnChange('training')"><text>训练</text></view>
			<view class="model-btn" :class="{'active':indexType=='evaluation'}" @click="modelBtnChange('evaluation')"><text>评估</text></view>
			<view class="model-btn" :class="{'active':indexType=='deployment'}" @click="modelBtnChange('deployment')"><text>部署</text></view>
			<view class="model-btn" :class="{'active':indexType=='maintain'}" @click="modelBtnChange('maintain')"><text>维护</text></view>
		</view>
		<view class="model-mode">
			<scroll-view scroll-y="true" class="scroll-Y" @scrolltolower="lowerFn">
				<model-com-acquisition :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh" @queryData="queryData"  v-if="indexType=='acquisition'"></model-com-acquisition>
				<model-com-pretreatment :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh" v-else-if="indexType=='pretreatment'"></model-com-pretreatment>
				<model-com-marking v-else-if="indexType=='marking'" :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh"></model-com-marking>
				<model-com-training ref="trainingRef" v-else-if="indexType=='training'" :ywbh="ywbh" :ywxlxh="ywxlxh" @canTraining="canTrainingFn"></model-com-training>
				<model-com-evaluation ref="evaluationRef" v-else-if="indexType=='evaluation'" :ywbh="ywbh" :ywxlxh="ywxlxh" ></model-com-evaluation>
				<model-com-deployment ref="deploymentRef" v-else-if="indexType=='deployment'" :ywbh="ywbh" :ywxlxh="ywxlxh" ></model-com-deployment>
				<model-com-maintain ref="maintainRef" v-else-if="indexType=='maintain'" :ywbh="ywbh" :ywxlxh="ywxlxh" ></model-com-maintain>		
			</scroll-view>
		</view>
		<view class="model-input">
			<template v-if="indexType=='training'">
				<button class="fww-btn-primary" type="primary" style="width: 100%;" :disabled="!canTrainingBtn" @click="trainingFn">开始训练</button>
			</template>
			<template v-if="false">
				<view class="model-input-upload">
					<uni-icons type="plus" size="32"></uni-icons>
				</view>
				<view class="model-input-input">
					<input class="uni-input input-input" placeholder="请输入" />
				</view>
				<view class="model-input-send">
					<button class="fww-btn-success model-input-btn" type="success">发送</button>
				</view>
			</template>
		</view>
		<uni-popup ref="dialogInput" type="dialog">
		    <uni-popup-dialog ref="inputClose"  mode="input" title="数据集名称" :value="dataname"
		    	placeholder="请输入数据集名称" @confirm="dialogInputConfirm"></uni-popup-dialog>
		</uni-popup>
	</view>
</template>

<script>
	import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
export default {
	components: {
		uniPopupDialog
	},
	data() {
		return {
			indexType:'acquisition',
			ywbh:null,
			ywxlxh:null,
			dataname:'',
			datalist:[],
			canTrainingBtn:false,
			zgmc:null,
			type:'图片分类'
		};
	},
	onLoad(option) {
		if(option.ywbh&&option.ywbh!=null){
			this.ywbh= option.ywbh
			this.ywxlxh=option.ywxlxh
			this.zgmc = option.zgmc
			
			if(this.ywxlxh == '30010121'){
				this.ywxlxh = '图片分类'
			}
			if(this.ywxlxh == '30010120'){
				this.ywxlxh  = '文本分类'
			}
			if(this.ywxlxh == '30010122'){
				this.ywxlxh  = '声音分类'
			}
			if(this.ywxlxh == '30010123'){
				this.ywxlxh  = '视频分类'
			}
			
			this.init()
		}
	},
	methods:{
		init(){
			this.queryData()
		},
		modelBtnChange(type){
			if(this.indexType!=type){
				this.indexType = type;
			}
		},
		async lowerFn(e){
			if(this.indexType=='training'){
				let trainingRef =  this.$refs.trainingRef;
				if(trainingRef&&trainingRef.canLoadMore){
					trainingRef.pageData.pageNum++;
					await trainingRef.getTrainingList();
				}
			}
		},
		createModelClass(){
			this.$refs['dialogInput'].open()
		},
		dialogInputConfirm(val) {},
		queryData(){
			this.$http.post('/model/category/query',{ywbh:this.ywbh}).then(res=>{
				this.datalist = res
			})
		},
		//是否可以训练
		canTrainingFn(boolean){
			this.canTrainingBtn = boolean;
		},
		//开始训练
		async trainingFn(){
			if(this.indexType=='training'){
				let canNext = true;
				if(this.datalist.length>1){
					this.datalist.some(val=>{
						if(val.datalist<5){
							canNext = false;
							return true
						}
					})
				}else{
					await this.$com.showModal('训练模型至少需要有两个分类!').then(res=>{
						this.indexType = 'acquisition';
					})
					return false
				}
				if(canNext){
					let trainingRef =  this.$refs.trainingRef;
					if(trainingRef){
						if(trainingRef.trainingList.length<1){
							await this.$com.showModal('采集的数据量越多且各分类下的数据量相对平衡时,模型的训练效果越好!',['暂不训练','开始训练']).then(async res=>{
								if(res.btnIndex===1){
									await trainingRef.trainingFn();
								}
							})
						}else{
							await trainingRef.trainingFn();
						}
					}else{
						await this.$com.showToast('训练失败,请稍后重试!')
					}
				}else{
					await this.$com.showModal('每个分类下至少5条数据!').then(res=>{
						this.indexType = 'acquisition';
					})
				}
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.model-view{
	width: 100%;
	height: 100vh;
	position: relative;
	overflow: hidden;
	padding: 0 10px 10px;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
}
.model-title{
	width: 100%;
	line-height: 36px;
	min-height: 36px;
}
.model-btns{
	width: 100%;
	display: flex;
	justify-content: flex-start;
	align-items: center;
	min-height: 70px;
	margin-bottom: 10px;
	.model-btn{
		box-sizing: border-box;
		display: flex;
		justify-content: center;
		align-items: center;
		height: 70px;
		width: 40px;
		margin-right: 26rpx;
		background-color: #b7bdc6;
		&.active{
			background-color: $primary;
		}
		color: #fff;
		border-radius: 5px;
		&:last-child{
			margin-right: 0;
		}
		text{
			writing-mode: vertical-lr;
			display: inline-block;
			font-size: 14px;
			text-align: justify;
			text-align-last: justify;
			height: 45px;
		}
	}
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
.model-input{
	width: 100%;
	display: flex;
	justify-content: flex-start;
	align-items: center;
	padding-top: 7px;
	.model-input-input{
		flex:1;
		.input-input{
			padding: 8px 5px;
			border-radius: 4px;
			margin: 10px 10px 10px 5px;
			background-color: #fff;
		}
	}
}
.model-input-btn{
	height: 32px;
	font-size: 14px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	min-width: 70px;
}
</style>
