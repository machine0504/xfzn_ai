<template>
  <view class="container">
    <!-- 背景装饰 -->
    <view class="bg-decoration"></view>
    
    <!-- 主内容区 -->
    <view class="content-wrapper">
      <!-- 标题区域 -->
      <view class="title-area">
        <text class="main-title">智慧云平台</text>
        <text class="sub-title" style="color: #fff;">用户登录</text>
      </view>
      
      <!-- 登录表单 -->
      <view class="form-container">
        <form @submit="handleSubmit" report-submit="true">
          <view class="form-item">
            <view class="form-label">账号</view>
            <input 
              type="text" 
              v-model="formData.dlzh" 
              placeholder="请输入手机号"
              class="form-input"
              placeholder-class="placeholder"
            />
          </view>
          
          <view class="form-item">
            <view class="form-label">密码</view>
            <input 
              type="password" 
              v-model="formData.dlmm" 
              placeholder="请输入密码"
              class="form-input"
              placeholder-class="placeholder"
            />
          </view>
          
          <view class="form-item remember-item">
            <checkbox-group @change="onRememberChange">
              <label class="checkbox">
                <checkbox :checked="formData.remember" color="#3683f0" />
                <text>记住密码</text>
              </label>
            </checkbox-group>
            <text class="forgot-password" @click="handleForgotPassword">忘记密码?</text>
          </view>
          
          <!-- 登录按钮 -->
          <button 
            type="primary" 
            :disabled="loading"
            class="login-btn"
            @click="handleLogin">
            {{ loading ? '登录中...' : '登录' }}
          </button>
          
          <!-- 其他登录方式 -->
          <view class="other-login">
            <text class="divider">其他登录方式</text>
            <view class="login-icons">
              <view class="icon-item" @click="handleWechatLogin">
                <text class="iconfont icon-weixin"></text>
              </view>
              <view class="icon-item" @click="handleQQLogin">
                <text class="iconfont icon-qq"></text>
              </view>
              <view class="icon-item" @click="handleAppleLogin">
                <text class="iconfont icon-apple"></text>
              </view>
            </view>
          </view>
          
          <!-- 注册链接 -->
          <view class="register-link" @click="handleRegister">
            <text>还没有账号?立即注册</text>
          </view>
        </form>
      </view>
    </view>
  </view>
</template>

<script>
import sm2EncryptionFn from '@/common/sm2EncryptionFn.js'
export default {
  data() {
    return {
      formData: {
        dlzh: '',
        dlmm: '',
        remember: false
      },
      loading: false
    }
  },
  onLoad() {
    // 尝试从本地存储获取记住的账号密码
    const savedLoginInfo = uni.getStorageSync('savedLoginInfo');
    if (savedLoginInfo) {
      this.formData.dlzh = savedLoginInfo.dlzh;
      this.formData.dlmm = savedLoginInfo.dlmm;
      this.formData.remember = true;
    }
  },
  methods: {
    // 记住密码选择
    onRememberChange(e) {
      this.formData.remember = e.detail.value.length > 0;
      
      // 如果取消记住密码，清除本地存储
      if (!this.formData.remember) {
        uni.removeStorageSync('savedLoginInfo');
      }
    },
    
    // 登录处理
    async handleLogin() {
      // 表单验证
      if (!this.validateForm()) return;
      this.loading = true;
      await this.$http.post('/zt/gr/login',{
      		dlzh: sm2EncryptionFn(this.formData.dlzh),
      		dlmm: sm2EncryptionFn(this.formData.dlmm)
      	 }).then(async res2 => {
      		//保存token
      		await this.$store.commit('moduleLogin/setToken', res2.token);
      		await this.$store.commit('moduleLogin/setLogin', true);
			if (this.formData.remember) {
			  uni.setStorageSync('savedLoginInfo', {
			    dlzh: this.formData.dlzh,
			    dlmm: this.formData.dlmm
			  });
			}
      		await this.$api.getLoginedUserInfo().then(async res3 => {
      			res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
      			await this.$store.commit('moduleGrInfo/setGrInfo', res3);
      			await uni.showModal({
      				title: '提示',
      				content: '登录成功!',
      				showCancel: false,
      				success: () => {
      					uni.switchTab({
      						url: '/pages/index/index'
      					});
      				}
      			});
      		});
      	});
    },
    
    // 表单验证
    validateForm() {
      if (!this.formData.dlzh) {
        uni.showToast({
          title: '请输入账号',
          icon: 'none'
        });
        return false;
      }
      
      if (!this.formData.dlmm) {
        uni.showToast({
          title: '请输入密码',
          icon: 'none'
        });
        return false;
      }
      
      return true;
    },
    
    // 忘记密码
    handleForgotPassword() {
      uni.navigateTo({
        url: '/pages/forgotPassword/forgotPassword'
      });
    },
    
    // 微信登录
    handleWechatLogin() {
      uni.showToast({
        title: '微信登录功能开发中',
        icon: 'none'
      });
    },
    
    // QQ登录
    handleQQLogin() {
      uni.showToast({
        title: 'QQ登录功能开发中',
        icon: 'none'
      });
    },
    
    // Apple登录
    handleAppleLogin() {
      uni.showToast({
        title: 'Apple登录功能开发中',
        icon: 'none'
      });
    },
    
    // 注册
    handleRegister() {
      uni.navigateTo({
        url: '/pages/subPackages/register/register'
      });
    }
  }
}
</script>

<style lang="scss">
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
  position: relative;
  overflow: hidden;
}

.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 40%;
  background: linear-gradient(135deg, #3683f0, #2a5bd7);
  border-radius: 0 0 50% 50% / 20%;
  transform: scaleX(1.2);
  z-index: 0;
}

.content-wrapper {
  width: 90%;
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.title-area {
  text-align: center;
  margin-bottom: 40px;
}

.main-title {
  display: block;
  font-size: 30px;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.sub-title {
  display: block;
  font-size: 18px;
  color: #666;
}

.form-container {
  background-color: #fff;
  border-radius: 16px;
  padding: 30px 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.form-item {
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.form-label {
  width: 70px;
  color: #666;
  font-size: 15px;
}

.form-input {
  flex: 1;
  font-size: 15px;
  color: #333;
}

.placeholder {
  color: #aaa;
}

.remember-item {
  border-bottom: none;
  justify-content: space-between;
  padding-top: 20px;
  padding-bottom: 0;
}

.checkbox {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #666;
}

.forgot-password {
  color: #3683f0;
  font-size: 14px;
}

.login-btn {
  margin-top: 30px;
  background-color: #3683f0;
  color: #fff;
  height: 44px;
  line-height: 44px;
  border-radius: 8px;
  font-size: 16px;
  border: none;
}

.login-btn[disabled] {
  opacity: 0.6;
}

.other-login {
  margin-top: 30px;
  text-align: center;
}

.divider {
  position: relative;
  display: inline-block;
  padding: 0 15px;
  font-size: 14px;
  color: #888;
  background-color: #fff;
  z-index: 1;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 100px;
  height: 1px;
  background-color: #eee;
}

.divider::before {
  right: 100%;
}

.divider::after {
  left: 100%;
}

.login-icons {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  gap: 40px;
}

.icon-item {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f5f5f5;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 22px;
}

.icon-weixin {
  color: #07C160;
}

.icon-qq {
  color: #12B7F5;
}

.icon-apple {
  color: #000;
}

.register-link {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #3683f0;
  cursor: pointer;
}

// 适配不同屏幕尺寸
@media screen and (max-width: 375px) {
  .form-container {
    padding: 25px 20px;
  }
  
  .main-title {
    font-size: 26px;
  }
  
  .sub-title {
    font-size: 16px;
  }
}
</style>