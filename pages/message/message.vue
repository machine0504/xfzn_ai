<template>
	<view>
		<button class="fww-btn-primary" type="primary" @click="goModelFn">我的AI模型</button>
	</view>
</template>

<script>
export default {
	data() {
		return {};
	},
	methods: {
		goModelFn(){
			uni.navigateTo({
				url:'/pages/subPackages/myModel/model'
			})
		}
	}
};
</script>

<style lang="scss" scoped></style>
