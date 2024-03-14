<template>
	<view class="page-view">
		<view class="detail-view">
			<view class="view-app">
				<view class="view-app-l">
					<image class="img" src="@/static/logo.png" mode="scaleToFill"></image>
				</view>
				<view class="view-app-r">
					<view class="view-app-r-t">
						<view class="">2024031300058声音应用</view>
						<view class="xg"><uni-icons type="compose" color="#4baffe" size="14"></uni-icons>修改</view>
					</view>
					<view class="view-app-r-b">
						应用描述 
					</view>
				</view>
			</view>
			<view class="view-model">
				1
			</view>
			<view class="view-setting">
				2
			</view>
		</view>
		<view class="btn-view">
			<button class="fww-btn-primary detail-view-btn" type="primary">确认发布</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	methods:{
		
	}
};
</script>

<style lang="scss" scoped>
.page-view{
	box-sizing: border-box;
	width: 100%;
	height: 100vh;
	overflow: hidden;
	position: relative;
	padding-bottom: 60px;
}
.xg{
	display: flex;
	justify-content: center;
	align-items: center;
	color: #4baffe;
	font-size: 14px;
}
.detail-view{
	.view-app{
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		.view-app-l{
			min-width: 70px;
			.img{
				width: 70px;
				height: 70px;
				border-radius: 4px;
				overflow: hidden;
			}
		}
		.view-app-r{
			flex: 1;
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
		}
	}
}
.btn-view{
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 6px 10px 10px;
}
.detail-view-btn{
	height: 44px;
	font-size: 16px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	width: 80%;
	margin: 0 5px;
}
</style>
