<template>
  <view>
      <view class="uni-content">
          <text class="title">绑定银行卡</text>
          <uni-forms>
			  <view class="wxphone" v-if="false">
			  	<button class="wxbtn" type="primary" @click="ocrYhk">银行卡识别</button>
			  </view>
            <uni-forms-item name="khyh">
              <uni-easyinput placeholder="请输入开户银行名称" class="input-box" v-model="khyh" :clearable="true">
              </uni-easyinput>
            </uni-forms-item>
            <uni-forms-item name="yhzh">
              <uni-easyinput placeholder="请输入开户银行账号" class="input-box" v-model="yhzh" :clearable="true">
              </uni-easyinput>
            </uni-forms-item>
          </uni-forms>
          <button type="primary" @click="gotoTj">下一步</button>
		  <button type="warn" style="margin-top: 16px;" @click="returnCenter">暂不绑定</button>
      </view>
  </view>
</template>

<script>
import {
  store,
  mutations
} from '@/uni_modules/uni-id-pages/common/store.js'
export default {
  data() {
    return {
		khyh:'',
		yhzh:''
    }
  },
  computed: {
	userInfo() {
	  return store.userInfo
	},
  },
  onLoad() {

  },
  methods: {
	  ocrYhk(){
	  	uni.chooseImage({
	  		count: 1, // 选择图片的数量，默认为1
	  		sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
	  		sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
	  		success: (res) => {
	  		  // tempFilePath可以作为img标签的src属性显示图片
	  		  const tempFilePath = res.tempFilePaths[0];
			  uni.compressImage({
			  	src:tempFilePath,
				quality:80,
				success: (respnse) => {
					// 使用uni.getFileSystemManager().readFile将图片转为Base64
					/*仅小程序能用*/
					uni.getFileSystemManager().readFile({
					  filePath: respnse.tempFilePath,
					  encoding: 'base64',
					  success: (base64Res) => {
						const base64Data = 'data:image/jpeg;base64,' + base64Res.data;
						console.log('图片的Base64:', base64Data);
						// 如果需要将Base64格式的图片显示在页面上，可以将imgPath替换为Base64数据
						// this.imgPath = base64Data;
						this.http.post('/textorc/backCardOrc',{
							backCard:base64Res.data
						},{
							//不加密
							noencry:true
						}).then(res=>{
							this.khyh=res.bank
							this.yhzh=number
						})
					  },
					  fail: (err) => {
						uni.showToast({
							title:'转换Base64失败',
							icon:'none',
							duration:3000
						})
					  },
					});
				}
			  })
	  		},
	  	})
	  },
	returnCenter(){
		uni.switchTab({
			url:'/pages/ucenter/ucenter'
		})
	},
	//返回推荐
	async gotoTj(){
		if(this.yhzh&&this.khyh){
			await this.http.post('/call/adi/common',{
				type:'get',
				param:{
					real_name:this.userInfo.grInfo.grqch,
					id_card:this.userInfo.grInfo.zjhm,
					card_no:this.yhzh
				},
				path:'/yzh-yhk3ysyz'
			}).then(async res0=>{
				await this.http.put('/user/fill/bank',{
					yhzh:this.yhzh,
					khyh:this.khyh
				}).then(async res=>{
					console.log(res)
					await this.http.post('/user/getLoginedUserInfo').then(res1=>{
						mutations.setUserInfo({grInfo:res1,token:uni.getStorageSync('uni-id-pages-userInfo').token},true)
						uni.navigateBack()
					})
				})
			})
		}else{
			uni.showToast({
				title:'开户银行名称或开户银行账号不能为空',
				icon:'none',
				duration:1500
			})
		}
	}
  }
}
</script>

<style lang="scss">
@import "@/uni_modules/uni-id-pages/common/login-page.scss";

.checkbox-box,
.uni-label-pointer {
  align-items: center;
  display: flex;
  flex-direction: row;
}

.item {
  flex-direction: row;
}

.text {
  line-height: 26px;
}

.checkbox-box ::v-deep .uni-checkbox-input {
  border-radius: 100%;
}

.checkbox-box ::v-deep .uni-checkbox-input.uni-checkbox-input-checked {
  border-color: $uni-color-primary;
  color: #FFFFFF !important;
  background-color: $uni-color-primary;
}

.agreements {
  margin-bottom: 20px;
}

.face-icon {
  width: 100px;
  height: 100px;
  margin: 50px auto 30px;
}

.face-icon-image {
  width: 100%;
  height: 100%;
  display: block;
}

.error-title {
  font-size: 18px;
  text-align: center;
  font-weight: bold;
}

.error-description {
  font-size: 13px;
  color: #999999;
  margin: 10px 0 20px;
  text-align: center;
}

.dev-tip {
  margin-top: 20px;
  font-size: 13px;
  color: #999;
  text-align: center;
}
.wxphone{
	position: relative;
	width: 100%;
	height: 50px;
	.wxbtn{
		position: absolute;
		min-width: 100px;
		right: 0;
		top: 0;
		width:25%;
		height: 30px;
		font-size: 12px;
	}
}
</style>
