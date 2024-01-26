<template>
	<view>
		<template v-if="type==='qyxy'">
			<web-view ref="webViews" :src="url" allow="camera *;" append="no"></web-view>
		</template>
		<template v-else>
			<Register></Register>
		</template>
	</view>
</template>

<script>
import Register from './register';
export default {
	data() {
		return {
			type:'',
			url:''
		};
	},
	components:{Register},
	onLoad(opt) {
		console.log(opt);
		let title ='协议';
		this.type = opt.type;
		this.url = decodeURIComponent(opt.url);
		switch (opt.type){
			case 'yhfwxy':
				title ='用户服务协议';
				break;
			case 'zcfwxy':
				title ='注册服务协议';
				break;
			case 'yszc':
				title ='隐私政策';
				break;
			case 'qyxy':
				title ='协议';
				break;
			default:
				break;
		}
		uni.setNavigationBarTitle({title});
	},
	methods:{
		
	}
};
</script>

<style lang="scss" scoped>

</style>
