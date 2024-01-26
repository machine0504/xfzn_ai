<template>
	<view class="page-collection">
		<view class="fww-content uni-px-4 uni-pb-5">
			<uni-row class="view-items">
				<template v-for="(f,index) in 6">
					<uni-col :xs="24" :sm="12" :md="8" :lg="4" :xl="1" :key="index">
						<view class="view-items uni-pa-3">
							<view class="view-item">
								<view class="view-item-img">
									<image style="width: 100%;height: 100%;" lazy-load
										src="https://mp-27d50575-b31c-4f15-a131-86d3e9d61f51.cdn.bspapp.com/cloudstorage/e9c85e12-e72c-4a68-a837-5c40f0e431f2.png"
										mode="scaleToFill"></image>
								</view>
								<view class="view-item-title">幸福家园一期3-60{{index+1}}</view>
								<view class="view-item-chips">
									<uni-tag class="uni-ma-1" size="small" :circle="true" text="满两年" type="primary" />
									<uni-tag class="uni-ma-1" size="small" :circle="true" text="近地铁" type="success" />
									<uni-tag class="uni-ma-1" size="small" :circle="true" text="学区房" type="warning" />
									<uni-tag class="uni-ma-1" size="small" :circle="true" text="零首付" type="error" />
								</view>
								<view class="view-item-price">
									<view class="view-item-price-l">
										<text class="fh">￥</text>
										<text class="jg">12500.00</text>
										<text class="dw">元/㎡</text>
									</view>
									<view class="view-item-price-r"><text>110.55㎡</text></view>
								</view>
								<view class="view-item-des">
									<text>该房位于亚运村安慧北里秀园，步行五分钟可至飘亮百货、北辰购物中心。十分钟可至地铁5号线大屯东路站，为小孩教育考虑的家长，该房都是您的理想选择。</text>
								</view>
							</view>
						</view>
					</uni-col>
				</template>
			</uni-row>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				appVersion: '1.0.0'
			};
		},
		onLoad() {
			this.appVersion = this.$util.ENV.appVersion;
		},
		methods: {}
	}
</script>

<style lang="scss" scoped>
	.page-collection {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding-top: 10px;

		.view-item {
			padding: 10px;
			background-color: #fff;
			border-radius: 5px;

			.view-item-img {
				width: 100%;
				height: 180px;
				overflow: hidden;
				border-radius: 2px;
			}

			.view-item-title {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 18px;
				padding: 10px 10px 5px;
				font-weight: 600;
			}

			.view-item-chips {
				display: flex;
				justify-content: flex-start;
				align-items: center;
				flex-wrap: wrap;
				padding: 0 10px;
			}

			.view-item-price {
				display: flex;
				justify-content: space-between;
				align-items: flex-end;
				padding: 10px;

				.view-item-price-l {
					display: flex;
					justify-content: flex-start;
					align-items: flex-end;

					.fh {
						color: #999;
						font-size: 14px;
						line-height: 16px;
						margin-right: -2px;
					}

					.jg {
						font-size: 26px;
						color: red;
						letter-spacing: -1px;
						font-weight: 500;
						line-height: 26px;
					}

					.dw {
						font-size: 16px;
						line-height: 20px;
						color: red;
						margin-left: 5px;
					}
				}

				.view-item-price-r {
					font-size: 14px;
					color: #999;
				}
			}

			.view-item-des {
				font-size: 14px;
				color: #999;
				text-indent: 15px;
				line-height: 18px;
				border-top: 1px solid #ddd;
				padding: 10px 0 0;
			}
		}
	}
</style>