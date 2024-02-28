<template>
	<view class="model-view">
		<view class="model-title">
			<text>当前模型: </text>
			<text style="color: #4baffe;"> 图像分类-我的模型1</text>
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
				<model-com-acquisition :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh" @queryData="queryData" @createYwbh="createYwbh" v-if="indexType=='acquisition'"></model-com-acquisition>
				<model-com-pretreatment :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh" v-else-if="indexType=='pretreatment'"></model-com-pretreatment>
				<model-com-marking v-else-if="indexType=='marking'" :ywbh="ywbh" :datalist="datalist" :ywxlxh="ywxlxh"></model-com-marking>
				<model-com-training ref="trainingRef" v-else-if="indexType=='training'" :ywbh="ywbh" :ywxlxh="ywxlxh" @canTraining="canTrainingFn"></model-com-training>
				<model-com-evaluation v-else-if="indexType=='evaluation'"></model-com-evaluation>
				<model-com-deployment v-else-if="indexType=='deployment'"></model-com-deployment>
				<model-com-maintain v-else-if="indexType=='maintain'"></model-com-maintain>		
			</scroll-view>
		</view>
		<view v-if="ywxlxh == '30010120'" class="model-input">
			<template v-if="indexType=='training'">
				<button class="fww-btn-primary" type="primary" style="width: 100%;" :disabled="!canTrainingBtn" @click="trainingFn">开始训练</button>
			</template>
			<template v-else-if="indexType=='evaluation'">
				<button class="fww-btn-primary" type="primary" style="width: 100%;">上传图片</button>
			</template>
			<template v-else>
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
			datalist:[{}],
			canTrainingBtn:false
		};
	},
	onLoad(option) {
		if(option.ywbh&&option.ywbh!=null){
			this.ywbh= option.ywbh
			this.ywxlxh=option.ywxlxh
			this.init()
		}else{
			this.ywxlxh=option.ywxlxh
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
				if(trainingRef){
					trainingRef.pageData.pageNum++;
					await trainingRef.getTrainingList();
				}
			}
		},
		createYwbh(){
			console.log('11111')
			this.$refs['dialogInput'].open()
			// this.$http.post('/iinew/business/getYwbh',{llywmc:'AI创新新建',ywxlxh:this.ywxlxh}).then(res=>{
				
			// })
		},
		dialogInputConfirm(val) {
			if(val==''||val==null||val==undefined){
				return false
			}
			this.dataname = val
				// 关闭窗口后，恢复默认内容
				if(this.ywbh == null || this.ywbh==undefined ||this.ywbh == ''){
					this.$http.post('/iinew/business/getYwbh',{llywmc:'AI创新新建',ywxlxh:this.ywxlxh}).then(res=>{
						this.ywbh = res.ywbh
						this.$http.post('/model/category/add',{ywbh:res.ywbh,zgmc:val}).then(wj=>{
							this.$refs['dialogInput'].close()
							this.$http.post('/model/application/createAppName',{ywbh:this.ywbh,zgmc:`${this.ywbh}小模型`,zgnr:'暂无'})
							this.$http.post('/model/category/query',{ywbh:this.ywbh}).then(res=>{
								this.datalist = res
							})
						})
						
					})
				}
				
			
		},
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
				let trainingRef =  this.$refs.trainingRef;
				if(trainingRef){
					await trainingRef.trainingFn();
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
