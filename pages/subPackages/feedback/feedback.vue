<template>
	<view class="page-feedback">
		<view class="textarea-box">
			<textarea class="textarea" placeholder-style="color:#333;" placeholder="请输入您的意见" maxlength="200" auto-focus
				auto-height />
		</view>
		<view class="button-box uni-mt-10">
			<button class="fww-btn-primary" @click='submit' type="primary">提交</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content: ''
			};
		},
		methods: {
			submit() {

			}
		}
	}
</script>

<style lang="scss" scoped>
	.page-feedback {
		padding: 10px;
		padding-top: 30px;

		.textarea-box {
			height: 300px;
			background-color: #fff;

			.textarea {
				width: 100%;
				height: 300px;
				padding: 10px;
			}
		}

		.button-box {
			margin-top: 20px;
		}
	}
</style>