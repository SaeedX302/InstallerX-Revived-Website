<script setup lang="ts">
import { computed, ref } from 'vue'
import type { HomeCopy } from '../content/home'

const props = defineProps<{
  copy: HomeCopy
}>()

const activeId = ref(props.copy.authModes[0]?.id ?? 'shizuku')

const active = computed(
  () => props.copy.authModes.find((mode) => mode.id === activeId.value) ?? props.copy.authModes[0]
)

function selectMode(id: string) {
  activeId.value = id
}

function onKeydown(event: KeyboardEvent, index: number) {
  const last = props.copy.authModes.length - 1
  let next = index
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return
  event.preventDefault()
  const mode = props.copy.authModes[next]
  if (!mode) return
  activeId.value = mode.id
  const target = event.currentTarget as HTMLElement
  const buttons = target.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  buttons?.[next]?.focus()
}
</script>

<template>
  <div class="ix-auth">
    <div class="ix-auth-tabs" role="tablist" :aria-label="copy.authTitle">
      <button
        v-for="(mode, index) in copy.authModes"
        :id="`auth-tab-${mode.id}`"
        :key="mode.id"
        class="ix-auth-tab"
        type="button"
        role="tab"
        :aria-selected="mode.id === activeId"
        :aria-controls="`auth-panel-${mode.id}`"
        :tabindex="mode.id === activeId ? 0 : -1"
        @click="selectMode(mode.id)"
        @keydown="onKeydown($event, index)"
      >
        <span class="ix-auth-tab-name">{{ mode.name }}</span>
        <span class="ix-auth-tab-badge">{{ mode.badge }}</span>
      </button>
    </div>

    <div
      v-for="mode in copy.authModes"
      :id="`auth-panel-${mode.id}`"
      :key="mode.id"
      class="ix-auth-panel"
      role="tabpanel"
      :aria-labelledby="`auth-tab-${mode.id}`"
      :hidden="mode.id !== activeId"
      :tabindex="mode.id === activeId ? 0 : -1"
    >
      <p class="ix-auth-summary">{{ mode.summary }}</p>
      <ul class="ix-auth-points">
        <li v-for="point in mode.points" :key="point">{{ point }}</li>
      </ul>
    </div>
  </div>
</template>
