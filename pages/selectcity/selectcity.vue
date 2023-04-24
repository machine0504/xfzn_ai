<template>
	<view style="width: 100%;height: auto;overflow: hidden;" class="container">
		<view class="" style="width: auto;height: 44px;padding-left: 10px;display: flex;align-items: center;cursor: pointer;" @click="selectDqCity">
			<uni-icons type="location-filled" size="20"></uni-icons> 
			<text>当前定位城市:<text style="font-weight: bold;">{{dqcity}}</text></text>
		</view>
		<view class="" style="width: 100%;height: 1px;background-color: #ddd;"></view>
		<view class="" style="width: 100%;padding-left: 12px;height: auto;padding-bottom: 12px;">
			<view class="" style="width: 100;height: 44px;display: flex;align-items: center;">
				<text style="display: block;color: #ccc;">热门城市</text>
			</view>
			<view style="width: 95%;">
				<uni-row :gutter="24">
					<uni-col :xs="6" :sm="4" :md="4" :lg="3" v-for="(item,index) in hotcity" :key="index">
						<view class="" @click="selectHotCity(item)" style="text-align: center;border: 1px solid #ddd;margin-bottom: 12px;height: 56rpx;line-height: 56rpx;cursor: pointer;">
							{{item}}
						</view>
					</uni-col>
				</uni-row>
			</view>
			<!-- <uni-tag :text="item" :inverted="true" v-for="(item,index) in hotcity" :key="index"></uni-tag> -->
		</view>
		<view class="">
			<!-- 城市选择器-->
			<t-index-address @select="getCity"></t-index-address>
		</view>
		<!-- <uni-data-picker @change="getCity" self-field="code" parent-field="parent_code"  collection="opendb-city-china" field="code as value,name as text" placeholder="请选择地区" ref="data_picker"></uni-data-picker> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				dqcity:'北京',
				hotcity:['北京','上海','天津','重庆','广州','深圳','成都','杭州']
			}
		},
		onLoad(option) {
			if(option.dqcity){
				this.dqcity=option.dqcity
			}
		},
		mounted() {
			// this.$refs.data_picker.show()
		},
		methods: {
			getCity(e){
				uni.reLaunch({
					url:`/pages/index/index?cityname=${e.name.split('市')[0]}`
				})
			},
			selectDqCity(){
				uni.reLaunch({
					url:`/pages/index/index?cityname=${this.dqcity}`
				})
			},
			selectHotCity(e){
				uni.reLaunch({
					url:`/pages/index/index?cityname=${e}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
// .container{
// 	   overflow-x: scroll; /* 设置溢出滚动 */
// 	   overflow-y: hidden;
// 	   /* 隐藏滚动条 */
// 	   scrollbar-width: none; /* firefox */
// 	   -ms-overflow-style: none; /* IE 10+ */
// }
// .container::-webkit-scrollbar{
// 	display: none; /* Chrome Safari */
// }
</style>
