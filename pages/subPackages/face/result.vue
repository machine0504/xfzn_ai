<template>
  <view>
    <!-- 实名认证结果 -->
    <view v-if="result === '0'"> 请稍后...... </view>
    <view v-if="result !== '0'" class="result-face-view uni-pa-10 uni-pt-15">
      <view class="result-view uni-pb-15">
        <template v-if="result === '1'">
          <uni-icons type="checkbox-filled" size="90" color="#4cd964"></uni-icons>
          <text class="font-16 uni-mt-5">认证成功</text>
        </template>
        <template v-if="result === '-1'">
          <uni-icons type="clear" size="90" color="#e64340"></uni-icons>
          <text>认证失败</text>
        </template>
      </view>
      <view class="result-btn">
        <button v-if="result === '-1'" class="fww-btn-error uni-my-10" type="error" @click="goFaceFn">重新认证</button>
<!--        <button class="fww-btn-primary uni-my-10" type="primary" @click="backFn">返回首页</button> -->
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      biz_id: '',
      token: '',
      resultObj: {},
      result: '0',
    }
  },
  onLoad(opt) {
    this.biz_id = decodeURIComponent(opt.biz_id);
    this.token = opt.token || '';
  },
  async onReady() {
    this.resultObj = this.$store.getters['moduleFace/getResultObj'] || {}
	console.log(51552,this.resultObj)
    this.getFaceResultFn()
  },
  methods: {
    //#if
    //获取结果
    async getFaceResultFn() {
      if (this.resultObj.biz_id) {
        await this.$com.showLoading();
        await this.$api.getResult(this.resultObj, { ...(this.token ? { header: { AITTUSERTOKEN: this.token } } : {}) }).then(async (res) => {
			console.log(res)
			if(res.status == 'OK'&&res.liveness_result.result=='PASS'&&res.verify_result.result_faceid.confidence > res.verify_result.result_faceid.thresholds['1e-4']){
				this.result = '1';
			}else{
				this.result = '-1';
			}
            await this.$com.hideLoading()
			if(this.result==='1'){
				await uni.showLoading({
					title:'即将自动返回',
					success:()=>{
						uni.navigateTo({
							url:`${this.resultObj.pageurl}?faceResult=1`
						})
					}
				})
			}
          })
      } else {
        this.result = '3';
      }
    },
    //返回首页
    backFn() {
      if (this.$store.getters['moduleLogin/getLogin']) {
          uni.switchTab({
            url: '/pages/index/index',
          })
      }
    },
    //重新认证
    goFaceFn() {
      let grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
      let token = this.$store.getters['moduleLogin/getToken'];
      this.$util.face({ grqch: grInfo.grqch, zjhm: grInfo.zjhm }, { token }, this.resultObj.llywmc,true);
    },
  },
}
</script>

<style lang="scss" scoped>
.result-view {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
