<template>
	<view class="page-view">
		<view class="img-view">
			<image src="" mode=""></image>
		</view>
		<view class="result-view">
			<scroll-view scroll-y="true" class="scroll-Y">
				123
			</scroll-view>
		</view>
		<view class="btn-view">
			<button class="fww-btn-primary" type="primary">上传菜品</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	methods:{
		
	}
};
</script>

<style lang="scss" scoped>
.page-view{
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
.img-view{
	width: 100%;
}
.result-view{
	flex: 1;
	width: 100%;
	overflow: hidden;
}
.btn-view{
	
}
</style>
