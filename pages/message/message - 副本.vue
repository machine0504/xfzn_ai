<template>
	<view>
		<view class="sticky" style="width: 100%;height: 100px;background-color: blue;" :style="{'--sticky-top':'0px'}">
			123
		</view>
		<scroll-view scroll-y="true" :height="`calc(${$util.ENV.safeHeight} - 10px)`">
			<view style="width: 100%;height: 400px;">1</view>
		</scroll-view>
		<view style="outline: 1px solid red;display: flex;">
			<button type="default">1</button>
			<textarea style="width: 100%;min-height: 30px;height: 30px;overflow: hidden;resize: none;"placeholder="输入" :show-confirm-bar="false"></textarea>
			<button type="default">2</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {};
	},
	created() {
		console.log(this.$util.ENV)
	},
	methods: {}
};
</script>

<style lang="scss" scoped></style>
