<template>
	<view>
<!-- 		<view class="map_container">
			<map class="map" id="map" 
			    :enable-traffic="true"
				:longitude="longitude" 
				:latitude="latitude" 
				:show-location="true" 
				:markers="markers"
				@markertap="makertap" 
				@tap="tap"
				@regionchange="regionchange"
			 >
			    <cover-view class="cover-view" @click="cancellation" style="color: #2490ff;font-size: 18px;font-weight: 500;position: fixed;top: 24px;left: 24px;">取消</cover-view>
				<cover-view class="cover-view" @click="chooseLocation" style="color: #fff;font-size: 18px;font-weight: bold;width: 50px;height: 30px;background-color: #2490ff;text-align: center;line-height: 30px;position: fixed;top: 24px;right: 24px;border-radius: 5px;">搜索</cover-view>
			</map> 
		</view> -->
	</view>
</template>

// <script>
// import {selAddress} from '../../../common/getlocation.js'
// export default {
// 	data() {
// 		return {
// 			Bmap:null,
// 			markers: [], 
// 			latitude: 39.909, //纬度
// 			longitude: 116.39742, //经度
// 			placeData: {},
// 			circles:[],
// 			mapCtx:null,
// 			regionchangeTimer:null
// 		};
// 	},
// 	onLoad() {
// 		uni.getLocation({
// 			type: 'gcj02',
// 			success: res=> {
// 				console.log(res)
// 				this.latitude = res.latitude;
// 				this.longitude = res.longitude;
// 				this.locationFn();
// 			}
// 		});
// 	},
// 	onReady() {
// 		this.mapCtx = uni.createMapContext('map',this);
// 	},
// 	methods: {
// 		cancellation(){
// 			uni.navigateBack()
// 		},
// 		chooseLocation(){
// 			uni.chooseLocation({
// 				success: (res)=>{
// 					console.log('位置名称：' + res.name);
// 					console.log('详细地址：' + res.address);
// 					console.log('纬度：' + res.latitude);
// 					console.log('经度：' + res.longitude);
// 					this.latitude = res.latitude;
// 					this.longitude = res.longitude;
// 					this.locationFn()
// 				}
// 			});
// 		},
// 		//当前位置
// 		locationFn(){
// 			this.markers =[
// 				{
// 					id:1,
// 					latitude:this.latitude,
// 					longitude:this.longitude,
// 					iconPath: '/static/location.png',
// 					width: 30,
// 					height: 30,
// 				}
// 			]
// 		},
// 		makertap(e){
// 			console.log('点击标记点:',e)
// 		},
// 		// cs(){
// 		// 	this.Bmap.geocoding({
// 		// 		address:'四川省成都市新津区希望路178号金融街金悦府',
// 		// 		success:res=>{
// 		// 			console.log('解析:',res);
// 		// 			this.latitude = res.result.location.lat;
// 		// 			this.longitude = res.result.location.lng;
// 		// 			this.locationFn()
// 		// 		}
// 		// 	})
// 		// },
// 		tap(e){
// 			console.log(e)
// 			this.latitude = e.detail.latitude;
// 			this.longitude = e.detail.longitude;
// 			selAddress({
// 				latitude:this.latitude,
// 				longitude:this.longitude
// 			}).then(res=>{
// 				console.log(1284,res)
// 				this.locationFn()
// 			})
// 		},
// 		regionchange(e){
// 			if(this.regionchangeTimer){
// 				clearTimeout(this.regionchangeTimer);
// 			}
// 			this.regionchangeTimer = setTimeout(()=>{
// 				if(e.type==='end'){
// 					this.latitude = e.detail.centerLocation.latitude;
// 					this.longitude = e.detail.centerLocation.longitude;
// 					this.locationFn();
// 					this.regionchangeTimer = null;
// 				}
// 			},800)	
// 		},
// 	}
// };
</script>

<style lang="scss" scoped>
	.map_container{ 
	    height: 100vh; 
	    width: 100vw; 
	} 
	  
	.map { 
	    height: 100%; 
	    width: 100%; 
	} 
</style>
