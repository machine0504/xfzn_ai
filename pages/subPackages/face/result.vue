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
        <button class="fww-btn-primary uni-my-10" type="primary" @click="backFn">返回首页</button>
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
    this.getFaceResultFn()
  },
  methods: {
    //#if
    //获取结果
    async getFaceResultFn() {
      if (this.biz_id === this.resultObj.biz_id) {
        await this.$com.showLoading();
				if(this.resultObj.llywmc==='个人新建'){
					this.resultObj.image_return = false;
				}
        await this.$api.getResult(this.resultObj, { ...(this.token ? { header: { AITTUSERTOKEN: this.token } } : {}) }).then(async (res) => {
						if(this.resultObj.llywmc==='个人新建'){
							await this.$com.autoLogin(() => {},() => {},false,false);
						}
            this.result = '1';
            await this.$com.hideLoading()
          }).catch(async (err) => {
            this.result = '-1';
            await this.$com.hideLoading()
          })
      } else {
        this.result = '3';
      }
    },
    //返回首页
    backFn() {
      if (this.$store.getters['moduleLogin/getLogin']) {
        if (this.resultObj.llywmc==='个人新建'&&+this.$store.getters['moduleGrInfo/getGrInfo'].smrz===1&&!this.$store.getters['moduleGrInfo/getGrInfo'].vip.isVip) {
          this.$com.showModal('您的VIP服务未开通或已过期,请及时购买!以免影响您的体验!', ['暂不购买','去购买']).then(async btn => {
            if(btn.btnIndex===0){
							uni.switchTab({
							  url: '/pages/index/index',
							})
						}else if(btn.btnIndex===1){
							uni.redirectTo({
							  url: '/pages/subPackages/service/service',
							})
						}
          })
        } else {
          uni.switchTab({
            url: '/pages/index/index',
          })
        }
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
