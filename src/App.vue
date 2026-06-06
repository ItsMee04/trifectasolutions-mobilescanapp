<template>
  <div id="app">
    <router-view v-slot="{ Component }">
      <template v-if="Component">
        <suspense>
          <template #default>
            <component :is="Component" />
          </template>
          <template #fallback>
            <div>Memuat data...</div>
          </template>
        </suspense>
      </template>
    </router-view>
  </div>
</template>

<script setup lang="ts">
</script>