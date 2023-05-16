<template>
  <view class="container">
		<view class="order-wrap" v-for="(item,index) in orderData" :key="index">
			<view class="order-item">
			  <image class="product-image" src="http://118.195.148.27:30002/images2023/04/27/2023042700002/1682575989125490.jpg" mode="scaleToFill"></image>
			  <view class="product-info">
				  <view class="product-left">
				  	<text class="product-name">{{item.type}}</text>
				  	<text class="product-quantity">数量：1</text>
				  	<text class="product-time">{{item.time}}</text>
				  </view>
				  <view class="product-right">
				  	<text class="order-status">已付款</text>
				  	<text class="order-money">￥{{item.money}}</text>
					<text></text>
				  </view>
			  </view>
			</view>
			<view class="order-summary">
				<view class="">
					<text class="order-ywbh">订单号：{{item.orderYwbh}}</text>
				</view>
			  <view class="order-kp" v-if="item.isInvoicing" @click="seeFp(item.kpYwbh)">
			  	查看发票
			  </view>
			  <view class="order-mkp" v-else>
			  	暂未开票
			  </view>
			</view>
		</view>
		<view class="loadmore" v-if="orderData.length>4">
			<uni-load-more iconType="auto" :status="status" />
		</view>
  </view>
</template>

<script>
	export default{
		data(){
			return{
				orderData:[],
				pageSize:5,
				pageNum:0,
				status:'more',
				
			}
		},
		onReachBottom() {
			if(this.orderData.length>4){
				this.status='loading'
				this.pageNum++
				this.http.get('/wxPayInfo/get/order/list',{
					pageSize:this.pageSize,
					pageNum:this.pageNum
				}).then(res=>{
					if(res.length>0){
						this.status='more'
						this.orderData=this.orderData.concat(res)
						this.$forceUpdate();
					}else{
						this.status='noMore'
					}
				})
			}
		},
		onShow() {
			this.http.get('/wxPayInfo/get/order/list',{
				pageSize:this.pageSize,
				pageNum:this.pageNum
			}).then(res=>{
				console.log(res)
				if(res){
					this.orderData=res
				}else{
					uni.showModal({
						title:'提示',
						content:'暂无订单数据!',
						showCancel:false,
						success: (res1) => {
							if(res1.confirm){
								uni.navigateBack()
							}
						}
					})
				}
			})
		},
		methods:{
			//时间转化为标准的北京时间
			timeStamp(data){
				
			},
			seeFp(ywbh){
				this.http.get('/get/invoice',{
					ywbh:ywbh
				}).then(res=>{
					if(res){
						//跳到查看发票页面
						uni.navigateTo({
							url:`/pages/ucenter/order/seefp?ywbh=${ywbh}`
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #eeeeee;
  min-height: 100vh;
}
.header {
  display: flex;
  justify-content: center;
  padding: 8px 0;
  background-color: #2196f3;
  border-radius: 6px;
  margin-bottom: 10px;
  color: #ffffff;
}
.order-wrap{
	border-radius: 6px;
	background-color: #ffffff;
	margin-bottom: 8px;
	.order-item {
	  display: flex;
	  padding: 16px;
	  margin-bottom: 5px;
	  
	  .product-image {
	    width: 100px;
	    height: 100px;
	    border-radius: 6px;
	  }
	  
	  .product-info {
	    display: flex;
	    flex-direction: row;
	    flex-wrap: nowrap;
	  }
	  .product-left{
	  	display: flex;
	  	flex-direction: column;
	  	justify-content: space-between;
	  	padding-left: 16px;
	  	.product-name {
	  	  font-size: 16px;
	  	  color: #000000;
	  	  font-weight: bold;
	  	}
	  	
	  	.product-time,
	  	.product-quantity {
	  	  font-size: 14px;
	  	  color: #000000;
	  	}
	  }
	  .product-right{
	  	display: flex;
	  	flex-direction: column;
	  	justify-content: space-between;
	  	.order-status{
	  		font-size: 16px;
	  		color: #e64340;
	  		font-weight: bold;
	  	}
	  	.order-money{
	  		font-size: 14px;
	  		color: #e64340;
	  	}
	  }
	}
	.order-summary {
	  display: flex;
	  justify-content: space-around;
	  align-items: center;
	  padding: 8px 16px;
	  .order-kp {
	    font-size: 16px;
	    color: #ffffff;
		padding: 4px;
		background-color: #1976d2;
		text-align: center;
		border-radius: 4px;
	  }
	  .order-mkp{
		font-size: 16px;
		color: #ffffff;
		padding: 4px;
		background-color: #e64340;
		text-align: center;
		border-radius: 4px;
	  }
	}
}
</style>