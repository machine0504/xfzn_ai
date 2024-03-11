<template>
	<view class="com-view">
		<view class='model-list-title'>已根据您上传数据集时选择的分类自动完成标记，无需手工标记</view>
		<view class="data-set" v-for='item in datalist' >
			<view class="data-set-item data-set-item-name">
				<view class="item-l">
					<text>数据分类名称:</text>
				</view>
				<view class="item-r">
					<text>{{item.zgmc}}</text>
					
				</view>
			</view>
			<view class="data-set-item data-set-item-id">
				<view class="item-l">
					<text>数据分类ID:</text>
				</view>
				<view class="item-r">
					<text>{{item.zgxh}}</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-type">
				<view class="item-l">
					<text>数据分类类型:</text>
				</view>
				<view class="item-r">
					<text>{{type}}</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-mark">
				<view class="item-l">
					<text>已上传数据:</text>
				</view>
				<view class="item-r">
					<text>{{item.datalist}}</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-btns">
				<view class="item-l">
					<text>操作:</text>
				</view>
				<view class="item-r">
					<text class='model-button-query' @click='queryImgList(item)'>查看</text>
				</view>
			</view>
		</view>
	
	</view>
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	props:{
		ywbh:{
			type:String||Number||Object,
			default:()=>{return null}
		},
		ywxlxh:{
			type:String||Number||Object,
			default:()=>{return null}
		},
		datalist:{
			type:Array,
			default:()=>{return []}
		},
	},
	methods:{
		queryImgList(item){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}`,
			})
		},
	}
};
</script>

<style lang="scss" scoped>
.data-set{
	margin: 10px 0;
	background-color: #fff;
	padding: 5px;
	border-radius: 4px;
	.data-set-item{
		display: flex;
		justify-content: space-between;
		.item-l{
			
		}
		.item-r{
			
		}
		&.data-set-item-btns{
			.item-r{
				display: flex;
			}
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
}
.model-button-query{
	width: 70rpx;
	text-align: center;
	height: 100%;
	line-height: 100%;
	color: #33aef3;
	font-size: 30rpx;
	float: right;
}
.model-button-delete{
	width: 70rpx;
	text-align: center;
	height: 100%;
	line-height: 100%;
	color: #f56c6c;
	font-size: 30rpx;
	float: right;
}
.model-list-title{
	font-size: 32rpx;
	color: #0b0b0b;
	display: flex;
	justify-content: flex-start;
	
	
}
</style>
