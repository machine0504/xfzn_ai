<template>
	<view>
		模型
		<button class="fww-btn-primary" type="primary" @click="goAcquisitionFn">图片分类</button>
	</view>
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	methods:{
		goAcquisitionFn(){
			uni.navigateTo({
				url:'/pages/subPackages/myModel/index'
			})
		}
	}
};
</script>

<style lang="scss" scoped>

</style>
