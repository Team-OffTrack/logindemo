<template>
  <div class="container">
    <div class="card">
      <h2>{{ isLogin ? '用户登录' : '用户注册' }}</h2>
      
      <div class="input-group">
        <input v-model="form.username" type="text" placeholder="请输入用户名" />
        <input v-model="form.password" type="password" placeholder="请输入密码" />
      </div>

      <button @click="handleSubmit" class="primary-btn">
        {{ isLogin ? '登录' : '注册' }}
      </button>

      <p class="switch-mode" @click="isLogin = !isLogin">
        {{ isLogin ? '没有账号？立即注册' : '已有账号？返回登录' }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const isLogin = ref(true);
const form = ref({ username: '', password: '' });

const handleSubmit = async () => {
  if (!form.value.username || !form.value.password) {
    alert('请填写完整信息');
    return;
  }

  const endpoint = isLogin.value ? 'login' : 'register';
  
  try {
    const response = await fetch(`http://xxx.xxx.xxx.xxx:3000/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      alert(data.message);
      if (isLogin.value) {
        // 登录成功，跳转到你指定的页面
        window.location.href = 'https://team-offtrack.github.io/introduction/';
      } else {
        isLogin.value = true; // 注册成功，切换到登录界面
      }
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert('连接服务器失败，请确保后端 3000 端口已开启');
  }
};
</script>

<style scoped>
.container { display: flex; justify-content: center; align-items: center; height: 100vh; background: #f0f2f5; }
.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); width: 320px; text-align: center; }
.input-group input { display: block; width: 100%; padding: 10px; margin-bottom: 15px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
.primary-btn { width: 100%; padding: 10px; background: #42b883; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; }
.primary-btn:hover { background: #33a06f; }
.switch-mode { margin-top: 15px; color: #666; font-size: 14px; cursor: pointer; }
.switch-mode:hover { color: #42b883; }
</style>