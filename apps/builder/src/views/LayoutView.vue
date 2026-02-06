<script setup lang="ts">
import { useTitle } from '@yukin-vbuilder/hooks'
import { onMounted } from 'vue'
// 异步组件加载
import { defineAsyncComponent } from 'vue'

import { loadRemoteBlock } from '../utils/loadRemoteBlock'

useTitle('哈哈-妙码-layout')

// @ts-ignore
const RemoteButton = defineAsyncComponent(() => loadRemoteBlock('button'))
onMounted(async () => {
    // const componrnt = await loadRemoteBlock('button')
    // console.log('🚀 ~ onMounted ~ componrnt:', componrnt)
})
</script>

<template>
    layout
    <RemoteButton />
</template>

<style scoped></style>
