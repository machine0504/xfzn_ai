<template>
  <view class="container">
		<view class="order-wrap" v-for="(item,index) in orderData" :key="index">
			<view class="order-item">
			  <image class="product-image" src="../../../static/hycz.png" mode="scaleToFill"></image>
			  <view class="product-info">
				  <view class="product-left">
				  	<text class="product-name">{{item.type}}</text>
				  	<text class="product-quantity">数量：1</text>
				  	<text class="product-time">{{item.cjsj}}</text>
				  </view>
				  <view class="product-right">
				  	<text class="order-status">已付</text>
				  	<text class="order-money">￥{{item.zgje}}</text>
					<text></text>
				  </view>
			  </view>
			</view>
			<view class="order-summary">
				<view class="">
					<text class="order-ywbh">订单号：{{item.dh}}</text>
				</view>
			  <view class="order-kp" v-if="item.invoicestatus=='1'" @click="seeFp(item.dh)">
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
		<view class="loadmore" v-if="orderData.length<1">
			<uni-load-more iconType="auto" status="noMore" />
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
				ywxlxh:'',
				type:2
			}
		},
		onReachBottom() {
			if(this.orderData.length>4){
				this.status='loading'
				this.pageNum++
				this.$http.get('/sfzj/member/orderList',{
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
		async onShow() {
			// this.$http.get('/sfzj/member/orderList',{
			// 	pageSize:this.pageSize,
			// 	pageNum:this.pageNum
			// }).then(res=>{
			// 	console.log(res)
			// 	if(res){
			// 		this.orderData=res
			// 	}else{
			// 		uni.showModal({
			// 			title:'提示',
			// 			content:'暂无订单数据!',
			// 			showCancel:false,
			// 			success: (res1) => {
			// 				if(res1.confirm){
			// 					uni.navigateBack()
			// 				}
			// 			}
			// 		})
			// 	}
			// })
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:this.ywxlxh,
				type:this.type
			}).then(res=>{
				console.log(res)
				// this.aiData=res
			})
		},
		methods:{
			//时间转化为标准的北京时间
			timeStamp(data){
				
			},
			seeFp(ywbh){
				//跳到查看发票页面
				uni.navigateTo({
					url:`/pages/subPackages/order/seefp?ywbh=${ywbh}`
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
	  		color: #4cd964;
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