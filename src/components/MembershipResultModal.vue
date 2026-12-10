<template>
  <Teleport to="body">
    <Transition name="membership-modal">
      <div
        v-if="open"
        class="membership-modal-overlay"
        @click.self="emit('close')"
        @keydown.esc="emit('close')"
      >
        <section
          ref="dialogRef"
          class="membership-modal"
          :class="`membership-modal--${status}`"
          role="dialog"
          aria-modal="true"
          aria-labelledby="membership-modal-title"
          aria-describedby="membership-modal-message"
          tabindex="-1"
        >
          <p class="membership-modal__eyebrow">{{ eyebrow }}</p>
          <h2 id="membership-modal-title">{{ title }}</h2>
          <p id="membership-modal-message" class="membership-modal__message" :role="status === 'success' ? 'status' : 'alert'">
            {{ message }}
          </p>
          <button class="membership-modal__action" type="button" @click="emit('close')">
            {{ closeLabel }}
          </button>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{
  open: boolean
  status: 'success' | 'error'
  eyebrow: string
  title: string
  message: string
  closeLabel: string
}>()

const emit = defineEmits<{
  close: []
}>()

const dialogRef = ref<HTMLElement | null>(null)
let previousBodyOverflow = ''
let previouslyFocusedElement: HTMLElement | null = null

watch(
  () => props.open,
  async (isOpen) => {
    if (typeof document === 'undefined') return

    if (isOpen) {
      previousBodyOverflow = document.body.style.overflow
      previouslyFocusedElement = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
      document.body.style.overflow = 'hidden'
      await nextTick()
      dialogRef.value?.focus()
      return
    }

    document.body.style.overflow = previousBodyOverflow
    previouslyFocusedElement?.focus()
    previouslyFocusedElement = null
  },
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = previousBodyOverflow
  }
})
</script>

<style scoped>
.membership-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 4000;
  display: grid;
  place-items: center;
  overflow-y: auto;
  padding: 1.25rem;
  background: rgba(15, 17, 18, 0.72);
  backdrop-filter: blur(4px);
}

.membership-modal {
  position: relative;
  width: min(100%, 34rem);
  padding: clamp(1.5rem, 5vw, 2.5rem);
  border: 1px solid rgba(26, 28, 34, 0.15);
  border-top: 6px solid #28734a;
  border-radius: 8px;
  background: #f9f1e7;
  color: #1a1c22;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
}

.membership-modal--error {
  border-top-color: #9c302a;
}

.membership-modal__eyebrow {
  margin: 0 0 0.75rem;
  color: #7d1e1e;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.membership-modal h2 {
  margin: 0;
  color: #1a1c22;
  font-size: clamp(1.6rem, 5vw, 2.2rem);
  line-height: 1.15;
}

.membership-modal__message {
  margin: 1rem 0 1.5rem;
  color: #3b3f47;
  font-size: 1.05rem;
  line-height: 1.7;
}

.membership-modal__action {
  min-height: 2.8rem;
  padding: 0.75rem 1.2rem;
  border: 0;
  border-radius: 4px;
  background: #7d1e1e;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.membership-modal__action:focus-visible {
  outline: 3px solid #c89c44;
  outline-offset: 3px;
}

.membership-modal-enter-active,
.membership-modal-leave-active {
  transition: opacity 180ms ease;
}

.membership-modal-enter-active .membership-modal,
.membership-modal-leave-active .membership-modal {
  transition: transform 180ms ease;
}

.membership-modal-enter-from,
.membership-modal-leave-to {
  opacity: 0;
}

.membership-modal-enter-from .membership-modal,
.membership-modal-leave-to .membership-modal {
  transform: translateY(0.75rem) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .membership-modal-enter-active,
  .membership-modal-leave-active,
  .membership-modal-enter-active .membership-modal,
  .membership-modal-leave-active .membership-modal {
    transition: none;
  }
}
</style>