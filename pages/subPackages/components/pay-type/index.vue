<template>
	<view>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container" v-if="showpay">
				<view class="pay-close">
					<uni-icons type="closeempty" size="24" color="#000" @click="closePopup"></uni-icons>
				</view>
				<view class="pay-type">
					选择支付方式
				</view>
				<view class="pay">
					<view class="wx-pay" @click="pay('wx')">
						<view class="image">
							<image src="../../../../static/wx_pay.png" mode=""></image>
						</view>
						<view class="name">
							微信支付
						</view>
					</view>
					<view class="ali-pay" @click="pay('ali')">
						<view class="image">
							<image src="../../../../static/zfb_pay.png" mode=""></image>
						</view>
						<view class="name">
							支付宝支付
						</view>
					</view>
				</view>
			</view>
			<view class="popup-content-container-ali" v-if="!showpay">
				<view class="pay-close">
					<uni-icons type="closeempty" size="24" color="#000" @click="closePopup"></uni-icons>
				</view>
				<uni-section class="mb-10" title="1.请长按复制链接地址,在浏览器中打开" type="line"></uni-section>
<!-- 				<textarea style="margin-bottom: 16px;width: 90%;margin-left: 5%;"
					v-model="aliPayUrl" :auto-height="true"></textarea> -->
					<!-- <uni-easyinput  type="textarea" autoHeight v-model="aliPayUrl"></uni-easyinput> -->
				<text style="word-wrap: break-word;display: block;width: 90%;margin-left: 5%;">{{aliPayUrl}}</text>
				<button @longpress.stop="copy" class="fww-btn-primary" type="primary" style="margin-bottom: 16px;">长按复制</button>
				<uni-section class="mb-10" title="2.如已支付完成,请点击我已支付按钮" type="line"></uni-section>
				<button @click="aliPayResult" class="fww-btn-primary" type="primary" style="margin-bottom: 16px;">我已支付</button>
<!-- 				<view class="pay-type">
					选择支付方式
				</view>
				<view class="pay">
					<view class="wx-pay" @click="pay('wx')">
						<view class="image">
							<image src="../../../../static/wx_pay.png" mode=""></image>
						</view>
						<view class="name">
							微信支付
						</view>
					</view>
					<view class="ali-pay" @click="pay('ali')">
						<view class="image">
							<image src="../../../../static/zfb_pay.png" mode=""></image>
						</view>
						<view class="name">
							支付宝支付
						</view>
					</view>
				</view> -->
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		components: {},
		data(){
			return{
				ywbh:'',
				showpay:true,
				aliPayUrl:'',
				alilsh:'',
				bitOrdId:''
			}
		},
		methods:{
			openPopup(ywbh){
				this.ywbh=ywbh
				this.$refs.popup.open('center');
			},
			closePopup(){
				this.$refs.popup.close();
			},
			async pay(type){
				let orderObj={}
				orderObj={
					openid:this.$store.getters['moduleLogin/getOpenid'],
					ywbh:this.ywbh,
					zffs:type
				}
				await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
					if(type=='ali'){
						if(order.url){
							this.aliPayUrl=order.url
							this.showpay=false
							this.alilsh=order.requestId
							this.bitOrdId=order.bitOrdId
						}
					}else{
						await this.$util.pay(order).then(async res=>{
							await this.closePopup()
							await this.$emit('payResult',res)
							// await this.$com.showModal(res).then(async()=>{
							// 	await this.queryModelAppDetailFn();
							// })
						}).catch(err=>{
							this.closePopup()
							this.$com.showToast(err)
						})
					}
				})
			},
			copy(){
				uni.setClipboardData({
					data: this.aliPayUrl,
					success: () => {
						uni.showToast({
							title:'复制成功',
							icon:'success',
							duration:1500
						})
					}
				})
			},
			aliPayResult(){
				this.aliPayOk().then(res=>{
					this.closePopup()
					this.$emit('payResult',res)
				}).catch(err=>{
					this.closePopup()
					this.$com.showToast(err)
				})
			},
			aliPayOk(){
				return new Promise((resolve,reject)=>{
					let getCount = 5, getIndex = 0, time = 500, timer = null;
					let PollFn = async ()=>{
						getIndex++;
						await this.$api.getOrderStatus( {lsh: this.alilsh,bitOrdId: this.bitOrdId} ).then( async res => {
							if ( res.status == 1 ) {
								if ( timer ) {
									clearTimeout( timer )
								};
								resolve( '支付成功!' );
							} else {
								if ( getIndex === getCount ) {
									if ( timer ) {
										clearTimeout( timer )
									};
									reject( '查询失败!' );
								} else {
									if ( timer ) {
										clearTimeout( timer )
									};
									timer = setTimeout( async ( ) => {
										await PollFn(  )
									}, time )
								}
							}
						} ).catch( async err => {
							if ( getIndex === getCount ) {
								if ( timer ) {
									clearTimeout( timer )
								};
								reject( '查询失败!' );
							} else {
								if ( timer ) {
									clearTimeout( timer )
								};
								timer = setTimeout( async ( ) => {
									await PollFn(  )
								}, time )
							}
						} )
					}
					PollFn();
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.popup-content-container-ali{
		width: 92vw;
		height: auto;
		min-width: 300px;
		max-width: 600px;
		margin-top: -3vh;
		overflow: hidden;
		box-sizing: border-box;
		background-color: #ffffff;
		border-radius: 4px;
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		align-items: flex-start;
		.pay-close{
			width:95%;
			margin-right: 5%;
			display: flex;
			justify-content: flex-end;
			margin-top: 16px;
		}
	}
	.popup-content-container {
			width: 92vw;
			height: auto;
			min-width: 300px;
			max-width: 600px;
			margin-top: -3vh;
			overflow: hidden;
			box-sizing: border-box;
			background-color: #f3f3f3;
			border-radius: 4px;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
			.pay-close{
				width:95%;
				margin-right: 5%;
				display: flex;
				justify-content: flex-end;
				margin-top: 16px;
			}
			.pay-type{
				width: 100%;
				height: 44px;
				line-height: 44px;
				text-align: center;
				font-size: 14px;
			}
			.pay{
				width: 100%;
				display: flex;
				justify-content: space-around;
				margin-top: 16px;
				margin-bottom: 16px;
				.wx-pay{
					width: 45%;
					height: 100px;
					border-radius: 5px;
					background-color: #fff;
					display: flex;
					flex-direction: column;
					.image{
						margin-top: 16px;
						width: 100%;
						display: flex;
						justify-content: center;
						image{
							width: 40px;
							height: 40px;
						}
					}
					.name{
						margin-top: 16px;
						width: 100%;
						text-align: center;
					}
				}
				.ali-pay{
					width: 45%;
					height: 100px;
					border-radius: 5px;
					background-color: #fff;
					display: flex;
					flex-direction: column;
					.image{
						margin-top: 16px;
						width: 100%;
						display: flex;
						justify-content: center;
						image{
							width: 40px;
							height: 40px;
						}
					}
					.name{
						margin-top: 16px;
						width: 100%;
						text-align: center;
					}
				}
			}
		}

</style>