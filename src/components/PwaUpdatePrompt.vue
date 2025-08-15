<template>
  <el-dialog
      v-model="show"
      title="有新版本可用"
      width="30%"
      :close-on-click-modal="false"
      :show-close="false"
  >
    <span>检测到应用有新版本，是否立即更新？</span>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="show = false">关闭</el-button>
        <el-button type="primary" @click="reload">重新加载</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRegisterSW } from 'virtual:pwa-register/vue'

const show = ref(false)

const { updateServiceWorker } = useRegisterSW({
  onNeedRefresh() {
    show.value = true
  },
  onOfflineReady() {
    console.log('PWA 离线可用')
  }
})

function reload() {
  updateServiceWorker(true)
}
</script>
