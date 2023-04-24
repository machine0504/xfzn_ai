<!-- 账号注册页 -->
<template>
	<view class="uni-content">
		<uni-forms ref="form" :value="formData" :rules="rules" validate-trigger="submit" err-show-type="toast">
			<uni-forms-item name="grqch" required>
				<uni-easyinput :inputBorder="false" :focus="focusgrqch" @blur="focusgrqch = false"
					class="input-box" placeholder="请输入姓名" v-model="formData.grqch" trim="both" />
			</uni-forms-item>
			<uni-forms-item name="zjhm" required>
				<uni-easyinput :inputBorder="false" :focus="focuszjhm" @blur="focuszjhm = false"
					class="input-box" placeholder="请输入居民身份证号码" v-model="formData.zjhm" trim="both" />
			</uni-forms-item>
			<button class="uni-btn" type="primary" @click="submit">绑定</button>
			<button @click="navigateBack" class="register-back">返回</button>
		</uni-forms>
	</view>
</template>

<script>
	import rules from './validator.js';
	import mixin from '@/uni_modules/uni-id-pages/common/login-page.mixin.js';
	import config from '@/uni_modules/uni-id-pages/config.js'
	import {
		store,
		mutations
	} from '@/uni_modules/uni-id-pages/common/store.js'
	export default {
		mixins: [mixin],
		data() {
			return {
				formData: {
					grqch: "",
					zjhm: "",
					zjlb:"居民身份证",
					openid:""
				},
				rules,
				focusgrqch: false,
				focuszjhm: false,
			}
		},
		onLoad(option) {
			this.formData.openid=option.openid
		},
		onReady() {
			this.$refs.form.setRules(this.rules)
		},
		onShow() {
			// #ifdef H5
			document.onkeydown = event => {
				var e = event || window.event;
				if (e && e.keyCode == 13) { //回车键的键值为13
					this.submit()
				}
			};
			// #endif
		},
		methods: {
			/**
			 * 触发表单提交
			 */
			async submit() {
				if(this.$refs.form.validate()){
					// await this.http.post('/yzh-sfzsmyz',{
					// 	grqch:this.formData.grqch,
					// 	zjhm:this.formData.zjhm
					// }).then(res=>{
						
					// })
					await this.http.post('/user/assignWxUserToLxdh',this.formData).then(async res=>{
						await this.http.post('/user/login',{openid:this.formData.openid}).then(res1=>{
							uni.navigateTo({
								url:'/pages/index/index'
							})
						}).catch(err1=>{
							uni.showToast({
								title:err1,
								icon:'none',
								duration:3000
							})
						})
					}).catch(err=>{
						uni.showToast({
							title:err,
							icon:'none',
							duration:3000
						})
					})
				}
			},
			navigateBack() {
				uni.navigateBack()
			},
		}
	}
</script>

<style lang="scss">
	@import "@/uni_modules/uni-id-pages/common/login-page.scss";

	@media screen and (max-width: 690px) {
		.uni-content {
			margin-top: 15px;
			height: 100%;
			background-color: #fff;
		}
	}

	@media screen and (min-width: 690px) {
		.uni-content {
			padding: 30px 40px 60px;
			max-height: 100%;
		}

		.link-box {
			/* #ifndef APP-NVUE */
			display: flex;
			/* #endif */
			flex-direction: row;
			justify-content: space-between;
			margin-top: 10px;
		}

		.link {
			font-size: 12px;
		}
	}

	.uni-content ::v-deep .uni-forms-item__label {
		position: absolute;
		left: -15px;
	}

	button {
		margin-top: 15px;
	}
</style>
