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
				<model-com-acquisition v-if="indexType=='acquisition'"></model-com-acquisition>
				<model-com-pretreatment v-else-if="indexType=='pretreatment'"></model-com-pretreatment>
				<model-com-marking v-else-if="indexType=='marking'"></model-com-marking>
				<model-com-training v-else-if="indexType=='training'"></model-com-training>
				<model-com-evaluation v-else-if="indexType=='evaluation'"></model-com-evaluation>
				<model-com-deployment v-else-if="indexType=='deployment'"></model-com-deployment>
				<model-com-maintain v-else-if="indexType=='maintain'"></model-com-maintain>		
			</scroll-view>
		</view>
		<view class="model-input" v-if="false">
			<view class="model-input-upload">
				<uni-icons type="plus" size="32"></uni-icons>
			</view>
			<view class="model-input-input">
				<input class="uni-input input-input" placeholder="请输入" />
			</view>
			<view class="model-input-send">
				<button class="fww-btn-success model-input-btn" type="success">发送</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			indexType:'acquisition'
		};
	},
	methods:{
		modelBtnChange(type){
			if(this.indexType!=type){
				this.indexType = type;
			}
		},
		lowerFn(e){
			console.log(e)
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
