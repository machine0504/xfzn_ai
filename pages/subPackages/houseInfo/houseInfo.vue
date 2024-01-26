<template>
	<view class="fww-house-info-view  uni-px-8 uni-pt-8">
		<view class="fww-forms">
			<uni-forms ref="form" :modelValue="formData">
				<uni-forms-item name="city">
					<fww-input label="城市" trim v-model="formData.city"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="xqyh">
					<fww-input label="小区名称" trim v-model="formData.xqyh" hint="小区名称"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="zl">
					<fww-input label="地址" type="textarea" autoHeight v-model="formData.zl"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
				<uni-forms-item name="qwjg">
					<fww-input label="期望售价"  trim v-model="formData.qwjg" suffix="万元"></fww-input>
				</uni-forms-item>
			</uni-forms>
		</view>
    <!-- placeholder -->
    <view class="placeholder-view" :style="{'--fixed-bottom':btnBottom}">
    </view>
    <!-- btn -->
    <view class="btn-view uni-px-7 fixed-bottom" :style="{'--fixed-bottom':btnBottom}">
    	<button class="fww-btn-primary" type="primary" @click="payFn">房源发布</button>
    </view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				btnBottom:'0',
				grInfo:{},
				formData:{
					
				}
			}
		},
		onReady() {
			this.btnBottom = this.$util.ENV.safeBottom +'px';
			this.formData.city = this.$store.getters['moduleLogin/getCity'];
		},
		mounted(){
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		},
		
		methods: {
			
		}
	}
</script>

<style lang="scss" scoped>
.placeholder-view{
	width: 100%;
	box-sizing: border-box;
	height: calc(var(--fixed-bottom) + 61px);
}
.btn-view{
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding-top: 5px;
	padding-bottom: calc(var(--fixed-bottom) + 10px);
	background-color: #fff;
	z-index: 3;
}
</style>
