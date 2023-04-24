<template>
		<view class="container">
			<uni-forms-item name="gender" label="性别">
			  <uni-data-checkbox @change="changeGender" v-model="xb" :localdata="formOptions.gender_localdata"></uni-data-checkbox>
			</uni-forms-item>
		</view>
</template>

<script>
	import {
		mutations
	} from '@/uni_modules/uni-id-pages/common/store.js'
	export default{
		data(){
			return{
				xb:0,
				formOptions: {
				  "gender_localdata": [
				    {
				      "text": "未知",
				      "value": 0
				    },
				    {
				      "text": "男",
				      "value": 1
				    },
				    {
				      "text": "女",
				      "value": 2
				    }
				  ]
				},
			}
		},
		onLoad(xb) {
			this.xb=Number(xb.gender)
		},
		watch:{
			xb(nval,oval){
				this.xb=nval
			}
		},
		methods:{
			changeGender() {
				const gender=this.xb
				mutations.updateUserInfo({
					gender
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
.container{
	padding: 16px;
}
</style>