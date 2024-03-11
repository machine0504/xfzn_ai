<template>
	<view class="container">
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="true">
			<view class="popup-content-container">
				<view class="popup-content-content">
					<view class="popup-content-list">
						<view class="popup-content-item" @click="addDevice('ezviz')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/ezviz.svg" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									萤石(海康威视)设备
								</view>
							</view>
						</view>
						<view class="popup-content-item" @click="addDevice('tplink')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/tplink.png" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									TP-LINK设备
								</view>
							</view>
						</view>
<!-- 						<view class="popup-content-item" @click="addDevice('360')">
							<view class="popup-content-item-t">
								<image class="img" src="@/static/webCam/360.png" style="width: 160px;height: 30px;"></image>
							</view>
							<view class="popup-content-item-b">
								<view class="popup-content-item-b-title">
									360设备添加
								</view>
							</view>
						</view> -->
					</view>
				</view>
			</view>		
		</uni-popup>
	</view>
</template>

<script>
export default {
	data() {
		return {

		};
	},
	onLoad() {
		console.log('onLoad')
	},
	onReady(){
		console.log('onReady')
	},
	async onShow() {
		this.$refs.popup.open('center');
	},
	methods:{
		//添加设备
		addDevice(type){
			if(type==='ezviz'){
				uni.navigateTo({
					url:'/pages/subPackages/webCam/list'
				})
				return false;
			}else if(type==='tplink'){
				uni.navigateTo({
					url:'/pages/subPackages/webCam/tplist'
				})
				return false;
			}else if(type==='360'){
				console.log('360')
				this.$com.showToast('正在开发中!')
				return false;
			}
		},
	}
};
</script>

<style lang="scss" scoped>
.container{
	background-color: #eee;
	min-height: 100vh;
}
.content{
	.tools-view{
		display: flex;
		justify-content: space-between;
		align-items: center;
		.tools-view-item{
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			background-color: #fff;
			border-radius: 5px;
			width:100%;
			padding: 4px 0 9px;
			.tools-view-item-text{
				font-size: 14px;
				letter-spacing: 2px;
			}
		}
	}
	.devices-view-empty{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		height: 50vh;
		min-height: 300px;
	}
	.devices-view-list{
		display: flex;
		flex-wrap:wrap;
		justify-content: center;
		align-items: center;
		.devices-view-item{
			box-sizing: border-box;
			width: 100%;
			height: auto;
			overflow: hidden;
			border-radius: 5px;
			background-color: #fff;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: flex-start;
			position: relative;
			.devices-view-img{
				overflow: hidden;
				width: 100%;
				box-sizing: border-box;
				aspect-ratio:1/0.56;
				position: relative;
				background-color: #333;
				.play-view{
					position: absolute;
					top: 0;
					left: 0;
					bottom: 0;
					right: 0;
					width: 100%;
					height: 100%;
					overflow: hidden;
					background: rgba(0,0,0,0.1);
					z-index: 1;
					display: flex;
					justify-content: center;
					align-items: center;
					.play-img{
						height: 50px;
						width: 50px;
						border: 1px solid #fff;
						border-radius: 50%;
						padding: 5px;
					}
					.zt-view{
						position: absolute;
						right: 10px;
						top: 10px;
						display: flex;
						justify-content: center;
						align-items: center;
						font-size: 14px;
						.success{
							color: $success;
						}
					}
					.ts-view{
						display: flex;
						flex-direction: column;
						justify-content: center;
						align-items: center;
						.error{
							color: $error;
						}
						.wzc{
							color: #999;
						}
					}
				}
				.devices-img{
					width: 100%;
				}
			}
			.devices-view-text{
				display: flex;
				flex-wrap: nowrap;
				justify-content: space-between;
				align-items: center;
				width: 100%;
				box-sizing: border-box;
				.l{
					flex: 1;
					.l-text{
						line-height: 50px;
					}
				}
				.r{
					display: flex;
					justify-content: center;
					align-items: center;
					height: 50px;
					width: 40px;
					margin-right: -5px;
				}
			}
		}
	}
}
.popup-content-container{
	width: 92vw;
	height: 72vh;
	min-width: 300px;
	max-width: 600px;
	margin-top: -5vh;
	overflow: hidden;
	box-sizing: border-box;
	background-color: #eee;
	border-radius: 4px;
	.popup-content-content{
		width: 100%;
		height: 100%;
		overflow: hidden;
		overflow-y: scroll;
		box-sizing: border-box;
		padding: 8px;
		.popup-content-list{
			width: 100%;
			min-height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			box-sizing: border-box;
			.popup-content-item{
				width: 100%;
				box-sizing: border-box;
				margin-bottom: 20px;
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				align-items: center;
				padding: 10px;
				background-color: #fff;
				border-radius: 4px;
				&:last-child{
					margin-bottom: 0;
				}
				.popup-content-item-t{
					margin-bottom: 10px;
					display: flex;
					justify-content: center;
					align-items: center;
					min-height: 60px;
					.img{
						min-width: 60px;
						width: 60px;
						height: 60px;
						margin: 0 5px;
					}
				}
				.popup-content-item-b{
					flex: 1;
					display: flex;
					flex-direction: column;
					justify-content: center;
					align-items: center;
					.popup-content-item-b-title{
						font-size: 18px;
					}
					.popup-content-item-b-tips{
						font-size: 14px;
					}
				}
			}
		}
	}
}
</style>
