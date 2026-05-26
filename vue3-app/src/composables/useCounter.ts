import { ref, computed } from 'vue'

interface UseCounterOptions {
  initial?: number
  min?: number
  max?: number
  step?: number
}

export function useCounter(options: UseCounterOptions = {}) {
  const { initial = 0, min = -Infinity, max = Infinity, step = 1 } = options

  const count = ref(initial)

  const doubleCount = computed(() => count.value * 2)

  function increment() {
    if (count.value + step <= max) {
      count.value += step
    }
  }

  function decrement() {
    if (count.value - step >= min) {
      count.value -= step
    }
  }

  function reset() {
    count.value = initial
  }

  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset
  }
}
