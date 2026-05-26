import { describe, it, expect } from 'vitest'
import { useCounter } from '@/composables/useCounter'

describe('useCounter', () => {
  it('should initialize with default value', () => {
    const { count } = useCounter()
    expect(count.value).toBe(0)
  })

  it('should initialize with custom value', () => {
    const { count } = useCounter({ initial: 10 })
    expect(count.value).toBe(10)
  })

  it('should increment correctly', () => {
    const { count, increment } = useCounter()
    increment()
    expect(count.value).toBe(1)
  })

  it('should decrement correctly', () => {
    const { count, decrement } = useCounter({ initial: 5 })
    decrement()
    expect(count.value).toBe(4)
  })

  it('should respect max boundary', () => {
    const { count, increment } = useCounter({ initial: 10, max: 10 })
    increment()
    expect(count.value).toBe(10)
  })

  it('should respect min boundary', () => {
    const { count, decrement } = useCounter({ initial: -5, min: -5 })
    decrement()
    expect(count.value).toBe(-5)
  })

  it('should reset to initial value', () => {
    const { count, increment, reset } = useCounter({ initial: 5 })
    increment()
    increment()
    reset()
    expect(count.value).toBe(5)
  })

  it('should calculate doubleCount correctly', () => {
    const { doubleCount, increment } = useCounter({ initial: 3 })
    expect(doubleCount.value).toBe(6)
    increment()
    expect(doubleCount.value).toBe(8)
  })

  it('should respect custom step', () => {
    const { count, increment } = useCounter({ step: 5 })
    increment()
    expect(count.value).toBe(5)
  })
})
