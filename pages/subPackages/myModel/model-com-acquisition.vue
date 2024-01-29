<template>
	<view class="com-view">
		<view class="data-set">
			<view class="data-set-item data-set-item-name">
				<view class="item-l">
					<text>数据集名称:</text>
				</view>
				<view class="item-r">
					<text>我的数据集001</text>
					<text>修改</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-id">
				<view class="item-l">
					<text>数据集ID:</text>
				</view>
				<view class="item-r">
					<text>20240128</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-type">
				<view class="item-l">
					<text>数据集类型:</text>
				</view>
				<view class="item-r">
					<text>图片</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-mark">
				<view class="item-l">
					<text>标注状态:</text>
				</view>
				<view class="item-r">
					<text>46/50</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-btns">
				<view class="item-l">
					<text>操作:</text>
				</view>
				<view class="item-r">
					<text>注销</text>
					<text>查看</text>
					<text>导入</text>
				</view>
			</view>
		</view>
		<view class="data-set">
			<view class="data-set-item data-set-item-name">
				<view class="item-l">
					<text>数据集名称:</text>
				</view>
				<view class="item-r">
					<text>我的数据集001</text>
					<text>修改</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-id">
				<view class="item-l">
					<text>数据集ID:</text>
				</view>
				<view class="item-r">
					<text>20240128</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-type">
				<view class="item-l">
					<text>数据集类型:</text>
				</view>
				<view class="item-r">
					<text>图片</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-mark">
				<view class="item-l">
					<text>标注状态:</text>
				</view>
				<view class="item-r">
					<text>46/50</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-btns">
				<view class="item-l">
					<text>操作:</text>
				</view>
				<view class="item-r">
					<text>注销</text>
					<text>查看</text>
					<text>导入</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			dataSet:[]
		};
	},
	methods:{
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
</style>
